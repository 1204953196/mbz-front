<template>
  <div class="question-renderer">
    <div class="question-renderer__stem">{{ question.stem }}</div>

    <!-- 不定项选择（multi_choice） -->
    <el-checkbox-group
      v-if="branch === 'indefinite'"
      :model-value="choiceIndexes"
      :disabled="readonly"
      class="question-renderer__options"
      @update:model-value="handleChoiceChange"
    >
      <el-checkbox
        v-for="(option, index) in question.options ?? []"
        :key="option.label + index"
        :value="index"
      >
        {{ option.label }}. {{ option.text }}
      </el-checkbox>
    </el-checkbox-group>

    <!-- 论述题（short_answer） -->
    <el-input
      v-else-if="branch === 'essay'"
      :model-value="textAnswer"
      type="textarea"
      :rows="4"
      :disabled="readonly"
      placeholder="请作答"
      @update:model-value="handleTextChange"
    />

    <!-- 代码填空（code_fill） -->
    <template v-else-if="branch === 'code'">
      <pre class="question-renderer__code">{{ question.code ?? "" }}</pre>
      <div class="question-renderer__blanks">
        <el-input
          v-for="(_, index) in question.blanks ?? []"
          :key="`blank-${index}`"
          :model-value="blankAnswers[index] ?? ''"
          :disabled="readonly"
          :placeholder="`第 ${index + 1} 空`"
          @update:model-value="(value: string) => handleBlankChange(index, value)"
        />
      </div>
    </template>

    <!-- 场景题（scenario） -->
    <template v-else-if="branch === 'scenario'">
      <div class="question-renderer__scenario">{{ question.scenario ?? "" }}</div>
      <el-input
        :model-value="textAnswer"
        type="textarea"
        :rows="4"
        :disabled="readonly"
        placeholder="请作答"
        @update:model-value="handleTextChange"
      />
    </template>

    <div v-if="showExplanation && question.explanation" class="question-renderer__explanation">
      解析：{{ question.explanation }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { QUESTION_TYPE_BRANCH } from "@/types";
import type { AnswerValue, Question } from "@/types";

/**
 * QuestionRenderer 公共组件（组长维护，props 契约已冻结）。
 *
 * 铁律（02 文档 §8）：渲染分支一律由 QUESTION_TYPE_BRANCH 决定，
 * 页面禁止自行判断 questionType === "indefinite" 之类的分支名。
 * 接口值只有 multi_choice / short_answer / code_fill / scenario。
 */
interface Props {
  question: Question;
  modelValue?: AnswerValue | null;
  readonly?: boolean;
  showExplanation?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  readonly: false,
  showExplanation: false
});

const emit = defineEmits<{
  (event: "update:modelValue", value: AnswerValue): void;
}>();

const branch = computed(() => QUESTION_TYPE_BRANCH[props.question.questionType]);

const choiceIndexes = computed<number[]>(() => {
  const value = props.modelValue;
  return Array.isArray(value) && value.every((item) => typeof item === "number") ? value : [];
});

const textAnswer = computed<string>(() => {
  const value = props.modelValue;
  return typeof value === "string" ? value : "";
});

const blankAnswers = computed<string[]>(() => {
  const value = props.modelValue;
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : [];
});

function handleChoiceChange(indexes: number[]): void {
  emit("update:modelValue", [...indexes].sort((a, b) => a - b));
}

function handleTextChange(value: string): void {
  emit("update:modelValue", value);
}

function handleBlankChange(index: number, value: string): void {
  const next = [...blankAnswers.value];
  next[index] = value;
  emit("update:modelValue", next);
}
</script>

<style scoped>
.question-renderer__stem {
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 12px;
}
.question-renderer__options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.question-renderer__code {
  background: #282c34;
  color: #abb2bf;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
}
.question-renderer__blanks {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.question-renderer__scenario {
  background: #fdf6ec;
  border-left: 3px solid #e6a23c;
  padding: 10px 12px;
  margin-bottom: 12px;
  white-space: pre-wrap;
}
.question-renderer__explanation {
  margin-top: 12px;
  color: #67c23a;
  font-size: 13px;
}
</style>
