<script setup lang="ts">
interface PointGroup {
  title: string
  count: number
}

defineProps<{
  groups: PointGroup[]
  total: number
  active: string
}>()

const emit = defineEmits<{
  select: [title: string]
}>()
</script>

<template>
  <div class="point-category">
    <div class="point-category-title">📚 按考点</div>
    <div class="point-category-btns">
      <button
        type="button"
        class="point-category-btn"
        :class="{ active: active === '' }"
        @click="emit('select', '')"
      >
        全部（{{ total }}）
      </button>
      <button
        v-for="group in groups"
        :key="group.title"
        type="button"
        class="point-category-btn"
        :class="{ active: active === group.title }"
        :title="`${group.title}（${group.count}）`"
        @click="emit('select', group.title)"
      >
        {{ group.title }}（{{ group.count }}）
      </button>
    </div>
  </div>
</template>

<style scoped>
.point-category-title {
  font-weight: 600;
  margin-bottom: 10px;
  font-size: 0.875rem;
}

.point-category-btns {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* 分类按钮：绿色背景方框，选中实色绿底白字 */
.point-category-btn {
  display: block;
  width: 100%;
  text-align: left;
  padding: 6px 10px;
  border: 1px solid #18a058;
  border-radius: 6px;
  background: color-mix(in srgb, #18a058 10%, transparent);
  color: #18a058;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}

.point-category-btn:hover {
  background: color-mix(in srgb, #18a058 18%, transparent);
}

.point-category-btn.active {
  background: #18a058;
  border-color: #18a058;
  color: #fff;
}

/* 移动端：纵向分类改为顶部横排，自动换行 */
@media (max-width: 768px) {
  .point-category-btns {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .point-category-btn {
    width: auto;
    flex-shrink: 0;
  }
}
</style>
