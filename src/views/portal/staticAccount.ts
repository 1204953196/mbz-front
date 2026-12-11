/**
 * 门户演示用静态账号（组长维护的骨架占位）
 * ------------------------------------------------------------------
 * 用途：本期后端没有登录接口（AGENTS.md §10 不做鉴权），门户骨架先用一组
 * 写死的前端账号打通登录链路，便于演示与联调页面跳转。
 *
 * 重要：
 * - 这是**前端静态占位**，不是真实鉴权：账号密码在前端源码里可见，
 *   任何人都能绕过，**不可用于生产环境**，也不要在真实业务里复用此模式；
 * - 后端登录接口就绪后，本文件与 verifyStaticAccount 应整体删除，
 *   登录页改为走 src/api/http.ts 请求真实接口；
 * - 不要在此文件中加入任何真实账号、密钥或用户数据。
 */

/** 静态演示账号 */
export const STATIC_ACCOUNT = {
  username: "admin",
  password: "123456"
} as const;

/**
 * 校验账号密码是否为静态演示账号。
 * 纯函数：只做大小写敏感的精确比对，不做任何网络请求。
 */
export function verifyStaticAccount(username: string, password: string): boolean {
  return username === STATIC_ACCOUNT.username && password === STATIC_ACCOUNT.password;
}
