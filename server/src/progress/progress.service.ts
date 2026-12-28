import { Injectable } from '@nestjs/common'
import { and, eq, inArray, sql } from 'drizzle-orm'
import {
  allPointIds,
  displayName,
  KnowledgeStatus,
  maskEmail,
  totalPointCount,
} from '@ez-english/shared'
import { db, schema } from '../database/database'
import { beijingDateKey } from '../common/date-key'
import type { UpdateProgressDto } from './progress.schema'

@Injectable()
export class ProgressService {
  /** 查询某用户的全部学习进度 */
  async getAll(userId: string) {
    return db
      .select()
      .from(schema.progress)
      .where(eq(schema.progress.userId, userId))
      .orderBy(schema.progress.pointId)
      .all()
  }

  /** 写入/更新某用户某个考点状态（upsert） */
  async upsert(userId: string, pointId: string, dto: UpdateProgressDto) {
    const updatedAt = new Date().toISOString()
    await db
      .insert(schema.progress)
      .values({ userId, pointId, status: dto.status, updatedAt })
      .onConflictDoUpdate({
        target: [schema.progress.userId, schema.progress.pointId],
        set: { status: dto.status, updatedAt },
      })
      .run()
    return { userId, pointId, status: dto.status, updatedAt }
  }

  /** 学习进度汇总：各状态计数 + 已学习百分比（后端计算） */
  // 统计口径基于 @ez-english/shared 的 totalPointCount 与 allPointIds（叶子考点）
  async getSummary(userId: string) {
    const rows = await db
      .select()
      .from(schema.progress)
      .where(eq(schema.progress.userId, userId))
      .all()

    // 无记录默认待学习（todo）；有记录则计入对应状态并从未完成数中扣除
    const counts: Record<string, number> = {
      [KnowledgeStatus.Todo]: totalPointCount,
      [KnowledgeStatus.Learning]: 0,
      [KnowledgeStatus.Learned]: 0,
      [KnowledgeStatus.Mastered]: 0,
    }
    const validIds = new Set(allPointIds)
    for (const row of rows) {
      if (!validIds.has(row.pointId)) continue // 忽略历史孤儿记录
      const s = row.status as KnowledgeStatus
      if (counts[s] !== undefined) {
        counts[s]++
        if (s !== KnowledgeStatus.Todo) counts[KnowledgeStatus.Todo]--
      }
    }

    // 进度百分比：统计「已学习」（已学习 + 已掌握，掌握也算已学习）
    const learnedPercent = Math.round(
      ((counts[KnowledgeStatus.Learned] + counts[KnowledgeStatus.Mastered]) / totalPointCount) *
        100,
    )

    return { total: totalPointCount, counts, learnedPercent }
  }

  /**
   * 当前用户各考点的刷题进度：已作答的不重复题库题目数 / 该考点题库题目总数。
   * 只统计 questions 表中的例题（AI 生成题不入题库）；提交过答案即算已作答，无论对错。
   * 按 questions 当前所在考点聚合，已删除的题目不计入分子或分母。
   */
  async getQuestionProgress(userId: string) {
    const questionTotals = await db
      .select({
        pointId: schema.questions.pointId,
        total: sql<number>`count(*)`,
      })
      .from(schema.questions)
      .where(inArray(schema.questions.pointId, allPointIds))
      .groupBy(schema.questions.pointId)
      .all()

    const answeredTotals = await db
      .select({
        pointId: schema.questions.pointId,
        answered: sql<number>`count(distinct ${schema.questionAnswers.questionId})`,
      })
      .from(schema.questionAnswers)
      .innerJoin(schema.questions, eq(schema.questionAnswers.questionId, schema.questions.id))
      .where(
        and(
          eq(schema.questionAnswers.userId, userId),
          inArray(schema.questions.pointId, allPointIds),
        ),
      )
      .groupBy(schema.questions.pointId)
      .all()

    const byPoint: Record<string, { answered: number; total: number }> = Object.fromEntries(
      allPointIds.map((pointId) => [pointId, { answered: 0, total: 0 }]),
    )
    for (const row of questionTotals) {
      const progress = byPoint[row.pointId]
      if (progress) progress.total = Number(row.total) || 0
    }
    for (const row of answeredTotals) {
      const progress = byPoint[row.pointId]
      if (progress) progress.answered = Number(row.answered) || 0
    }

    let total = 0
    let answered = 0
    for (const progress of Object.values(byPoint)) {
      total += progress.total
      answered += progress.answered
    }

    return { total, answered, byPoint }
  }

