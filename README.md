# Vibe Prompt 工坊 · Liquid Glass 网页动效与视觉细节词库

面向 **Vibe Coding（Cursor / V0 / Bolt / Lovable）**、前端工程师与 UI 设计师的活体网页提示词弹药库。

## 核心亮点

- **52+ 高质感词库 + 5 套成品模板**：涵盖滚动与空间动效、微交互与物理手感、表面材质与光影细节、背景氛围特效、排版与现代布局五大维度。
- **Before vs After 实时沙盒对比**：每张卡片均采用极速 Shadow DOM 隔离沙盒实时渲染对比效果，支持**点击放大预览**、切换精看模式与一键复制 Prompt / 实现代码。
- **Apple 液态玻璃（Liquid Glass）全局光学体系**：
  - 集成 `yetai-boli` WebGL2 光学液态玻璃交互舞台（实时法线计算、折射、RGB 彩虹色散、菲涅尔高光与焦散投影）；
  - 顶部悬浮胶囊导航岛与底部灵动岛采用 SVG `<feDisplacementMap>` 真实光学边缘折射；
  - 卡片具备光标追踪棱镜流光液态边框。
- **隐藏双料彩蛋**：按 `G` 键、连点 3 次 Logo 或点击「液态彩蛋」，唤醒全站跟随式**光学液态放大透镜**、点击焦散水波纹与 **X-Ray 设计参数透视镜（按 `X`）**。
- **远程词库同步与自动扩展**：支持从远程 `registry.json` 一键拉取新词条零改代码实时渲染，并附带 `scripts/auto-fetch-prompts.mjs` 自动采集生成脚本。

## 本地运行与构建

```bash
npm install
npm run dev      # 启动本地开发预览 (http://localhost:5173)
npm run build    # 生产环境构建，产物输出至 dist/
```

## 部署说明（腾讯云 EdgeOne Makers / Vercel / Cloudflare Pages）

- **构建命令**：`npm run build`
- **输出目录**：`dist`
