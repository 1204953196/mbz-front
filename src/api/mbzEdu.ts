/**
 * 码帮主学院（www.mbz-edu.cn）账号接口封装 —— 门户登录专用（组长维护）
 * ------------------------------------------------------------------
 * 门户登录页不再使用前端静态账号，改为调用**码帮主学院线上账号体系**：
 *
 *   POST {base}/educenter/member/login        body { mobile, password }
 *        -> { success, code, message, data: { token } }   code=20000 成功
 *   GET  {base}/educenter/member/getMemberInfo  header token
 *        -> { success, code, message, data: { userInfo } }
 *
 * 与本项目后端（/api/v1）的差异，也是本文件单独建实例的原因：
 * - 响应信封不是 {code,message,data,traceId}，而是 {success,code,message,data}，
 *   成功码是 20000（不是 0），因此**不能**走 src/api/http.ts 的统一解包；
 * - 鉴权凭证是请求头 token（对方前端存在 cookie gj_token），
 *   登录成功后由本项目自己保存（见 utils/portalSession.ts），后续请求带在 header 上；
 * - 对方接口已放开 CORS（Access-Control-Allow-Origin: *），浏览器可直连，
 *   生产部署若改为同域反代，可用 VITE_MBZ_EDU_BASE 覆盖 baseURL。
 *
 * 约束：页面与 store 不得裸调 axios，一律经本文件；本文件不打印任何原始响应体。
 */

import axios from "axios";

/** 码帮主学院站点根地址（可用 VITE_MBZ_EDU_BASE 覆盖，默认线上 https://www.mbz-edu.cn） */
export const MBZ_EDU_BASE_URL = import.meta.env.VITE_MBZ_EDU_BASE ?? "https://www.mbz-edu.cn";

/** 对方接口成功码（其前端响应拦截器同样按 20000 判定成功） */
export const MBZ_EDU_SUCCESS_CODE = 20000;

/** 对方接口统一信封 */
export interface MbzEduEnvelope<T> {
  success: boolean;
  code: number;
  message: string;
  data: T;
}

/** 登录成功返回体 */
export interface MbzEduLoginData {
  token?: string;
}

/** 会员资料（只取展示需要的字段，其余字段不落本地） */
export interface MbzEduMemberInfo {
  id?: string;
  nickname?: string;
  mobile?: string;
  avatar?: string;
  isVip?: number;
}

export interface MbzEduMemberData {
  userInfo?: MbzEduMemberInfo | null;
}

/** 登录失败：message 是对方返回的可直接展示给用户的中文提示 */
export class MbzEduAuthError extends Error {
  readonly code: number;

  constructor(code: number, message: string) {
    super(message);
    this.name = "MbzEduAuthError";
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readCode(body: Record<string, unknown>): number {
  return typeof body.code === "number" ? body.code : -1;
}

function readMessage(body: Record<string, unknown>, fallback: string): string {
  return typeof body.message === "string" && body.message.length > 0 ? body.message : fallback;
}

/**
 * 从登录响应体里取出 token（纯函数，便于单测）。
 * 非成功码、缺 token 一律抛 MbzEduAuthError，调用方只需展示 message。
 */
export function readLoginToken(body: unknown): string {
  if (!isRecord(body)) {
    throw new MbzEduAuthError(-1, "登录服务返回格式异常，请稍后重试");
  }
  const code = readCode(body);
  if (code !== MBZ_EDU_SUCCESS_CODE) {
    throw new MbzEduAuthError(code, readMessage(body, "登录失败，请稍后重试"));
  }
  const data = isRecord(body.data) ? body.data : null;
  const token = data !== null && typeof data.token === "string" ? data.token : "";
  if (token.length === 0) {
    throw new MbzEduAuthError(code, "登录成功但未返回凭证，请稍后重试");
  }
  return token;
}

/**
 * 从会员资料响应体里取出 userInfo（纯函数）。
 * 未登录、资料为空或结构不符时返回 null，调用方回退到用手机号展示。
 */
export function readMemberInfo(body: unknown): MbzEduMemberInfo | null {
  if (!isRecord(body) || readCode(body) !== MBZ_EDU_SUCCESS_CODE) {
    return null;
  }
  const data = isRecord(body.data) ? body.data : null;
  const userInfo = data !== null && isRecord(data.userInfo) ? data.userInfo : null;
  if (userInfo === null) {
    return null;
  }
  return {
    id: typeof userInfo.id === "string" ? userInfo.id : undefined,
    nickname: typeof userInfo.nickname === "string" ? userInfo.nickname : undefined,
    mobile: typeof userInfo.mobile === "string" ? userInfo.mobile : undefined,
    avatar: typeof userInfo.avatar === "string" ? userInfo.avatar : undefined,
    isVip: typeof userInfo.isVip === "number" ? userInfo.isVip : undefined
  };
}

const client = axios.create({
  baseURL: MBZ_EDU_BASE_URL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" }
});

/**
 * 手机号 + 密码登录，成功返回 token。
 * 网络异常由 axios 抛出，页面按「登录失败」兜底提示。
 */
export async function loginWithMobile(mobile: string, password: string): Promise<string> {
  const response = await client.post<unknown>("/educenter/member/login", { mobile, password });
  return readLoginToken(response.data);
}

/**
 * 拉取会员资料（尽力而为）：拿不到时返回 null，不阻断登录，
 * 页面用手机号作为账号名展示。
 */
export async function fetchMemberInfo(token: string): Promise<MbzEduMemberInfo | null> {
  try {
    const response = await client.get<unknown>("/educenter/member/getMemberInfo", {
      headers: { token }
    });
    return readMemberInfo(response.data);
  } catch {
    console.warn("[mbz-edu] 获取会员资料失败，账号名回退为手机号");
    return null;
  }
}
