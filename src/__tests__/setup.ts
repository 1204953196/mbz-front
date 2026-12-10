import { config } from "@vue/test-utils";

// Element Plus 在 jsdom 下需要屏蔽部分不兼容的浏览器 API。
config.global.stubs = {
  transition: false,
  "transition-group": false
};
