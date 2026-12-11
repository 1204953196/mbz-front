<!--
  对话页 · 答疑标签（组员3 拥有实现）。
  组长只建槽位与契约，**业务内容由组员3 在本文件内填充**。
-->
<template>
  <div class="chat-panel">
    <el-empty
      :image="'/images/empty-chat.jpg'"
      :image-size="168"
      description="答疑助教标签由组员3 交付（contexts/teaching_assistant，接口 src/api/teaching.ts）"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 答疑标签槽位（owner：组员3）。
 *
 * 页面结构口径：
 * - 需登录：按 studentId 归属会话与溯源，路由守卫已拦未登录直达；
 * - 回答携带溯源（章节路径 + 原文片段），低置信度走固定兜底话术；
 * - 消息流复用公共组件 ChatWindow，溯源字段严格用 SourceRef（02 文档 §7）；
 * - 三态齐全：loading / empty / error（错误提示由 axios 拦截器统一弹出）。
 */
</script>

<style scoped>
.chat-panel {
  min-height: 320px;
}
</style>
