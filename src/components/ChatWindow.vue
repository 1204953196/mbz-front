<template>
  <div class="chat-window">
    <div class="chat-window__body">
      <div v-if="loading" class="chat-window__state">
        <el-skeleton :rows="3" animated />
      </div>
      <el-empty v-else-if="messages.length === 0" :description="emptyText" />
      <ul v-else class="chat-window__list">
        <li
          v-for="message in messages"
          :key="message.id"
          class="chat-window__item"
          :class="`chat-window__item--${message.role}`"
        >
          <div class="chat-window__bubble">{{ message.content }}</div>
          <el-collapse v-if="message.sources && message.sources.length > 0" class="chat-window__sources">
            <el-collapse-item :title="`溯源（${message.sources.length}）`" name="sources">
              <ul>
                <li v-for="(source, index) in message.sources" :key="`${source.chapterId}-${index}`">
                  <div class="chat-window__source-title">{{ source.headingPath || source.title }}</div>
                  <div class="chat-window__source-text">{{ source.text }}</div>
                  <div class="chat-window__source-score">相似度 {{ source.score.toFixed(2) }}</div>
                </li>
              </ul>
            </el-collapse-item>
          </el-collapse>
        </li>
      </ul>
    </div>
    <div class="chat-window__input">
      <el-input
        v-model="draft"
        type="textarea"
        :rows="3"
        :placeholder="placeholder"
        :disabled="disabled || loading"
        @keydown.ctrl.enter.prevent="handleSend"
      />
      <el-button type="primary" :loading="loading" :disabled="disabled" @click="handleSend">发送</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

import type { ChatMessage } from "@/types";

/**
 * ChatWindow 公共组件（组长维护，props 契约已冻结）。
 * 职责：消息流 + 输入框 + 溯源折叠。
 * 营销（组员2）与答疑（组员3）共用本组件，页面不各写一套。
 */
interface Props {
  messages: ChatMessage[];
  loading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  emptyText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  disabled: false,
  placeholder: "请输入内容，Ctrl + Enter 发送",
  emptyText: "还没有对话记录"
});

const emit = defineEmits<{
  (event: "send", message: string): void;
}>();

const draft = ref<string>("");

const canSend = computed(() => !props.disabled && !props.loading && draft.value.trim().length > 0);

function handleSend(): void {
  const text = draft.value.trim();
  if (!canSend.value || text.length === 0) {
    return;
  }
  emit("send", text);
  draft.value = "";
}
</script>

<style scoped>
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 320px;
}
.chat-window__body {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}
.chat-window__list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.chat-window__item {
  margin-bottom: 16px;
}
.chat-window__item--user {
  text-align: right;
}
.chat-window__bubble {
  display: inline-block;
  max-width: 80%;
  padding: 10px 14px;
  border-radius: 10px;
  background: #f2f3f5;
  white-space: pre-wrap;
  word-break: break-word;
  text-align: left;
}
.chat-window__item--user .chat-window__bubble {
  background: #ecf5ff;
}
.chat-window__sources {
  margin-top: 8px;
}
.chat-window__source-title {
  font-weight: 600;
}
.chat-window__source-text {
  color: #606266;
  font-size: 13px;
}
.chat-window__source-score {
  color: #909399;
  font-size: 12px;
}
.chat-window__input {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;
}
</style>
