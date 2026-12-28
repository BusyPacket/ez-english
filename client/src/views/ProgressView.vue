<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { knowledgeSections, STATUS_OPTIONS, type KnowledgeStatus } from '@/data/knowledgePoints'
import { useProgressStore } from '@/stores/progress'

const router = useRouter()
const progressStore = useProgressStore()

// 挂载时从后端拉取当前用户的学习进度与汇总（百分比由后端计算）
onMounted(() => {
  progressStore.syncFromServer()
  progressStore.fetchSummary()
  progressStore.fetchQuestionProgress()
})

const totalPointCount = computed(() => progressStore.summary?.total ?? 0)
// 已学习 = 已学习 + 已掌握（掌握也算已学习），与进度百分比口径一致
const learnedCount = computed(
  () =>
    (progressStore.summary?.counts.learned ?? 0) + (progressStore.summary?.counts.mastered ?? 0),
)
const percent = computed(() => progressStore.summary?.learnedPercent ?? 0)
const progressColor = computed(() => {
  if (percent.value >= 70) return '#18a058'
  if (percent.value >= 30) return '#f0a020'
  return '#d03050'
})

function onStatusChange(pointId: string, value: string | number | null) {
  if (typeof value === 'string') {
    progressStore.setStatus(pointId, value as KnowledgeStatus)
  }
}

type QuestionTagType = 'default' | 'success' | 'warning' | 'info'

/** 考点刷题进度标签：已作答题目数 / 该考点题库总数 */
function questionProgressText(id: string): string {
  const progress = progressStore.getQuestionProgress(id)
  if (!progress) return '题目加载中…'
  if (progress.total === 0) return '暂无题目'
  if (progress.answered >= progress.total) {
    return `题目 ${progress.answered}/${progress.total} · 已完成`
  }
  if (progress.answered === 0) return `题目 0/${progress.total} · 未开始`
  return `题目 ${progress.answered}/${progress.total} · 剩 ${progress.total - progress.answered} 题`
}

function questionProgressTagType(id: string): QuestionTagType {
  const progress = progressStore.getQuestionProgress(id)
  if (!progress || progress.total === 0) return 'default'
  if (progress.answered >= progress.total) return 'success'
  if (progress.answered > 0) return 'warning'
  return 'info'
}

function questionProgressTooltip(id: string): string {
  const progress = progressStore.getQuestionProgress(id)
  if (!progress) return '正在加载该考点的题目进度'
  if (progress.total === 0) return '该考点暂无题库题目'
  const remaining = Math.max(0, progress.total - progress.answered)
  if (remaining === 0) return `该考点题库 ${progress.total} 题已全部作答`
  return `已作答 ${progress.answered} 题，还有 ${remaining} 题未作答`
}

/** 跳转到练习页/写作页，带入考点 id 与标题（写作考点走写作练习页） */
function openPractice(id: string, title: string) {
  if (id.startsWith('writing-')) {
    router.push({ path: '/writing', query: { point: id, title } })
    return
  }
  router.push({ path: '/practice', query: { point: id, title } })
}
</script>

<template>
  <div class="progress-page">
    <n-card class="summary">
      <n-space align="center" justify="space-between">
        <n-h2>学习进度</n-h2>
        <n-space>
          <n-tag>总考点 {{ totalPointCount }}</n-tag>
          <n-tag type="success">已学习 {{ learnedCount }}</n-tag>
        </n-space>
      </n-space>
      <n-progress
        type="line"
        :percentage="percent"
        :color="progressColor"
        indicator-placement="outside"
      />
      <div class="question-progress-hint">
        <span
          >题目进度＝已作答的不重复题目数 / 该考点题库总题数，答过即计入（AI 生成题不计入）。</span
        >
        <span v-if="progressStore.questionProgress">
          全部题库已答 {{ progressStore.questionProgress.answered }}/{{
            progressStore.questionProgress.total
          }}
        </span>
      </div>
    </n-card>

    <n-collapse :default-expanded-names="knowledgeSections.map((s) => s.id)">
      <n-collapse-item
        v-for="section in knowledgeSections"
        :key="section.id"
        :name="section.id"
        :title="section.title"
      >
        <n-space vertical>
          <template v-for="point in section.points" :key="point.id">
            <template v-if="point.children?.length">
              <div class="point-group">{{ point.title }}</div>
              <div v-for="child in point.children" :key="child.id" class="point-row point-row-sub">
                <span class="point-title" @click="openPractice(child.id, child.title)">{{
                  child.title
                }}</span>
                <n-button
                  size="tiny"
                  secondary
                  class="practice-btn"
                  @click="openPractice(child.id, child.title)"
                >
                  练习
                </n-button>
                <n-tag
                  class="question-progress"
                  size="small"
                  :type="questionProgressTagType(child.id)"
                  :bordered="false"
                  :title="questionProgressTooltip(child.id)"
                >
                  {{ questionProgressText(child.id) }}
                </n-tag>
                <n-select
                  class="point-select"
                  size="small"
                  style="width: 120px"
                  :value="progressStore.getStatus(child.id)"
                  :options="STATUS_OPTIONS"
                  @update:value="(value) => onStatusChange(child.id, value)"
                />
              </div>
            </template>
            <div v-else class="point-row">
              <span class="point-title" @click="openPractice(point.id, point.title)">{{
                point.title
              }}</span>
              <n-button
                size="tiny"
                secondary
                class="practice-btn"
                @click="openPractice(point.id, point.title)"
              >
                练习
              </n-button>
              <n-tag
                class="question-progress"
                size="small"
                :type="questionProgressTagType(point.id)"
                :bordered="false"
                :title="questionProgressTooltip(point.id)"
              >
                {{ questionProgressText(point.id) }}
              </n-tag>
              <n-select
                class="point-select"
                size="small"
                style="width: 120px"
                :value="progressStore.getStatus(point.id)"
                :options="STATUS_OPTIONS"
                @update:value="(value) => onStatusChange(point.id, value)"
              />
            </div>
          </template>
        </n-space>
      </n-collapse-item>
    </n-collapse>
  </div>
</template>

<style scoped>
.progress-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px;
}

.summary {
  margin-bottom: 50px;
}

.summary-detail {
  margin-top: 8px;
  font-weight: 500;
}

.point-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px;
}

/* 考点标题可点击跳转练习页 */
.point-title {
  font-weight: 500;
  cursor: pointer;
}

/* hover：标题变绿加粗 */
.point-title:hover {
  color: #18a058;
  font-weight: 600;
}

.practice-btn {
  flex-shrink: 0;
}

/* 刷题进度与状态选择器靠右，练习按钮贴近标题 */
.question-progress {
  margin-left: auto;
  flex-shrink: 0;
}

.point-select {
  flex-shrink: 0;
}

.question-progress-hint {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 16px;
  margin-top: 10px;
  color: var(--n-text-color-3);
  font-size: 0.875rem;
}

/* 词类分组标题：相对「词汇」缩进 */
.point-group {
  font-weight: 600;
  color: var(--n-text-color-2);
  padding: 8px 0 2px 22px;
  font-size: 0.875rem;
}

/* 二级考点：相对分组标题再缩进 */
.point-row-sub {
  padding-left: 44px;
}
</style>
