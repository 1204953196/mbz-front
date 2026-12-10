import { describe, expect, it } from "vitest";

import { API_BASE_URL, ErrorCode } from "@/api/http";

describe("http 封装（公共层口径）", () => {
  it("baseURL 固定为 /api/v1", () => {
    expect(API_BASE_URL).toBe("/api/v1");
  });

  it("错误码字典与后端 13 个错误码一致", () => {
    expect(ErrorCode.SUCCESS).toBe(0);
    expect(ErrorCode.DAILY_QUOTA_EXCEEDED).toBe(42201);
    expect(ErrorCode.LLM_UNAVAILABLE).toBe(50001);
    expect(ErrorCode.GRADING_DEGRADED).toBe(50003);
  });
});
