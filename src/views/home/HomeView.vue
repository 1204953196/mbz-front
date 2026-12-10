<template>
  <div class="home">
    <el-tabs v-model="activeTab" class="home__tabs">
      <el-tab-pane label="营销客服" name="sales">
        <div class="home__placeholder">
          <el-empty description="营销标签页由组员2 交付（contexts/sales_assistant）" />
        </div>
      </el-tab-pane>
      <el-tab-pane label="答疑助教" name="teaching">
        <div class="home__placeholder">
          <el-empty description="答疑标签页由组员3 交付（contexts/teaching_assistant）" />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

/**
 * 对话页外壳（组长维护骨架）。
 * 两个标签页的内容分别由组员2（营销）与组员3（答疑）填充，
 * 两侧都复用公共组件 ChatWindow。
 */
const activeTab = ref<string>("sales");
</script>

<style scoped>
.home {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  min-height: calc(100vh - 120px);
}
.home__placeholder {
  padding: 48px 0;
}
</style>
