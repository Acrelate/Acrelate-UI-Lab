import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      // 上游组件固定使用 three@0.128 的导入别名，这里统一指向随项目安装的 three
      three128: "three",
    },
  },
});
