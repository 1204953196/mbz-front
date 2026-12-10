<template>
  <div class="placeholder-page">
    <el-card shadow="never">
      <template #header>
        <div class="placeholder-page__header">
          <span class="placeholder-page__title">学情看板</span>
          <el-tag type="info" size="small">组员4</el-tag>
        </div>
      </template>
      <el-empty :description="desc" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 学情看板 占位页（组长建骨架，组员4 填充实现）。
 */
const desc = "学情看板页面由组员4 交付（contexts/learning_analytics）";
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
