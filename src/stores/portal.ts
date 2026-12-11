/**
 * portal 域 store（组长维护）
 * ------------------------------------------------------------------
 * 只存放门户官网自身的登录态，不承载业务逻辑：
 * - account / isLoggedIn：门户登录态（骨架阶段为前端静态账号，见 staticAccount.ts）
 *
 * 业务域 store 仍然是 sales / teaching / practice / analytics，
 * 本 store 不替代任何业务域 store。
 *
 * 注：门户官网右下角营销助手有自己的会话状态（在组件内维护），
 * 不放进本 store —— 本 store 只管门户登录态。
 */

import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { clearSessionAccount, readSessionAccount, writeSessionAccount } from "@/utils/portalSession";

export const usePortalStore = defineStore("portal", () => {
  /**
   * 当前登录账号（未登录为空串；骨架阶段为前端静态账号）。
   * 初值从 sessionStorage 恢复：刷新页面后登录态仍在，
   * 应用内页面的登录守卫才不会把已登录用户弹回登录页。
   */
  const account = ref<string>(readSessionAccount());

  /** 是否已登录 */
  const isLoggedIn = computed<boolean>(() => account.value.length > 0);

  /** 记录登录账号（校验由登录页完成），并持久化到 sessionStorage */
  function login(name: string): void {
    account.value = name;
    writeSessionAccount(name);
  }

  /** 退出登录：清空内存态与 sessionStorage */
  function logout(): void {
    account.value = "";
    clearSessionAccount();
  }

  return { account, isLoggedIn, login, logout };
});

export default usePortalStore;
