<!--
  门户官网登录页（组长维护的骨架页面）。
  登录成功后进入**登录后工作台** /home（功能中枢），而不是回到官网首页。
-->
<template>
  <div class="portal-sign portal-root">
    <div class="portal-sign__card">
      <router-link class="portal-sign__logo" to="/">
        <span class="portal-sign__mark">码</span>
        <span class="portal-sign__name">码帮智</span>
      </router-link>

      <h1 class="portal-sign__heading">登录你的账号</h1>

      <div class="portal-sign__tabs">
        <span class="portal-sign__tab portal-sign__tab--active">登录</span>
        <span class="portal-sign__dot">·</span>
        <a class="portal-sign__tab" href="#" @click.prevent="handleRegister">注册</a>
      </div>

      <form class="portal-sign__form" @submit.prevent="handleSubmit">
        <label class="portal-sign__field">
          <span class="portal-sign__icon">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="7" y="2.5" width="10" height="19" rx="2" />
              <path d="M11 18.5h2" />
            </svg>
          </span>
          <input
            v-model.trim="username"
            class="portal-sign__input"
            type="text"
            autocomplete="username"
            placeholder="账号"
          />
        </label>

        <label class="portal-sign__field">
          <span class="portal-sign__icon">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="4" y="10.5" width="16" height="10" rx="2" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
          <input
            v-model.trim="password"
            class="portal-sign__input"
            type="password"
            autocomplete="current-password"
            placeholder="密码"
          />
        </label>

        <button class="portal-sign__submit" type="submit">登录</button>
      </form>

      <p class="portal-sign__hint">
        演示账号：{{ STATIC_ACCOUNT.username }}　密码：{{ STATIC_ACCOUNT.password }}（静态占位，非真实鉴权）
      </p>

      <div class="portal-sign__more">
        <h6 class="portal-sign__more-title">社交帐号登录</h6>
        <ul class="portal-sign__more-list">
          <li>
            <button class="portal-sign__social" type="button" aria-label="微信登录" @click="handleSocial('微信')">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M9 4C5.7 4 3 6.3 3 9.2c0 1.7.9 3.2 2.4 4.2L5 15.8l2.7-1.3c.4.1.9.1 1.3.1 3.3 0 6-2.3 6-5.2S12.3 4 9 4z" />
                <path d="M15 9c3.3 0 6 2.3 6 5.2 0 1.7-.9 3.2-2.4 4.2l.4 2.4-2.7-1.3c-.4.1-.9.1-1.3.1-3.3 0-6-2.3-6-5.2" />
              </svg>
            </button>
          </li>
          <li>
            <button class="portal-sign__social" type="button" aria-label="QQ 登录" @click="handleSocial('QQ')">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M5 11c0-3 3.1-5 7-5s7 2 7 5" />
                <circle cx="9.5" cy="11" r="1" />
                <circle cx="14.5" cy="11" r="1" />
                <path d="M7 15c1.5 1.6 3.2 2.4 5 2.4S15.5 16.6 17 15" />
              </svg>
            </button>
          </li>
        </ul>
        <router-link class="portal-sign__forget" to="/">忘记密码？</router-link>
      </div>

      <p class="portal-sign__back">
        <router-link to="/">返回首页</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";

import { usePortalStore } from "@/stores/portal";
import { STATIC_ACCOUNT, verifyStaticAccount } from "@/views/portal/staticAccount";

/**
 * 登录页（组长维护的骨架页面）。
 *
 * 结构对齐参考站 mbz-edu.cn /login：logo + 登录/注册切换 + 账号/密码 + 社交登录；
 * 视觉对齐 https://www.apple.com.cn/ ：浅灰底 + 白卡 + 胶囊主按钮 + 发丝线输入框。
 *
 * 登录校验：本期后端没有登录接口（AGENTS.md §10 不做鉴权），
 * 先用 staticAccount.ts 里的**前端静态账号**打通链路：
 * 校验通过 -> 记录登录态并进入**登录后工作台 /home**；
 * 若本次登录是被路由守卫拦下来的（query.redirect 带原目标），登录后回到原目标页；
 * 不通过 -> 提示账号或密码错误。
 * 后端接口就绪后，handleSubmit 改为请求真实接口，静态账号整体删除。
 *
 * 页面结构边界：登录页挂在门户官网壳里（品牌一致性），
 * 登录后的功能一律在应用壳（左侧导航）里，官网不再承载登录后的功能内容。
 */
const router = useRouter();
const route = useRoute();
const portal = usePortalStore();

const username = ref<string>("");
const password = ref<string>("");

