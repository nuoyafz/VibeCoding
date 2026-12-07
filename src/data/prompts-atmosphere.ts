import type { PromptItem } from '../types/prompt'

export const ATMOSPHERE_PROMPTS: PromptItem[] = [
  {
    id: 'shimmer-beam-btn',
    name: '按钮微光扫过',
    enName: 'Shimmer Beam Button',
    category: 'atmosphere',
    tagline: '一道倾斜微光周期性或悬停时掠过主按钮表面，轻盈吸引视线却不刺眼。',
    constraints: ['倾斜 20deg 光带', '间隔周期克制', '仅用于主 CTA'],
    prompt:
      '为主操作按钮添加微光扫过效果（Shimmer Beam Button）：在按钮伪元素上绘制一道倾斜透明白色高光带，每 3.2 秒或在 hover 时从左至右丝滑掠过，提升按钮精致度与点击转化。',
    beforeLabel: '静态纯色按钮',
    afterLabel: '微光周期扫过',
    css: `
      @keyframes shm { 0% { transform: translateX(-140%) skewX(-20deg); } 50%,100% { transform: translateX(220%) skewX(-20deg); } }
      .sb-btn { position: relative; overflow: hidden; padding: 9px 18px; border-radius: 10px; border: 1px solid rgba(255,255,255,.18); background: linear-gradient(135deg, #4f46e5, #6366f1); color: #fff; font-size: 12px; font-weight: 600; }
      .sb-a::after { content: ''; position: absolute; top: 0; bottom: 0; left: 0; width: 45%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.42), transparent); animation: shm 2.6s ease-in-out infinite; }
    `,
    beforeHtml: `<button class="sb-btn">立即免费体验</button>`,
    afterHtml: `<button class="sb-btn sb-a">立即免费体验 ✦</button>`,
    previewCode: `@keyframes shimmer {
  0% { transform: translateX(-140%) skewX(-20deg); }
  100% { transform: translateX(220%) skewX(-20deg); }
}
.btn-shimmer::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
  animation: shimmer 3s infinite;
}`,
  },
  {
    id: 'top-inner-highlight',
    name: '内高光立体按键',
    enName: 'Top Inner Highlight',
    category: 'atmosphere',
    tagline: '给暗色按钮与卡片顶部加一条 1px 半透明内高光，瞬间模拟顶部自然打光。',
    constraints: ['inset 0 1px 0', '白光 12%~25%', 'Linear 经典细节'],
    prompt:
      '暗色按钮与悬浮卡片顶部加入内高光（Top Inner Highlight）：通过 box-shadow: inset 0 1px 0 rgba(255,255,255,0.16) 模拟顶部受光边缘，配合微弱外阴影，让深色控件瞬间拥有精致立体厚度。',
    beforeLabel: '扁平无受光',
    afterLabel: '1px 顶部受光边',
    css: `
      .ih-btn { padding: 10px 18px; border-radius: 10px; background: #202026; color: #f4f4f5; border: 1px solid rgba(255,255,255,.08); font-size: 12px; font-weight: 500; }
      .ih-a { background: linear-gradient(180deg, #2b2b34 0%, #1d1d23 100%); border: 1px solid rgba(255,255,255,.12); box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 6px 16px rgba(0,0,0,.45); }
    `,
    beforeHtml: `<button class="ih-btn">扁平暗色按钮</button>`,
    afterHtml: `<button class="ih-btn ih-a">立体微高光按钮</button>`,
    previewCode: `<button className="rounded-xl border border-white/10 bg-gradient-to-b from-zinc-800 to-zinc-900 px-4 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_14px_rgba(0,0,0,0.4)]">
  生成页面
</button>`,
  },
  {
    id: 'radial-grid-mask',
    name: '径向网格遮罩背景',
    enName: 'Radial Grid / Dot Mask',
    category: 'atmosphere',
    tagline: '工程感点阵或细网格配合径向渐隐遮罩，中心清晰、四周柔和消融进背景。',
    constraints: ['radial-gradient mask', '网格低透明度', '极具科技秩序感'],
    prompt:
      'Hero 背景使用径向网格遮罩（Radial Grid / Dot Pattern Mask）：铺设 24px 细点阵或细网格背景，再叠加 mask-image: radial-gradient(ellipse 65% 60% at 50% 40%, black 35%, transparent 100%)，让网格向边缘自然隐去。',
    beforeLabel: '铺满生硬网格',
    afterLabel: '径向渐隐微网格',
    css: `
      .rg-box { width: 146px; height: 92px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; }
      .rg-grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(129,140,248,.48) 1px, transparent 1px); background-size: 14px 14px; }
      .rg-mask { -webkit-mask-image: radial-gradient(circle at 50% 50%, black 25%, transparent 78%); mask-image: radial-gradient(circle at 50% 50%, black 25%, transparent 78%); }
    `,
    beforeHtml: `<div class="rg-box"><div class="rg-grid"></div><span style="position:relative;z-index:2">生硬铺满</span></div>`,
    afterHtml: `<div class="rg-box"><div class="rg-grid rg-mask"></div><span style="position:relative;z-index:2">径向柔隐</span></div>`,
    previewCode: `<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(129,140,248,0.28)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black_40%,transparent_100%)]" />`,
  },
  {
    id: 'shimmer-skeleton',
    name: '骨架屏微光加载',
    enName: 'Shimmer Skeleton',
    category: 'atmosphere',
    tagline: '数据加载时用与真实排版一致的圆角骨架 + 柔和扫光替代单调转圈，显著降低等待焦虑。',
    constraints: ['匹配内容骨架', '低对比扫光', '平滑渐显替换'],
    prompt:
      '异步列表加载状态采用骨架屏微光加载（Shimmer Skeleton）：按卡片真实排版绘制圆角灰块，叠加一条缓慢向右扫过的柔和渐变高光，而非全屏居中旋转菊花图标。',
    beforeLabel: '普通转圈等待',
    afterLabel: '丝滑骨架扫光',
    css: `
      @keyframes skSpin { to { transform: rotate(360deg); } }
      @keyframes skWave { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      .sk-spin { width: 22px; height: 22px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: skSpin .8s linear infinite; }
      .sk-card { width: 138px; display: flex; flex-direction: column; gap: 7px; }
      .sk-bar { border-radius: 6px; background: linear-gradient(90deg, var(--surface2) 25%, rgba(129,140,248,.18) 50%, var(--surface2) 75%); background-size: 200% 100%; animation: skWave 1.8s ease-in-out infinite; }
    `,
    beforeHtml: `<div class="sk-spin"></div>`,
    afterHtml: `<div class="sk-card"><div class="sk-bar" style="height:36px;border-radius:8px"></div><div class="sk-bar" style="height:10px;width:72%"></div><div class="sk-bar" style="height:10px;width:48%"></div></div>`,
    previewCode: `<div className="space-y-2.5 animate-pulse">
  <div className="h-24 rounded-xl bg-zinc-800/80" />
  <div className="h-3 w-3/4 rounded bg-zinc-800/80" />
  <div className="h-3 w-1/2 rounded bg-zinc-800/80" />
</div>`,
  },
  {
    id: 'colored-ambient-shadow',
    name: '环境色弥散投影',
    enName: 'Colored Ambient Shadow',
    category: 'atmosphere',
    tagline: '彩色按钮或主卡片使用同色系低饱和柔和投影，比脏脏的黑灰色阴影高级十倍。',
    constraints: ['同色系低透明', '大模糊半径', '多层阴影叠加'],
    prompt:
      '彩色主按钮与高亮卡片使用环境色弥散投影（Colored Ambient Shadow）：避免默认浑浊黑影，改为叠加一层同色系低透明大模糊投影（如 shadow-[0_12px_32px_-8px_rgba(99,102,241,0.45)]），营造轻盈自发光悬浮感。',
    beforeLabel: '浑浊黑灰阴影',
    afterLabel: '同色环境光影',
    css: `
      .as-btn { padding: 10px 18px; border-radius: 12px; background: linear-gradient(135deg, #6366f1, #4f46e5); color: #fff; border: 0; font-size: 12px; font-weight: 600; }
      .as-b { box-shadow: 0 8px 14px rgba(0,0,0,.65); }
      .as-a { box-shadow: 0 12px 28px -6px rgba(99,102,241,.6), 0 4px 10px -2px rgba(79,70,229,.35); }
    `,
    beforeHtml: `<button class="as-btn as-b">黑色脏阴影</button>`,
    afterHtml: `<button class="as-btn as-a">靛蓝弥散光影</button>`,
    previewCode: `<button className="rounded-xl bg-indigo-500 px-5 py-2.5 text-white shadow-[0_12px_30px_-8px_rgba(99,102,241,0.55)]">
  开始构建
</button>`,
  },
  {
    id: 'animated-beam-meteors',
    name: '流星与光束连接轨',
    enName: 'Animated Beam / Meteors',
    category: 'atmosphere',
    tagline: '在暗黑架构图或背景中流淌的极细能量光束，直观表达“数据流动 / AI 驱动”。',
    constraints: ['极细 1-2px 尾迹', '低密度不杂乱', 'SVG/CSS 动画'],
    prompt:
      '产品架构连接区或暗色 Hero 顶部点缀流星/光束轨（Animated Beam / Meteors）：用极细渐变发光短线沿节点连接轨道循环滑行，象征工作流自动运转，保持低密度与柔和亮度。',
    beforeLabel: '静态连接线',
    afterLabel: '流动能量光束',
    css: `
      @keyframes bmFlow { 0% { left: -30%; opacity: 0; } 25% { opacity: 1; } 75% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
      .bm-row { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 0 6px; }
      .bm-node { width: 32px; height: 32px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0; }
      .bm-line { flex: 1; height: 2px; background: var(--border); position: relative; overflow: hidden; border-radius: 99px; }
      .bm-pulse { position: absolute; top: 0; bottom: 0; width: 36%; background: linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent); animation: bmFlow 1.8s ease-in-out infinite; }
    `,
    beforeHtml: `<div class="bm-row"><div class="bm-node">词</div><div class="bm-line"></div><div class="bm-node">AI</div></div>`,
    afterHtml: `<div class="bm-row"><div class="bm-node" style="border-color:rgba(99,102,241,.5)">词</div><div class="bm-line"><div class="bm-pulse"></div></div><div class="bm-node" style="border-color:rgba(56,189,248,.5)">AI</div></div>`,
    previewCode: `<div className="relative h-[2px] flex-1 overflow-hidden bg-white/10">
  <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-[beam_2s_ease-in-out_infinite]" />
</div>`,
  },
]
