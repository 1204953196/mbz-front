import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

import DefaultLayout from "@/layouts/DefaultLayout.vue";

/**
 * 路由表（组长维护骨架）。
 * 各领域 owner 交付自己的页面后，只需把对应 component 换成自己的 view，
 * 路径与页面入口保持不变，避免动布局与导航。
 */
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      {
        path: "",
        name: "home",
        component: () => import("@/views/home/HomeView.vue"),
        meta: { title: "对话页" }
      },
      {
        path: "practice",
        name: "practice",
        component: () => import("@/views/placeholder/PracticePlaceholder.vue"),
        meta: { title: "自主练习" }
      },
      {
        path: "exam",
        name: "exam",
        component: () => import("@/views/placeholder/ExamPlaceholder.vue"),
        meta: { title: "章节考试" }
      },
      {
        path: "analytics",
        name: "analytics",
        component: () => import("@/views/placeholder/AnalyticsPlaceholder.vue"),
        meta: { title: "学情看板" }
      }
    ]
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/"
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) ?? "";
  document.title = title ? title + " · 码帮智" : "码帮智 · 教育智能体平台";
});

export default router;
