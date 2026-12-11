import { describe, expect, it, beforeEach } from "vitest";
import { mount, flushPromises } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import ElementPlus from "element-plus";
import { createRouter, createWebHistory, type Router } from "vue-router";

import PortalLoginView from "@/views/portal/PortalLoginView.vue";
import { usePortalStore } from "@/stores/portal";
import { STATIC_ACCOUNT, verifyStaticAccount } from "@/views/portal/staticAccount";
import { clearSessionAccount } from "@/utils/portalSession";

/**
 * 门户静态账号登录（骨架占位，非真实鉴权）：
 * - verifyStaticAccount 纯函数校验
 * - 登录页：账号密码正确 -> 记录登录态并进入**登录后工作台 /home**；
 *   带 redirect 时回到原目标页；错误或为空 -> 不登录
 */
// 登录态持久化在 sessionStorage，用例之间必须清理，避免相互污染
beforeEach(() => {
  clearSessionAccount();
});

async function mountLogin(): Promise<{ wrapper: ReturnType<typeof mount>; router: Router }> {
  const pinia = createPinia();
  setActivePinia(pinia);
  const router = createRouter({
    history: createWebHistory(),
    routes: [
      { path: "/", component: { template: "<div />" } },
      { path: "/login", component: { template: "<div />" } },
      { path: "/home", component: { template: "<div />" } },
      { path: "/practice", component: { template: "<div />" } }
    ]
  });
  await router.push("/login");
  await router.isReady();
  const wrapper = mount(PortalLoginView, {
    global: { plugins: [ElementPlus, router, pinia] }
  });
  return { wrapper, router };
}

async function submit(wrapper: ReturnType<typeof mount>, account: string, secret: string): Promise<void> {
  const inputs = wrapper.findAll(".portal-sign__input");
  await inputs[0].setValue(account);
  await inputs[1].setValue(secret);
  await wrapper.find("form").trigger("submit");
  await flushPromises();
}

describe("verifyStaticAccount", () => {
  it("静态账号密码匹配时通过", () => {
    expect(verifyStaticAccount("admin", "123456")).toBe(true);
    expect(verifyStaticAccount(STATIC_ACCOUNT.username, STATIC_ACCOUNT.password)).toBe(true);
  });

  it("账号或密码错误时拒绝", () => {
    expect(verifyStaticAccount("admin", "wrong")).toBe(false);
    expect(verifyStaticAccount("guest", "123456")).toBe(false);
    expect(verifyStaticAccount("Admin", "123456")).toBe(false);
    expect(verifyStaticAccount("", "")).toBe(false);
  });
});

describe("PortalLoginView", () => {
  it("正确账号密码登录成功并进入登录后工作台", async () => {
    const { wrapper, router } = await mountLogin();
    await submit(wrapper, "admin", "123456");
    const portal = usePortalStore();
    expect(portal.account).toBe("admin");
    expect(portal.isLoggedIn).toBe(true);
    expect(router.currentRoute.value.path).toBe("/home");
  });

  it("密码错误时不登录且停留在登录页", async () => {
    const { wrapper, router } = await mountLogin();
    await submit(wrapper, "admin", "wrong");
    expect(usePortalStore().isLoggedIn).toBe(false);
    expect(router.currentRoute.value.path).toBe("/login");
  });

  it("账号或密码为空时不登录", async () => {
    const { wrapper } = await mountLogin();
    await submit(wrapper, "", "");
    expect(usePortalStore().isLoggedIn).toBe(false);
  });

  it("退出登录后清空账号", async () => {
    const { wrapper } = await mountLogin();
    await submit(wrapper, "admin", "123456");
    const portal = usePortalStore();
    expect(portal.isLoggedIn).toBe(true);
    portal.logout();
    expect(portal.account).toBe("");
    expect(portal.isLoggedIn).toBe(false);
  });
});
