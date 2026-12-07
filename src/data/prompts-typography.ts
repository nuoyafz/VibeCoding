import type { PromptItem } from '../types/prompt'

export const TYPOGRAPHY_PROMPTS: PromptItem[] = [
  {
    id: 'bento-grid',
    name: '便当盒网格',
    enName: 'Bento Grid Layout',
    category: 'typography',
    tagline: 'Apple 发布会同款非对称模块化网格，用不同跨度卡片主次分明地呈现核心卖点。',
    constraints: ['CSS Grid 跨列/跨行', '统一圆角与间距', '移动端单列堆叠'],
    prompt:
      '核心特性介绍区采用便当盒网格布局（Bento Grid）：桌面端 3~4 列 CSS Grid，主卖点占 col-span-2 row-span-2，辅助特性占 1 格，所有卡片统一圆角与透明描边，移动端优雅降级为单列堆叠。',
    beforeLabel: '呆板等大四宫格',
    afterLabel: '非对称主次分明',
    css: `
      .bg-g { width: 146px; height: 92px; display: grid; gap: 5px; }
      .bg-c { border-radius: 7px; background: var(--surface); border: 1px solid var(--border); padding: 5px; font-size: 9px; color: var(--muted); }
      .bg-hi { background: linear-gradient(140deg, rgba(99,102,241,.28), var(--surface)); border-color: rgba(99,102,241,.4); color: var(--fg); font-weight: 600; }
    `,
    beforeHtml: `
      <div class="bg-g" style="grid-template-columns:1fr 1fr">
        <div class="bg-c">特性 1</div><div class="bg-c">特性 2</div>
        <div class="bg-c">特性 3</div><div class="bg-c">特性 4</div>
      </div>
    `,
    afterHtml: `
      <div class="bg-g" style="grid-template-columns:1.35fr 1fr;grid-template-rows:1fr 1fr">
        <div class="bg-c bg-hi" style="grid-row:span 2">核心主卖点<br/><span style="font-size:8px;opacity:.75">视觉聚焦</span></div>
        <div class="bg-c">次要亮点</div>
        <div class="bg-c">数据指标</div>
      </div>
    `,
    previewCode: `<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <div className="md:col-span-2 md:row-span-2 rounded-2xl border border-white/10 p-6">核心大卡</div>
  <div className="rounded-2xl border border-white/10 p-6">亮点小卡 A</div>
  <div className="rounded-2xl border border-white/10 p-6">亮点小卡 B</div>
</div>`,
    featured: true,
  },
  {
    id: 'number-ticker',
    name: '数字滚动递增',
    enName: 'Number Ticker',
    category: 'typography',
    tagline: '核心指标进入视口时配合缓动曲线快速滚动递增到目标值，并锁定等宽防抖动。',
    constraints: ['tabular-nums', 'ease-out 减速收尾', '仅触发一次'],
    prompt:
      '数据指标区加入数字滚动递增（Number Ticker）：进入视口时从 0 以 ease-out 减速曲线在 1.2s 内滚动至目标数值，必须配合 font-variant-numeric: tabular-nums 防止数字跳动错位。',
    beforeLabel: '静态死数字',
    afterLabel: '缓动滚动递增',
    css: `
      .nt-val { font-size: 26px; font-weight: 700; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
      .nt-sub { font-size: 10px; color: var(--muted); text-align: center; margin-top: 2px; }
    `,
    beforeHtml: `<div><div class="nt-val">4,920+</div><div class="nt-sub">静态展示</div></div>`,
    afterHtml: `<div><div class="nt-val" id="ntNum" style="color:#818cf8">0</div><div class="nt-sub">缓动递增 · 可点重播</div></div>`,
    js: `
      const el = document.getElementById('ntNum');
      if (el) {
        const target = 4920;
        const start = performance.now();
        const dur = 1100;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target).toLocaleString() + '+';
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    `,
    previewCode: `// 结合 requestAnimationFrame + easeOutCubic + tabular-nums
<span className="text-4xl font-bold tabular-nums tracking-tight">
  {displayValue.toLocaleString()}+
</span>`,
  },
  {
    id: 'blur-scramble-text',
    name: '文字逐字模糊解码',
    enName: 'Blur-In / Scramble Text',
    category: 'typography',
    tagline: '主标题或极客标签在悬停/入场时以字符解码或逐词模糊浮现，科技质感拉满。',
    constraints: ['不拖慢阅读', '悬停可再触发', '等宽字体更佳'],
    prompt:
      '为品牌标语或 AI 标签加入文字解码/模糊入场效果（Hyper Scramble / Blur-In Text）：入场或悬停时字符在 450ms 内由随机科技符号快速收敛解码为真实文本，保持字符等宽不引起折行抖动。',
    beforeLabel: '纯静态文字',
    afterLabel: '悬停字符解码',
    css: `
      .sc-txt { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); cursor: pointer; }
    `,
    beforeHtml: `<div class="sc-txt">VIBE CODING</div>`,
    afterHtml: `<div class="sc-txt" id="scTxt" style="border-color:rgba(99,102,241,.45);color:#a5b4fc">VIBE CODING</div>`,
    js: `
      const el = document.getElementById('scTxt');
      const target = 'VIBE CODING';
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
      const run = () => {
        let iter = 0;
        clearInterval(el._t);
        el._t = setInterval(() => {
          el.textContent = target.split('').map((c, i) => c === ' ' ? ' ' : (i < iter ? target[i] : chars[Math.floor(Math.random() * chars.length)])).join('');
          iter += 0.5;
          if (iter >= target.length) clearInterval(el._t);
        }, 28);
      };
      if (el) { run(); el.addEventListener('mouseenter', run); }
    `,
    previewCode: `// 字符逐位解码核心逻辑
const scramble = (target: string, progress: number) =>
  target.split("").map((ch, i) =>
    i < progress ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join("");`,
  },
  {
    id: 'metallic-gradient-text',
    name: '金属质感渐变标题',
    enName: 'Metallic Gradient Text',
    category: 'typography',
    tagline: '暗色背景的大标题用由纯白向浅银灰过渡的垂直渐变，呈现 Apple/Vercel 式的金属光泽。',
    constraints: ['bg-clip-text', '低饱和银白渐变', '避免廉价彩虹字'],
    prompt:
      '暗色模式主标题采用金属质感渐变文字（Metallic Gradient Text）：使用 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent，搭配微收紧字距 tracking-tight，克制优雅不花哨。',
    beforeLabel: '死白平铺标题',
    afterLabel: '银白金属光泽',
    css: `
      .mg-h { font-size: 20px; font-weight: 800; letter-spacing: -.03em; }
      .mg-grad { background: linear-gradient(180deg, #ffffff 15%, #cbd5e1 65%, #64748b 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
      html:not(.dark) .mg-grad { background: linear-gradient(180deg, #09090b 15%, #3f3f46 70%, #71717a 100%); -webkit-background-clip: text; color: transparent; }
    `,
    beforeHtml: `<div class="mg-h">Build Faster.</div>`,
    afterHtml: `<div class="mg-h mg-grad">Build Faster.</div>`,
    previewCode: `<h1 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-bold tracking-tight">
  Vibe Prompt 工坊
</h1>`,
  },
  {
    id: 'hero-text-highlight',
    name: '荧光笔扫过高亮',
    enName: 'Hero Text Highlight',
    category: 'typography',
    tagline: '关键卖点词组背后平滑展开一道柔和圆角色带，一秒抓住读者的核心记忆点。',
    constraints: ['background-size 展开', '柔和低饱和底色', '不遮挡文字'],
    prompt:
      'Hero 副标题或宣言中的核心关键词采用荧光笔扫过高亮（Hero Text Highlight）：通过 background-size 从 0% 100% 平滑过渡至 100% 100%，在关键词背后刷出一道圆角靛蓝渐变色带。',
    beforeLabel: '普通加粗',
    afterLabel: '色带扫过高亮',
    css: `
      @keyframes hlSweep { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }
      .hl-p { font-size: 13px; font-weight: 600; text-align: center; line-height: 1.7; }
      .hl-mark { padding: 1px 6px; border-radius: 6px; background-image: linear-gradient(90deg, rgba(99,102,241,.42), rgba(56,189,248,.38)); background-repeat: no-repeat; background-size: 0% 100%; animation: hlSweep .85s cubic-bezier(0.16,1,0.3,1) .2s forwards; }
    `,
    beforeHtml: `<div class="hl-p">让 AI 真正懂 <strong>高级质感</strong></div>`,
    afterHtml: `<div class="hl-p">让 AI 真正懂 <span class="hl-mark">高级质感</span></div>`,
    previewCode: `<span className="rounded-md bg-gradient-to-r from-indigo-500/35 to-sky-400/30 px-2 py-0.5 bg-no-repeat animate-[highlight_0.8s_ease-out_forwards]">
  高级质感
</span>`,
  },
  {
    id: 'tabular-nums',
    name: '等宽防抖数字',
    enName: 'Tabular Numerals',
    category: 'typography',
    tagline: '实时计时器、价格与统计数据强制等宽对齐，彻底消除数字跳变时的左右晃动。',
    constraints: ['tabular-nums', '价格/倒计时必配', '表格纵列齐整'],
    prompt:
      '所有计时器、价格卡片、数据面板及统计徽标统一启用等宽数字（font-variant-numeric: tabular-nums / Tailwind tabular-nums），保证数字变化时宽度恒定不抖动。',
    beforeLabel: '比例数字左右抖',
    afterLabel: '等宽稳如磐石',
    css: `
      .tn-val { font-size: 20px; font-weight: 700; padding: 6px 12px; border-radius: 8px; background: var(--surface); border: 1px solid var(--border); }
      .tn-fix { font-variant-numeric: tabular-nums; border-color: rgba(99,102,241,.45); color: #818cf8; }
    `,
    beforeHtml: `<div class="tn-val" id="tnB" style="font-variant-numeric:proportional-nums">11:11.11</div>`,
    afterHtml: `<div class="tn-val tn-fix" id="tnA">11:11.11</div>`,
    js: `
      const a = document.getElementById('tnA');
      const b = document.getElementById('tnB');
      let n = 100;
      setInterval(() => {
        n += 7;
        const s = String(n).padStart(6, '1');
        const fmt = s.slice(0,2) + ':' + s.slice(2,4) + '.' + s.slice(4,6);
        if (a) a.textContent = fmt;
        if (b) b.textContent = fmt;
      }, 160);
    `,
    previewCode: `<span className="tabular-nums font-semibold">
  ¥1,299.00
</span>`,
  },
  {
    id: 'text-balance',
    name: '标题平衡换行',
    enName: 'Balanced Text Wrap',
    category: 'typography',
    tagline: '一行 CSS text-wrap: balance 自动均衡多行标题字数，消灭尴尬的“孤字落单”。',
    constraints: ['text-balance', '用于 1-4 行标题', '零 JS 零开销'],
    prompt:
      '全站大标题与居中副标题统一加上 text-wrap: balance（Tailwind: text-balance），由浏览器自动均衡每行长度，避免最后一行孤零零掉出 1~2 个字。',
    beforeLabel: '尾行孤字落单',
    afterLabel: '行宽视觉均衡',
    css: `
      .tb-box { width: 142px; padding: 10px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); text-align: center; font-size: 12px; font-weight: 600; line-height: 1.5; }
    `,
    beforeHtml: `<div class="tb-box">给 Vibe Coding 用的高级网页词<br/>库</div>`,
    afterHtml: `<div class="tb-box" style="text-wrap:balance;border-color:rgba(99,102,241,.45)">给 Vibe Coding 用的高级网页词库</div>`,
    previewCode: `<h1 className="text-balance text-center text-4xl font-bold tracking-tight">
  给 Vibe Coding 用的高级网页提示词弹药库
</h1>`,
  },
  {
    id: 'sticky-split-layout',
    name: '粘性分栏布局',
    enName: 'Sticky Split Layout',
    category: 'typography',
    tagline: '左侧大纲或标题粘性固定，右侧长内容自由滚动，兼顾阅读锚点与极高信息密度。',
    constraints: ['position: sticky', 'align-items: start', '移动端自动堆叠'],
    prompt:
      '长文档与功能对比区采用粘性分栏布局（Sticky Split Layout）：左侧标题与说明使用 lg:sticky lg:top-24 self-start 保持视野常驻，右侧卡片流自由滚动，移动端自动恢复上下堆叠。',
    beforeLabel: '左侧随滚消失',
    afterLabel: '左侧常驻锚定',
    css: `
      .ss-win { width: 100%; height: 138px; overflow-y: auto; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); padding: 10px; }
      .ss-grid { display: grid; grid-template-columns: 44% 1fr; gap: 8px; align-items: start; }
      .ss-left { font-size: 11px; font-weight: 700; padding: 6px; border-radius: 7px; background: var(--surface2); }
      .ss-sticky { position: sticky; top: 0; border: 1px solid rgba(99,102,241,.45); }
      .ss-r { display: flex; flex-direction: column; gap: 6px; }
      .ss-card { height: 48px; border-radius: 7px; background: var(--surface2); border: 1px solid var(--border); padding: 6px; font-size: 10px; color: var(--muted); }
    `,
    beforeHtml: `<div class="ss-win"><div class="ss-grid"><div class="ss-left">标题滚走了</div><div class="ss-r"><div class="ss-card">条目 01</div><div class="ss-card">条目 02</div><div class="ss-card">条目 03</div></div></div></div>`,
    afterHtml: `<div class="ss-win"><div class="ss-grid"><div class="ss-left ss-sticky">粘性常驻 📌</div><div class="ss-r"><div class="ss-card">滚动右侧 01</div><div class="ss-card">滚动右侧 02</div><div class="ss-card">滚动右侧 03</div></div></div></div>`,
    previewCode: `<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
  <aside className="lg:col-span-4 lg:sticky lg:top-24">左侧常驻说明</aside>
  <div className="lg:col-span-8 space-y-6">右侧长内容流</div>
</div>`,
  },
]
