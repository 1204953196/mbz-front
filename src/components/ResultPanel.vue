<template>
  <div class="result-panel">
    <div class="result-panel__summary">
      <el-statistic :value="props.totalScore ?? 0" :precision="1" suffix=" 分" title="总分" />
      <el-statistic :value="props.fullScore" suffix=" 分" title="满分" />
      <el-statistic :value="props.correctCount" title="答对题数" />
      <el-statistic :value="props.questionCount" title="题目总数" />
    </div>
    <el-empty v-if="props.results.length === 0" description="暂无判分结果" />
    <el-collapse v-else v-model="activeNames">
      <el-collapse-item
        v-for="(result, index) in props.results"
        :key="result.questionId"
        :name="result.questionId"
      >
        <template #title>
          <span class="result-panel__title">
            第 {{ index + 1 }} 题
            <el-tag :type="result.isCorrect ? 'success' : 'danger'" size="small">
              {{ result.isCorrect ? "正确" : "错误" }}
            </el-tag>
            <span class="result-panel__score">{{ result.score }} 分</span>
          </span>
        </template>
        <div class="result-panel__feedback">{{ result.feedback }}</div>
        <div v-if="result.reference" class="result-panel__reference">参考答案：{{ result.reference }}</div>
        <div v-if="result.explanation" class="result-panel__explanation">解析：{{ result.explanation }}</div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

import type { GradeResult } from "@/types";

/**
 * ResultPanel 公共组件（组长维护，props 契约已冻结）。
 * 判分结果展示统一走本组件，练习页与考试页不各写一套。
 */
interface Props {
  results: GradeResult[];
  totalScore?: number | null;
  fullScore?: number;
  correctCount?: number;
  questionCount?: number;
}

const props = withDefaults(defineProps<Props>(), {
  totalScore: null,
  fullScore: 100,
  correctCount: 0,
  questionCount: 0
});

const activeNames = ref<string[]>([]);
</script>

<style scoped>
.result-panel__summary {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.result-panel__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.result-panel__score {
  color: #909399;
  font-size: 13px;
}
.result-panel__feedback {
  margin-bottom: 6px;
}
.result-panel__reference,
.result-panel__explanation {
  color: #606266;
  font-size: 13px;
}
</style>
