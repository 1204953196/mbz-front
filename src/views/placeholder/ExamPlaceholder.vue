<template>
  <div class="placeholder-page">
    <el-card shadow="never">
      <template #header>
        <div class="placeholder-page__header">
          <span class="placeholder-page__title">章节考试</span>
          <el-tag type="info" size="small">组员1</el-tag>
        </div>
      </template>
      <el-empty :description="desc" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 章节考试 占位页（组长建骨架，组员1 填充实现）。
 */
const desc = "章节考试页面由组员1 交付（contexts/self_practice）";
</script>

<style scoped>
.placeholder-page {
  min-height: calc(100vh - 120px);
}
.placeholder-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.placeholder-page__title {
  font-size: 16px;
  font-weight: 600;
}
</style>