  /** 排行榜：today 按今日（北京时间）答题数；answer 按累计答题数；progress 按已学习考点数；均降序、邮箱脱敏 */
  async getLeaderboard(type: 'progress' | 'answer' | 'today' = 'progress') {
    // 今日榜：只列出当日（以凌晨 4 点为日界）有答题的用户，避免把 0 答题用户刷屏
    if (type === 'today') {
      const todayKey = beijingDateKey(Date.now())
      const rows = await db
        .select({
          userId: schema.userDailyAnswers.userId,
          count: schema.userDailyAnswers.count,
        })
        .from(schema.userDailyAnswers)
        .where(eq(schema.userDailyAnswers.date, todayKey))
        .all()
      if (rows.length === 0) return []
      const usersById = new Map(
        (
          await db
            .select({
              id: schema.users.id,
              nickname: schema.users.nickname,
              email: schema.users.email,
            })
            .from(schema.users)
            .where(
              inArray(
                schema.users.id,
                rows.map((r) => r.userId),
              ),
            )
            .all()
        ).map((u) => [u.id, u]),
      )
      const list = rows
        .filter((r) => r.count > 0)
        .map((r) => {
          const u = usersById.get(r.userId)
          return {
            userId: r.userId,
            name: u ? displayName(u.nickname, u.email) : '已注销用户',
            maskedEmail: u ? maskEmail(u.email) : '',
            answerCount: r.count,
          }
        })
      list.sort((a, b) => b.answerCount - a.answerCount || a.userId.localeCompare(b.userId))
      return list.map((item, index) => ({ rank: index + 1, ...item }))
    }

    const users = await db.select().from(schema.users).all()

    // 按答题数排行（users.answer_count）
    if (type === 'answer') {
      const list = users.map((user) => ({
        userId: user.id,
        name: displayName(user.nickname, user.email),
        maskedEmail: maskEmail(user.email),
        answerCount: user.answerCount ?? 0,
      }))
      list.sort((a, b) => b.answerCount - a.answerCount || a.userId.localeCompare(b.userId))
      return list.map((item, index) => ({ rank: index + 1, ...item }))
    }

    // 按已学习考点数排行（已学习 + 已掌握）
    const rows = await db.select().from(schema.progress).all()
    const validIds = new Set(allPointIds)
    const learnedByUser = new Map<string, number>()
    for (const row of rows) {
      if (
        (row.status === KnowledgeStatus.Learned || row.status === KnowledgeStatus.Mastered) &&
        validIds.has(row.pointId)
      ) {
        learnedByUser.set(row.userId, (learnedByUser.get(row.userId) ?? 0) + 1)
      }
    }

    const list = users.map((user) => {
      const learnedCount = learnedByUser.get(user.id) ?? 0
      const percent = Math.round((learnedCount / totalPointCount) * 100)
      return {
        userId: user.id,
        name: displayName(user.nickname, user.email),
        maskedEmail: maskEmail(user.email),
        learnedCount,
        percent,
      }
    })

    // 按已学习数降序，并列时按用户 id 稳定排序
    list.sort((a, b) => b.learnedCount - a.learnedCount || a.userId.localeCompare(b.userId))
    return list.map((item, index) => ({ rank: index + 1, ...item }))
  }
}
