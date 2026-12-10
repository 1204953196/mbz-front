# 码帮智 · 前端工程（mbz-front）

> **owner：组长**（工程骨架 + 公共组件 + 类型层 + axios 封装 + 布局）。
> 各领域页面由对应 owner 在自己的目录内实现，**不得修改** `src/components/`、`src/types/`、`src/api/http.ts`、`src/layouts/`。

## 技术栈

Vue 3 + Vite + TypeScript + Vue Router + Pinia + Element Plus + Axios + ECharts

## 目录与归属

| 路径 | 内容 | owner |
|---|---|---|
| `src/types/` | TS 类型（02 文档 §7 / §8 唯一来源） | 组长 |
| `src/api/http.ts` | axios 实例：统一 baseURL、解包、弹错、注入 X-Trace-Id | 组长 |
| `src/components/` | `ChatWindow` / `QuestionRenderer` / `ResultPanel`（props 已冻结） | 组长 |
| `src/layouts/` | `DefaultLayout`：侧边导航 + 顶栏 + 四页入口 | 组长 |
| `src/stores/useSession.ts` | 跨域共享状态（studentId / conversationId） | 组长 |
| `src/stores/{sales,teaching,practice,analytics}.ts` | 各域 store 骨架 | 对应领域 owner |
| `src/views/home/` | 对话页外壳（营销 / 答疑两个标签） | 组长建外壳，标签内容分属组员2 / 组员3 |
| `src/views/practice*` `src/views/exam*` | 自主练习页 / 章节考试页 | 组员1 |
| `src/views/analytics*` | 学情看板页 | 组员4 |

## 公共组件 props 契约（已冻结，D2）

### ChatWindow

```ts
interface Props {
  messages: ChatMessage[]
  loading?: boolean      // 默认 false
  disabled?: boolean     // 默认 false
  placeholder?: string   // 默认 "请输入内容，Ctrl + Enter 发送"
  emptyText?: string     // 默认 "还没有对话记录"
}
// emit: (event: "send", message: string) => void
```

### QuestionRenderer

```ts
interface Props {
  question: Question
  modelValue?: AnswerValue | null   // v-model
  readonly?: boolean
  showExplanation?: boolean
}
// emit: (event: "update:modelValue", value: AnswerValue) => void
```

### ResultPanel

```ts
interface Props {
  results: GradeResult[]
  totalScore?: number | null
  fullScore?: number       // 默认 100
  correctCount?: number
  questionCount?: number
}
```

## 铁律（01 文档 §3.2 / §10，AGENTS.md §9）

- 请求一律走 `src/api/http.ts`，**禁止页面内裸 axios**
- 统一响应 `{code, message, data, traceId}`，成功时 http 层已解包出 `data`
- 错误提示由 axios 拦截器统一弹出，**页面不重复弹**
- 题型渲染统一 `QuestionRenderer`，分支由 `QUESTION_TYPE_BRANCH` 决定
- 页面**禁止**出现 `questionType === "indefinite"` 这类判断（`indefinite` / `essay` 只存在于映射表与渲染分支）
- 外部 ID 一律 string（`courseId` / `chapterId` / `videoId` / `studentId`），发请求前断言 `typeof id === "string"`
- `durationSeconds` 是浮点秒，**不取整**；分钟由 `durationSeconds / 60` 得出
- props 一律显式 TS interface，**禁止 any**
- 所有列表页必须有 loading / empty / error 三态

## 命令（Windows PowerShell）

```powershell
npm install
npm run dev        # 开发服务器，/api 代理到 127.0.0.1:8000
npm run type-check # vue-tsc 类型检查
npm run build      # 类型检查 + 生产构建，产物在 dist/
npm run test       # Vitest 单测
```

## 后端联调

先在后端仓库启动服务（默认 8000）：

```powershell
cd ..\mbz-back
.\.venv\Scripts\python.exe -m uvicorn api.main:app --reload
```

Vite 已配置 `/api` 代理到 `http://127.0.0.1:8000`，前端无需额外配置。
