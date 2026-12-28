import { ref } from 'vue'
import { defineStore } from 'pinia'
import { KnowledgeStatus, allPointIds } from '@ez-english/shared'
import { api } from '@/api/http'

const KEY = 'ez-english-progress'

// 当前所有有效学习考点的 id 集合（含二级叶子），用于过滤掉已失效的旧状态
const VALID_IDS = new Set<string>(allPointIds)

interface ProgressRow {
  userId: string
  pointId: string
  status: KnowledgeStatus
  updatedAt: string
}

export interface ProgressSummary {
  total: number
  counts: Record<string, number>
  learnedPercent: number
}

export interface PointQuestionProgress {
  answered: number
  total: number
}

export interface QuestionProgress {
  total: number
  answered: number
  byPoint: Record<string, PointQuestionProgress>
}

function loadLocal(): Record<string, KnowledgeStatus> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, KnowledgeStatus>
    // 只保留仍存在于当前考点列表中的状态，避免残留脏数据干扰统计
    return Object.fromEntries(Object.entries(parsed).filter(([id]) => VALID_IDS.has(id)))
  } catch {
    return {}
  }
}

export const useProgressStore = defineStore('progress', () => {
  const statuses = ref<Record<string, KnowledgeStatus>>(loadLocal())
  const summary = ref<ProgressSummary | null>(null)
  const questionProgress = ref<QuestionProgress | null>(null)

  function getStatus(id: string): KnowledgeStatus {
    return statuses.value[id] ?? KnowledgeStatus.Todo
  }

  function persistLocal() {
    localStorage.setItem(KEY, JSON.stringify(statuses.value))
  }

  /** 从后端拉取当前用户进度（登录后调用），服务端为准 */
  async function syncFromServer() {
    try {
      const rows = await api<ProgressRow[]>('/progress')
      const next: Record<string, KnowledgeStatus> = {}
      for (const row of rows) {
        if (VALID_IDS.has(row.pointId)) next[row.pointId] = row.status
      }
      statuses.value = next
      persistLocal()
    } catch {
      // 未登录或网络异常：保留本地缓存
    }
  }

  /** 拉取学习进度汇总（各状态计数 + 后端计算的已学习百分比） */
  async function fetchSummary() {
    try {
      summary.value = await api<ProgressSummary>('/progress/summary')
    } catch {
      // 忽略：未登录或网络异常时保持空
    }
  }

  /** 拉取各考点的刷题进度（已作答题目数 / 题库题目总数） */
  async function fetchQuestionProgress() {
    try {
      questionProgress.value = await api<QuestionProgress>('/progress/questions')
    } catch {
      // 忽略：未登录或网络异常时保持空
    }
  }

  /** 取某个考点的刷题进度；尚未加载完成时返回 null */
  function getQuestionProgress(id: string): PointQuestionProgress | null {
    return questionProgress.value?.byPoint[id] ?? null
  }

  /** 更新某个考点状态：先写本地，再同步后端，最后刷新汇总（进度条实时更新） */
  async function setStatus(id: string, status: KnowledgeStatus) {
    statuses.value[id] = status
    persistLocal()
    try {
      await api(`/progress/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      })
      await fetchSummary()
    } catch {
      // 同步失败时本地已更新，下次 syncFromServer 会以服务端为准
    }
  }

  return {
    statuses,
    summary,
    questionProgress,
    getStatus,
    getQuestionProgress,
    setStatus,
    syncFromServer,
    fetchSummary,
    fetchQuestionProgress,
  }
})
