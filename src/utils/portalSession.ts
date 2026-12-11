/**
 * 门户登录态持久化（组长维护的骨架占位）
 * ------------------------------------------------------------------
 * 背景：门户首页未登录只展示首屏；应用内四页（对话 / 练习 / 考试 / 学情）
 * 挂了登录守卫，必须在刷新页面后仍能识别登录态，否则已登录用户会被反复弹回登录页。
 *
 * 口径：
 * - 只存**账号名**，不存密码、不存 token（本期后端没有登录接口，
 *   见 AGENTS.md §10 不做鉴权；后端登录接口就绪后本文件整体删除）；
 * - 用 sessionStorage：关闭标签页即失效，不做长期记忆；
 * - 访问 sessionStorage 失败时（如浏览器隐私模式）静默降级为未登录，不影响页面渲染。
 */

/** sessionStorage 键名 */
const SESSION_ACCOUNT_KEY = "mbz.portal.account";

/** 读取登录账号名；未登录或读取失败返回空串 */
export function readSessionAccount(): string {
  if (typeof window === "undefined") {
    return "";
  }
  try {
    return window.sessionStorage.getItem(SESSION_ACCOUNT_KEY) ?? "";
  } catch {
    return "";
  }
}

/** 写入登录账号名 */
export function writeSessionAccount(account: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.setItem(SESSION_ACCOUNT_KEY, account);
  } catch {
    // 写入失败不阻断登录流程，仅表现为刷新后需要重新登录
  }
}

/** 清除登录账号名 */
export function clearSessionAccount(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.removeItem(SESSION_ACCOUNT_KEY);
  } catch {
    // 同上，忽略清理失败
  }
}

/** 是否已登录（登录态判定唯一入口，路由守卫与 portal store 共用） */
export function isSessionAuthenticated(): boolean {
  return readSessionAccount().length > 0;
}
