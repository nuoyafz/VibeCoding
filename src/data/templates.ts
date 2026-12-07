import type { PromptTemplate } from '../types/prompt'

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'tpl-saas-official',
    title: '现代极简 SaaS 官网模板',
    subtitle: 'Linear / Vercel 风格暗色官网，留白充足、层次分明、克制高级',
    badge: '最推荐 · 通用官网',
    usedTerms: ['吸顶导航', '深色层次', '嵌套圆角', '透明描边', '滚动渐显', '聚光灯卡片', '跑马灯'],
    prompt: `请使用 React + Tailwind CSS + Framer Motion 构建一个现代极简 SaaS 产品官网，默认暗色模式并支持浅色/深色平滑切换。

【视觉与质感规范】
1. 深色层次（Dark Mode Layering）：画布底色 #09090B，卡片 #111114，嵌套容器 #18181B，悬浮层 #222226，拒绝纯黑一抹黑。
2. 嵌套圆角（Nested Border Radius）：严格遵守内圆角 = 外圆角 - 内边距（例如外框 rounded-2xl 搭配 p-2，内框 rounded-lg）。
3. 透明描边（Transparent Stroke）：全站使用 border-white/[0.08]（hover 提亮至 0.18），浅色模式用 border-black/[0.08]。
4. 统一图标线宽：全站使用 Lucide Icons，锁定 strokeWidth={1.75}；主标题使用银白金属渐变文字 + text-balance 平衡换行。
5. 首屏背景叠加克制的弥散光晕（blur-3xl）与径向渐隐点阵网格。

【页面结构与动效规范】
1. 顶部吸顶导航（Sticky Header）：初始通透，滚动超过 24px 平滑过渡为半透明毛玻璃 + 细底描边。
2. Hero 首屏：使用 min-h-dvh 动态视口高度，徽章 → 主标题 → 副标题 → 双按钮按 70ms 错峰入场；主按钮配微光扫过 + 触觉按压缩放（active:scale-[0.96]）。
3. 客户 Logo 墙：使用无缝跑马灯（Infinite Marquee），两侧加 CSS mask-image 边缘渐隐，悬停暂停。
4. 核心特性区：采用 Bento 便当盒非对称网格，卡片加入鼠标聚光灯追踪（Spotlight Glow），进入视口时滚动渐显（once: true，位移 ≤ 14px，轻模糊消散）。
5. 性能与约束：全站动效柔和克制、采用 spring / cubic-bezier(0.16, 1, 0.3, 1) 缓动，仅动画 transform/opacity/filter，移动端完全响应式堆叠。`,
  },
  {
    id: 'tpl-portfolio',
    title: '高质感设计师 / 开发者作品集模板',
    subtitle: '强视觉叙事、横向画廊、3D 轻倾与精致微交互，一眼脱颖而出',
    badge: '个人品牌 · 作品集',
    usedTerms: ['开场入场动画', '遮罩展开', '横向滚动', '3D 视差倾斜', '弹性导航指示器', '微噪点质感'],
    prompt: `请使用 React + Tailwind CSS + Framer Motion 搭建一个极简高级的个人作品集网站，偏向简约现代、少而精的画廊审美。

【视觉细节】
1. 表面叠加 4% 低透明度 SVG 胶片噪点（Film Grain）消除数码塑料感，卡片采用嵌套圆角与 1px 顶部内高光。
2. 标题与正文对比度清晰，关键年份与数据指标启用 tabular-nums 等宽数字，多行标题使用 text-balance。
3. 导航分类切换使用弹性共享胶囊指示器（Framer Motion layoutId）。

【交互与动效】
1. 首屏个人宣言配合荧光笔扫过高亮（Hero Text Highlight）与柔和错峰入场动画。
2. 精选项目封面图进入视口时使用 clip-path 遮罩展开（Mask Reveal）配合图片 1.06→1.0 缓缩；卡片支持克制的 3D 视差倾斜（±8deg 内）。
3. 探索作品集区支持横向滚动（Horizontal Scroll）+ scroll-snap-align 磁吸对齐，隐藏丑陋滚动条并叠加左右边缘渐隐。
4. 弹窗与详情抽屉采用非零微缩放（scale 0.95 → 1）+ 轻微 blur 模糊切换，拒绝生硬弹出。`,
  },
  {
    id: 'tpl-apple-landing',
    title: 'Apple 风叙事感产品落地页模板',
    subtitle: '沉浸式滚动叙事、视差景深、液态玻璃胶囊与数字递增指标',
    badge: '旗舰发布 · 叙事页',
    usedTerms: ['滚动叙事', '视差滚动', 'Apple 液态玻璃', '数字滚动递增', '粘性分栏', '动态视口高度'],
    prompt: `请打造一个 Apple 旗舰发布会风格的产品介绍落地页，注重呼吸感留白、滚动节奏与光学级质感。

【核心体验】
1. 首屏采用 100dvh 动态视口高度，前景标题与背景主视觉叠加克制的视差滚动（Parallax Scroll，背景 0.35x 慢速位移）。
2. 顶部或底部悬浮胶囊操作栏采用液态玻璃质感（高饱和 backdrop-blur + 内顶高光 + 接触阴影，可选接入 WebGL2 光学折射模块）。
3. 核心卖点宣言区使用滚动叙事（Scroll Narrative）：句子默认 20% 透明度，随滚动进度逐句平滑点亮至 100%。
4. 性能参数区使用数字滚动递增（Number Ticker + tabular-nums）在进入视口时减速递增至目标值。
5. 细节解剖区采用粘性分栏布局（Sticky Split Layout）：左侧标题与说明粘性常驻，右侧多张细节大图顺滑滚动，移动端自动堆叠。`,
  },
  {
    id: 'tpl-bento-showcase',
    title: 'Bento 便当盒产品特性展示页',
    subtitle: '模块化信息网格 + 流光焦点卡 + 磁吸按钮，适合 AI 工具与独立产品',
    badge: '独立开发 · AI 产品',
    usedTerms: ['便当盒网格', '流光动态边框', '磁吸按钮', '形态切换按钮', '环境色投影', '骨架屏'],
    prompt: `请为一款 AI 效率工具设计高转化率产品落地页，核心采用 Bento Grid 模块化网格架构。

【设计要求】
1. 特性总览采用 3~4 列 Bento 便当盒非对称网格，主卖点大卡占 col-span-2 row-span-2，主推 Pro 卡片叠加缓慢旋转的流光动态边框（Animated Border Beam，周期 5s）。
2. 核心 CTA 按钮结合磁吸跟随（Magnetic Button，最大偏移 8px）+ 环境色弥散投影 + 触觉按压反馈（active:scale-96）。
3. 代码或 Prompt 演示块配备形态平滑切换复制按钮（点击图标 blur+scale 切换为绿勾并弹出轻提示）。
4. 所有异步预览态使用与真实卡片一致的 Shimmer 骨架屏微光加载，过渡丝滑零跳动。`,
  },
  {
    id: 'tpl-devtools-dark',
    title: '暗黑开发者工具 / 文档门户模板',
    subtitle: '极客秩序感、追踪光束时间线、悬浮标签与高可读性暗色层级',
    badge: 'DevTools · 极客风',
    usedTerms: ['滚动追踪光束', '径向网格遮罩', '文字解码', '磨砂玻璃态', '悬浮标签输入', '正片叠底'],
    prompt: `请设计一个极客向的开发者工具官网与文档门户，强调信息秩序、暗色可读性与克制科技感。

【视觉与交互】
1. 背景铺设 20px 细点阵并叠加径向渐隐遮罩（Radial Dot Mask），Hero 极客标签加入悬停字符解码微动效（Hyper Scramble Text）。
2. 接入流程与版本路线图使用左侧滚动追踪光束（Tracing Beam），蓝紫渐变细光束随阅读进度向下延伸。
3. 顶部快捷搜索与表单采用悬浮标签输入框（Floating Label Input）与错误轻抖反馈（Error Shake），快捷键弹窗使用磨砂玻璃态与非零微缩放入场。
4. 全站严格执行暗色 4 阶明度表面、透明细描边与统一 1.75px 线性图标，确保长时阅读舒适不疲劳。`,
  },
]
