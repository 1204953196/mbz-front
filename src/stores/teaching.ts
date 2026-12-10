/**
 * teaching 域 store **骨架**（组长按任务卡 §3 建骨架，实现由组员3 补全）。
 */

import { defineStore } from "pinia";
import { ref } from "vue";

import type { SourceRef, TeachingAskResponse } from "@/types";

export const useTeachingStore = defineStore("teaching", () => {
  const loading = ref<boolean>(false);
  const error = ref<string>("");
  const sources = ref<SourceRef[]>([]);
  const answered = ref<boolean>(true);

  function reset(): void {
    loading.value = false;
    error.value = "";
    sources.value = [];
    answered.value = true;
  }

  // TODO(组员3)：接入 POST /api/v1/teaching/ask，落助教消息到 teaching_messages
  async function ask(_message: string): Promise<TeachingAskResponse | null> {
    return null;
  }

  return { loading, error, sources, answered, ask, reset };
});

export default useTeachingStore;
