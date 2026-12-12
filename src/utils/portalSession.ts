/**
 * 门户登录态持久化（组长维护）
 * ------------------------------------------------------------------
 * 背景：门户首页未登录只展示首屏；应用内四页（对话 / 练习 / 考试 / 学情）
 * 挂了登录守卫，必须在刷新页面后仍能识别登录态，否则已登录用户会被反复弹回登录页。
 *
 * 口径：
 * - 登录凭证来自码帮主学院线上账号体系（见 api/mbzEdu.ts）：
 *   账号名（昵称或手机号）与 token 分开存，**绝不存密码**；
 * - 用 sessionStorage：关闭标签页即失效，不做长期记忆；
 * - 访问 sessionStorage 失败时（如浏览器隐私模式）静默降级为未登录，不影响页面渲染。
 */

/** sessionStorage 键名：账号名 */
const SESSION_ACCOUNT_KEY = "mbz.portal.account";

/** sessionStorage 键名：登录 token */
const SESSION_TOKEN_KEY = "mbz.portal.token";

function readItem(key: string): string {
  if (typeof window === "undefined") {
    return "";
  }
  try {
    return window.sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function writeItem(key: string, value: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // 写入失败不阻断登录流程，仅表现为刷新后需要重新登录
  }
}

function removeItem(key: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // 同上，忽略清理失败
  }
}

/** 读取登录账号名；未登录或读取失败返回空串 */
export function readSessionAccount(): string {
  return readItem(SESSION_ACCOUNT_KEY);
}

/** 写入登录账号名 */
export function writeSessionAccount(account: string): void {
  writeItem(SESSION_ACCOUNT_KEY, account);
}

/** 读取登录 token；未登录或读取失败返回空串 */
export function readSessionToken(): string {
  return readItem(SESSION_TOKEN_KEY);
}

/** 写入登录 token */
export function writeSessionToken(token: string): void {
  writeItem(SESSION_TOKEN_KEY, token);
}

/** 清除登录态（账号名 + token） */
export function clearSessionAccount(): void {
  removeItem(SESSION_ACCOUNT_KEY);
  removeItem(SESSION_TOKEN_KEY);
}

/** 是否已登录（登录态判定唯一入口，路由守卫与 portal store 共用） */
export function isSessionAuthenticated(): boolean {
  return readSessionAccount().length > 0;
}
