<template>
  <el-container class="layout">
    <el-aside width="200px" class="layout__aside">
      <div class="layout__brand">码帮智</div>
      <el-menu :default-active="activeMenu" router class="layout__menu">
        <el-menu-item index="/">
          <el-icon><ChatDotRound /></el-icon>
          <span>对话页</span>
        </el-menu-item>
        <el-menu-item index="/practice">
          <el-icon><EditPen /></el-icon>
          <span>自主练习</span>
        </el-menu-item>
        <el-menu-item index="/exam">
          <el-icon><Tickets /></el-icon>
          <span>章节考试</span>
        </el-menu-item>
        <el-menu-item index="/analytics">
          <el-icon><TrendCharts /></el-icon>
          <span>学情看板</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="layout__header">
        <span class="layout__title">{{ pageTitle }}</span>
        <div class="layout__student">
          <span>当前学生</span>
          <el-input
            v-model="studentIdInput"
            size="small"
            style="width: 160px"
            placeholder="studentId"
            @change="handleStudentChange"
          />
        </div>
      </el-header>
      <el-main class="layout__main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { ChatDotRound, EditPen, Tickets, TrendCharts } from "@element-plus/icons-vue";

import { useSessionStore } from "@/stores/useSession";

/**
 * 主布局（组长维护）：侧边导航 + 顶栏 + 四个页面入口。
 */
const route = useRoute();
const session = useSessionStore();

const studentIdInput = ref<string>(session.studentId);

const activeMenu = computed(() => route.path);

const pageTitle = computed(() => (route.meta.title as string | undefined) ?? "码帮智");

watch(
  () => session.studentId,
  (value) => {
    studentIdInput.value = value;
  }
);

function handleStudentChange(value: string): void {
  session.setStudentId(value.trim());
}
</script>

<style scoped>
.layout {
  height: 100vh;
}
.layout__aside {
  background: #fff;
  border-right: 1px solid #ebeef5;
}
.layout__brand {
  height: 56px;
  line-height: 56px;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  color: #303133;
}
.layout__menu {
  border-right: none;
}
.layout__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
}
.layout__title {
  font-size: 16px;
  font-weight: 600;
}
.layout__student {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #606266;
}
.layout__main {
  background: #f6f7f9;
  overflow-y: auto;
}
</style>