function handleSubmit(): void {
  const account = username.value.trim();
  if (account.length === 0 || password.value.length === 0) {
    ElMessage.warning("请输入账号与密码");
    return;
  }
  if (!verifyStaticAccount(account, password.value)) {
    ElMessage.error("账号或密码错误");
    return;
  }
  portal.login(account);
  ElMessage.success("登录成功");
  void router.push(resolveRedirect(route.query.redirect));
}

/**
 * 登录后的回跳目标：路由守卫把原目标写在 query.redirect 里。
 * 只允许站内绝对路径，避免开放重定向；缺省或非法值回**登录后工作台**。
 */
function resolveRedirect(raw: unknown): string {
  if (typeof raw !== "string") {
    return "/home";
  }
  if (!raw.startsWith("/") || raw.startsWith("//")) {
    return "/home";
  }
  return raw;
}

function handleRegister(): void {
  ElMessage.info("注册功能尚未开放，敬请期待");
}

function handleSocial(name: string): void {
  ElMessage.info(name + "登录尚未接入，敬请期待");
}
</script>

<style scoped>
.portal-sign {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 48px 20px;
  background-color: var(--surface-2);
  background-image: var(--scrim-light), url("/images/login-bg.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.portal-sign__card {
  box-sizing: border-box;
  width: 400px;
  max-width: 100%;
  padding: 40px 40px 32px;
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-panel);
  box-shadow: var(--shadow-card);
}

.portal-sign__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-bottom: 22px;
  text-decoration: none;
}

.portal-sign__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--ink);
  color: var(--on-accent);
  font-size: 15px;
  font-weight: 600;
}

.portal-sign__name {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.portal-sign__heading {
  margin: 0 0 8px;
  text-align: center;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ink);
}

.portal-sign__tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 26px;
  font-size: 15px;
}

.portal-sign__tab {
  color: var(--ink-3);
  text-decoration: none;
}

.portal-sign__tab--active {
  color: var(--ink);
  font-weight: 500;
}

.portal-sign__dot {
  color: var(--border);
}

.portal-sign__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.portal-sign__field {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-control);
  background: var(--surface);
  transition: box-shadow var(--duration-base) ease, border-color var(--duration-base) ease;
}

.portal-sign__field:hover {
  border-color: var(--ink-3);
}

.portal-sign__field:focus-within {
  border-color: var(--blue);
  box-shadow: var(--focus-ring);
}

.portal-sign__icon {
  display: inline-flex;
  color: var(--ink-3);
}

.portal-sign__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  color: var(--ink);
}

/* 浏览器自动填充默认给输入框套黄底，这里压回卡片底色 */
.portal-sign__input:-webkit-autofill,
.portal-sign__input:-webkit-autofill:hover,
.portal-sign__input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px var(--surface) inset;
  -webkit-text-fill-color: var(--ink);
  caret-color: var(--ink);
}

.portal-sign__submit {
  height: 44px;
  margin-top: 6px;
  border: none;
  border-radius: var(--radius-pill);
  background: var(--blue);
  color: var(--on-accent);
  font-family: inherit;
  font-size: 17px;
  cursor: pointer;
  transition: background-color var(--duration-base) ease;
}

.portal-sign__submit:hover:not(:disabled) {
  background: var(--blue-hover);
}

.portal-sign__hint {
  margin: 14px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ink-3);
  text-align: center;
}

.portal-sign__more {
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid var(--border-soft);
}

.portal-sign__more-title {
  margin: 0 0 14px;
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
  text-align: center;
}

.portal-sign__more-list {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
}

.portal-sign__social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink-2);
  cursor: pointer;
  transition: background-color var(--duration-base) ease,
    border-color var(--duration-base) ease, color var(--duration-base) ease;
}

.portal-sign__social:hover {
  background: var(--surface-2);
  border-color: var(--ink-3);
  color: var(--ink);
}

.portal-sign__forget {
  display: block;
  text-align: center;
  font-size: 13px;
  color: var(--link);
  text-decoration: none;
}

.portal-sign__forget:hover {
  color: var(--blue-hover);
}

.portal-sign__back {
  margin: 20px 0 0;
  text-align: center;
  font-size: 13px;
}

.portal-sign__back a {
  color: var(--ink-3);
  text-decoration: none;
}

.portal-sign__back a:hover {
  color: var(--link);
}

/* ---------- 窄屏 ---------- */
@media (max-width: 640px) {
  .portal-sign {
    align-items: flex-start;
    padding: var(--space-6) var(--space-4);
  }

  .portal-sign__card {
    padding: var(--space-8) var(--space-6) var(--space-6);
  }

  /* 小于 16px 的输入框在 iOS 上会触发页面自动放大 */
  .portal-sign__input {
    font-size: 16px;
  }
}
</style>
