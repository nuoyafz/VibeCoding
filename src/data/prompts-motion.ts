import type { PromptItem } from '../types/prompt'

export const MOTION_PROMPTS: PromptItem[] = [
  {
    id: 'parallax-scroll',
    name: '视差滚动',
    enName: 'Parallax Scroll',
    category: 'motion',
    tagline: '前景、中景、背景按不同速率随滚动位移，营造克制的空间景深层次。',
    constraints: ['仅动画 transform', '位移幅度克制', '移动端降级'],
    prompt:
      '为 Hero 区块与装饰图层添加克制的视差滚动（Parallax Scroll）效果：前景文字保持正常滚动速率，背景光晕与辅助视觉层以 0.35x 较慢速率位移，仅使用 CSS transform / GPU 合成，避免布局重排，移动端自动减弱幅度。',
    beforeLabel: '平面同步',
    afterLabel: '分层景深',
    css: `
      .px-box { width: 100%; height: 146px; border-radius: 10px; border: 1px solid var(--border); overflow-y: auto; position: relative; background: var(--surface); }
      .px-track { height: 260px; position: relative; padding: 14px; }
      .px-bg { position: absolute; right: 10px; top: 18px; width: 64px; height: 64px; border-radius: 50%; background: radial-gradient(circle, rgba(99,102,241,.55), transparent 70%); pointer-events: none; transition: transform .08s linear; }
      .px-fg { position: relative; z-index: 2; padding: 10px; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; margin-top: 24px; }
      .px-hint { font-size: 10px; color: var(--muted); text-align: center; margin-top: 4px; }
    `,
    beforeHtml: `
      <div style="width:100%">
        <div class="px-box">
          <div class="px-track">
            <div class="px-bg"></div>
            <div class="px-fg">滚动看看 · 背景与前景完全同步</div>
            <div class="px-fg" style="margin-top:46px">缺乏前后景纵深感</div>
          </div>
        </div>
        <div class="px-hint">上下滚动框内内容</div>
      </div>
    `,
    afterHtml: `
      <div style="width:100%">
        <div class="px-box" id="pxBox">
          <div class="px-track">
            <div class="px-bg" id="pxBg" style="background:radial-gradient(circle, rgba(99,102,241,.85), rgba(56,189,248,.25) 60%, transparent 75%);width:82px;height:82px;"></div>
            <div class="px-fg" style="backdrop-filter:blur(6px)">滚动看看 · 背景以 0.35x 速率慢移</div>
            <div class="px-fg" style="margin-top:46px">产生自然的空间层次感</div>
          </div>
        </div>
        <div class="px-hint">上下滚动体验视差景深</div>
      </div>
    `,
    js: `
      const box = document.getElementById('pxBox');
      const bg = document.getElementById('pxBg');
      if (box && bg) {
        box.addEventListener('scroll', () => {
          bg.style.transform = 'translate3d(0,' + (box.scrollTop * 0.65) + 'px,0)';
        });
      }
    `,
    previewCode: `// Framer Motion 视差滚动核心写法
const { scrollYProgress } = useScroll({ target: ref });
const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);

<section ref={ref} className="relative overflow-hidden">
  <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0" />
  <div className="relative z-10">前景内容</div>
</section>`,
    featured: true,
  },
  {
    id: 'sticky-header',
    name: '吸顶导航',
    enName: 'Sticky Header',
    category: 'motion',
    tagline: '导航栏随滚动固定在顶部，并平滑过渡为半透明玻璃模糊态与细描边。',
    constraints: ['backdrop-blur', '细透明底边', '滚动状态平滑'],
    prompt:
      '顶部导航栏采用吸顶导航（Sticky Header）：初始状态通透无边框，向下滚动超过 24px 后平滑过渡为半透明背景 + backdrop-blur-md 模糊虚化 + 1px 极细透明底描边，过渡时长 220ms ease-out。',
    beforeLabel: '滚动消失',
    afterLabel: '吸顶虚化',
    css: `
      .sh-win { width: 100%; height: 146px; border-radius: 10px; border: 1px solid var(--border); overflow-y: auto; background: var(--surface); position: relative; }
      .sh-nav { height: 32px; padding: 0 10px; display: flex; align-items: center; justify-content: space-between; font-size: 11px; font-weight: 600; transition: all .22s ease; }
      .sh-nav.sticky { position: sticky; top: 0; z-index: 5; background: transparent; border-bottom: 1px solid transparent; }
      .sh-nav.sticky.scrolled { background: rgba(17,17,20,.72); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-bottom-color: var(--border); }
      html:not(.dark) .sh-nav.sticky.scrolled { background: rgba(255,255,255,.78); }
      .sh-body { padding: 10px; display: flex; flex-direction: column; gap: 8px; }
      .sh-card { height: 40px; border-radius: 7px; background: var(--surface2); border: 1px solid var(--border); padding: 8px 10px; font-size: 11px; color: var(--muted); }
    `,
    beforeHtml: `
      <div class="sh-win">
        <div class="sh-nav" style="border-bottom:1px solid var(--border)"><span>Logo</span><span style="color:var(--muted)">Menu</span></div>
        <div class="sh-body">
          <div class="sh-card">向下滚动，顶部导航被滚走</div>
          <div class="sh-card">内容区块 02</div>
          <div class="sh-card">内容区块 03</div>
        </div>
      </div>
    `,
    afterHtml: `
      <div class="sh-win" id="shWin">
        <div class="sh-nav sticky" id="shNav"><span>Vibe</span><span style="color:var(--accent)">吸顶毛玻璃</span></div>
        <div class="sh-body">
          <div class="sh-card">向下滚动，导航自动虚化吸顶</div>
          <div class="sh-card">内容区块 02 · 穿透微模糊</div>
          <div class="sh-card">内容区块 03 · 随时可点导航</div>
        </div>
      </div>
    `,
    js: `
      const w = document.getElementById('shWin');
      const n = document.getElementById('shNav');
      if (w && n) {
        w.addEventListener('scroll', () => {
          n.classList.toggle('scrolled', w.scrollTop > 10);
        });
      }
    `,
    previewCode: `<header
  className={cn(
    "sticky top-0 z-50 transition-all duration-200",
    scrolled
      ? "bg-zinc-950/75 backdrop-blur-md border-b border-white/[0.08]"
      : "bg-transparent border-b border-transparent"
  )}
>
  ...
</header>`,
    featured: true,
  },
  {
    id: 'scroll-reveal',
    name: '滚动渐显',
    enName: 'Scroll Reveal',
    category: 'motion',
    tagline: '元素进入视口时配合轻微上浮与模糊消散柔和显现，只触发一次不重复闪烁。',
    constraints: ['once: true', '位移 ≤ 16px', 'spring 缓动'],
    prompt:
      '页面各内容区块使用滚动渐显（Scroll Reveal）入场：元素进入视口 15% 时，从 opacity: 0、translateY(14px)、blur(4px) 平滑过渡到清晰到位，使用柔和 ease-out / spring 曲线，设置 once: true 仅触发一次，避免反复闪烁。',
    beforeLabel: '生硬闪现',
    afterLabel: '柔和渐显',
    css: `
      @keyframes srPop { 0% { opacity: 0; transform: translateY(14px); filter: blur(4px); } 100% { opacity: 1; transform: translateY(0); filter: blur(0); } }
      .sr-list { width: 100%; display: flex; flex-direction: column; gap: 8px; }
      .sr-item { padding: 10px 12px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; }
      .sr-anim { opacity: 0; animation: srPop .65s cubic-bezier(0.16,1,0.3,1) forwards; }
      .sr-d2 { animation-delay: .12s; }
      .sr-d3 { animation-delay: .24s; }
    `,
    beforeHtml: `
      <div class="sr-list">
        <div class="sr-item">区块 01 · 直接硬切出现</div>
        <div class="sr-item">区块 02 · 无节奏感</div>
        <div class="sr-item">区块 03 · 静态呆板</div>
      </div>
    `,
    afterHtml: `
      <div class="sr-list">
        <div class="sr-item sr-anim">区块 01 · 上浮 + 微模糊渐显</div>
        <div class="sr-item sr-anim sr-d2">区块 02 · 错峰 120ms 柔和入场</div>
        <div class="sr-item sr-anim sr-d3">区块 03 · 点击右上角重播按钮再看</div>
      </div>
    `,
    previewCode: `<motion.div
  initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
>
  内容区块
</motion.div>`,
    featured: true,
  },
  {
    id: 'hover-menu',
    name: '悬停菜单',
    enName: 'Hover Menu',
    category: 'motion',
    tagline: '鼠标悬停触发从触发点自然展开的下拉面板，具备宽容热区与快速响应。',
    constraints: ['transform-origin 锚定', '轻微缩放 0.96→1', '无闪断热区'],
    prompt:
      '导航下拉采用悬停菜单（Hover Menu）：设置 transform-origin: top center，展开时由 opacity: 0、scale(0.96)、translateY(-4px) 平滑过渡至到位，时长 180ms；菜单与触发按钮间保留无缝透明桥接区，防止鼠标移动时菜单闪断。',
    beforeLabel: '生硬显示',
    afterLabel: '锚点柔展',
    css: `
      .hm-wrap { position: relative; display: inline-block; padding-bottom: 8px; }
      .hm-btn { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 11px; font-weight: 500; }
      .hm-pop-b { display: none; position: absolute; top: 34px; left: 50%; transform: translateX(-50%); width: 120px; padding: 6px; border-radius: 8px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; }
      .hm-wrap:hover .hm-pop-b { display: block; }
      .hm-pop-a { position: absolute; top: 34px; left: 50%; width: 132px; padding: 6px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; box-shadow: 0 12px 28px rgba(0,0,0,.28); opacity: 0; pointer-events: none; transform-origin: top center; transform: translateX(-50%) translateY(-4px) scale(0.95); transition: opacity .18s ease, transform .22s cubic-bezier(0.16,1,0.3,1); }
      .hm-wrap:hover .hm-pop-a { opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0) scale(1); }
      .hm-row { padding: 5px 7px; border-radius: 6px; }
      .hm-row:hover { background: var(--surface2); }
    `,
    beforeHtml: `
      <div class="hm-wrap" style="margin-top:-52px">
        <button class="hm-btn">悬停打开菜单 ▾</button>
        <div class="hm-pop-b">
          <div class="hm-row">动效词库</div>
          <div class="hm-row">视觉细节</div>
        </div>
      </div>
    `,
    afterHtml: `
      <div class="hm-wrap" style="margin-top:-52px">
        <button class="hm-btn" style="border-color:rgba(99,102,241,.45)">悬停体验柔展 ▾</button>
        <div class="hm-pop-a">
          <div class="hm-row">动效词库 · 12</div>
          <div class="hm-row">视觉细节 · 13</div>
        </div>
      </div>
    `,
    previewCode: `.menu-panel {
  transform-origin: top center;
  opacity: 0;
  transform: translateY(-4px) scale(0.96);
  transition: opacity 180ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
.menu-trigger:hover .menu-panel {
  opacity: 1;
  transform: translateY(0) scale(1);
}`,
  },
  {
    id: 'page-entrance',
    name: '开场入场动画',
    enName: 'Page Entrance Animation',
    category: 'motion',
    tagline: '首屏按「徽章 → 主标题 → 副标题 → 操作区」的视觉权重依次错峰浮现。',
    constraints: ['总时长 ≤ 0.8s', 'stagger 70ms', '不阻塞首屏交互'],
    prompt:
      '为首屏 Hero 区域添加克制的开场入场动画（Page Entrance Animation）：徽章、大标题、副标题与按钮组按 70ms 间隔依次上浮 12px 并伴随轻微模糊消散进入，总时长控制在 0.7s 内，不阻塞用户点击。',
    beforeLabel: '瞬间铺开',
    afterLabel: '节奏错峰',
    css: `
      @keyframes peIn { 0% { opacity: 0; transform: translateY(10px); filter: blur(3px); } 100% { opacity: 1; transform: translateY(0); filter: blur(0); } }
      .pe-wrap { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .pe-badge { font-size: 9px; padding: 2px 8px; border-radius: 99px; background: rgba(99,102,241,.16); color: #818cf8; }
      .pe-h { font-size: 15px; font-weight: 700; }
      .pe-p { font-size: 10px; color: var(--muted); }
      .pe-btn { margin-top: 2px; font-size: 10px; padding: 4px 12px; border-radius: 7px; background: var(--accent); color: #fff; border: 0; }
      .pe-a { opacity: 0; animation: peIn .55s cubic-bezier(0.16,1,0.3,1) forwards; }
    `,
    beforeHtml: `
      <div class="pe-wrap">
        <span class="pe-badge">v2.0</span>
        <div class="pe-h">Vibe Prompt</div>
        <div class="pe-p">所有元素同时硬切出现</div>
        <button class="pe-btn">立即开始</button>
      </div>
    `,
    afterHtml: `
      <div class="pe-wrap">
        <span class="pe-badge pe-a" style="animation-delay:.02s">v2.0 · 错峰节奏</span>
        <div class="pe-h pe-a" style="animation-delay:.10s">Vibe Prompt</div>
        <div class="pe-p pe-a" style="animation-delay:.18s">按视觉权重依次柔和显现</div>
        <button class="pe-btn pe-a" style="animation-delay:.26s">立即开始</button>
      </div>
    `,
    previewCode: `const item = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" }
};

<motion.div
  initial="hidden"
  animate="show"
  transition={{ staggerChildren: 0.07 }}
>
  <motion.span variants={item}>Badge</motion.span>
  <motion.h1 variants={item}>主标题</motion.h1>
  <motion.p variants={item}>副标题</motion.p>
</motion.div>`,
  },
  {
    id: 'marquee',
    name: '跑马灯',
    enName: 'Infinite Marquee',
    category: 'motion',
    tagline: '无缝循环横向滚动的 Logo/标签墙，配合边缘渐隐与悬停暂停体验极佳。',
    constraints: ['无缝双份轨道', '悬停暂停', '左右边缘渐隐'],
    prompt:
      '使用无缝跑马灯（Infinite Marquee）展示工具徽标或关键词墙：复制双份轨道用 CSS translateX(-50%) 匀速线性循环，两侧叠加 mask-image 边缘渐隐（Edge Fade），鼠标悬停时平滑暂停滚动。',
    beforeLabel: '硬切折行',
    afterLabel: '无缝渐隐',
    css: `
      @keyframes mqRun { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .mq-wrap { width: 100%; overflow: hidden; }
      .mq-fade { -webkit-mask-image: linear-gradient(to right, transparent, black 16%, black 84%, transparent); mask-image: linear-gradient(to right, transparent, black 16%, black 84%, transparent); }
      .mq-track { display: flex; gap: 8px; width: max-content; animation: mqRun 9s linear infinite; }
      .mq-wrap:hover .mq-track { animation-play-state: paused; }
      .mq-pill { padding: 5px 10px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; white-space: nowrap; }
    `,
    beforeHtml: `
      <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">
        <span class="mq-pill">Cursor</span>
        <span class="mq-pill">V0</span>
        <span class="mq-pill">Bolt</span>
        <span class="mq-pill">Lovable</span>
      </div>
    `,
    afterHtml: `
      <div class="mq-wrap mq-fade">
        <div class="mq-track">
          <span class="mq-pill">Cursor</span><span class="mq-pill">V0.dev</span><span class="mq-pill">Bolt.new</span><span class="mq-pill">Lovable</span><span class="mq-pill">Tailwind</span>
          <span class="mq-pill">Cursor</span><span class="mq-pill">V0.dev</span><span class="mq-pill">Bolt.new</span><span class="mq-pill">Lovable</span><span class="mq-pill">Tailwind</span>
        </div>
      </div>
    `,
    previewCode: `@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.marquee-mask {
  mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 18s linear infinite;
}
.marquee-mask:hover .marquee-track {
  animation-play-state: paused;
}`,
  },
  {
    id: 'horizontal-scroll',
    name: '横向滚动',
    enName: 'Horizontal Scroll',
    category: 'motion',
    tagline: '卡片画廊支持平滑横向滚动与磁吸对齐（Scroll Snap），打破单调纵向堆叠。',
    constraints: ['scroll-snap-type', '隐藏原生丑滚动条', '边缘渐隐'],
    prompt:
      '作品展示区采用横向滚动（Horizontal Scroll）画廊：容器启用 overflow-x-auto 与 scroll-snap-type: x mandatory，子卡片设置 scroll-snap-align: center，隐藏原生滚动条并在左右边缘增加柔和渐隐遮罩。',
    beforeLabel: '无对齐卡顿',
    afterLabel: '磁吸平滑滚',
    css: `
      .hs-row { width: 100%; display: flex; gap: 8px; overflow-x: auto; padding: 6px 4px; }
      .hs-snap { scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent); }
      .hs-snap::-webkit-scrollbar { display: none; }
      .hs-card { flex: 0 0 86px; height: 74px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: flex-end; padding: 8px; font-size: 10px; }
      .hs-snap .hs-card { scroll-snap-align: center; background: linear-gradient(155deg, rgba(99,102,241,.22), var(--surface)); }
    `,
    beforeHtml: `
      <div class="hs-row">
        <div class="hs-card">Card 01</div>
        <div class="hs-card">Card 02</div>
        <div class="hs-card">Card 03</div>
        <div class="hs-card">Card 04</div>
      </div>
    `,
    afterHtml: `
      <div class="hs-row hs-snap">
        <div class="hs-card">01 · Snap</div>
        <div class="hs-card">02 · 磁吸对齐</div>
        <div class="hs-card">03 · 边缘渐隐</div>
        <div class="hs-card">04 · 横向画廊</div>
      </div>
    `,
    previewCode: `<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
  {items.map((item) => (
    <div key={item.id} className="snap-center shrink-0 w-72 rounded-2xl">
      ...
    </div>
  ))}
</div>`,
  },
  {
    id: 'mask-reveal',
    name: '遮罩展开',
    enName: 'Mask Reveal',
    category: 'motion',
    tagline: '利用 clip-path 裁切路径丝滑揭开图片或标题，比普通淡入更具电影级张力。',
    constraints: ['clip-path: inset()', 'GPU 合成', '可配微缩放'],
    prompt:
      '主视觉大图或重要标题使用遮罩展开（Mask Reveal）动画：通过 CSS clip-path 从 inset(0 0 100% 0 round 12px) 平滑展开至 inset(0 0 0% 0 round 12px)，配合图片从 scale(1.08) 缓缩至 scale(1)，过渡曲线 cubic-bezier(0.16, 1, 0.3, 1)。',
    beforeLabel: '普通淡入',
    afterLabel: 'Clip-Path 揭幕',
    css: `
      @keyframes mrFade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes mrClip { from { clip-path: inset(100% 0 0 0 round 10px); transform: scale(1.08); } to { clip-path: inset(0 0 0 0 round 10px); transform: scale(1); } }
      .mr-card { width: 136px; height: 84px; border-radius: 10px; background: linear-gradient(135deg, #4f46e5, #06b6d4); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 600; font-size: 12px; }
      .mr-b { animation: mrFade .9s ease forwards; }
      .mr-a { animation: mrClip .95s cubic-bezier(0.16,1,0.3,1) forwards; }
    `,
    beforeHtml: `<div class="mr-card mr-b">普通 Opacity 淡入</div>`,
    afterHtml: `<div class="mr-card mr-a">遮罩丝滑揭幕 ✨</div>`,
    previewCode: `@keyframes maskReveal {
  from {
    clip-path: inset(100% 0 0 0 round 14px);
    transform: scale(1.06);
  }
  to {
    clip-path: inset(0 0 0 0 round 14px);
    transform: scale(1);
  }
}
.reveal-media {
  animation: maskReveal 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}`,
  },
  {
    id: 'scroll-narrative',
    name: '滚动叙事',
    enName: 'Scroll Narrative',
    category: 'motion',
    tagline: '文字随滚动进度逐段点亮，引导用户像读故事一样沉浸式浏览核心卖点。',
    constraints: ['进度驱动 opacity', '高亮聚焦当前句', '节奏清晰'],
    prompt:
      '核心理念介绍区采用滚动叙事（Scroll Narrative）：将大号宣言文案拆分为词或句子，默认低透明度（0.22），随着页面滚动进度依次高亮至 100% 透明度，像提词器一样引导阅读焦点。',
    beforeLabel: '全段死白',
    afterLabel: '逐句点亮',
    css: `
      .sn-box { width: 100%; height: 138px; overflow-y: auto; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); padding: 14px; }
      .sn-line { font-size: 13px; font-weight: 600; margin-bottom: 14px; transition: opacity .25s ease, color .25s ease; }
      .sn-dim { opacity: 0.22; }
      .sn-on { opacity: 1; color: var(--fg); }
    `,
    beforeHtml: `
      <div class="sn-box">
        <div class="sn-line">设计不止是排版。</div>
        <div class="sn-line">细节决定产品质感。</div>
        <div class="sn-line">动效赋予界面生命。</div>
        <div class="sn-line">让每次滚动都有故事。</div>
      </div>
    `,
    afterHtml: `
      <div class="sn-box" id="snBox">
        <div class="sn-line sn-on" data-sn="0">设计不止是排版。</div>
        <div class="sn-line sn-dim" data-sn="1">细节决定产品质感。</div>
        <div class="sn-line sn-dim" data-sn="2">动效赋予界面生命。</div>
        <div class="sn-line sn-dim" data-sn="3">滚动继续点亮这一句。</div>
      </div>
    `,
    js: `
      const box = document.getElementById('snBox');
      if (box) {
        const lines = box.querySelectorAll('[data-sn]');
        box.addEventListener('scroll', () => {
          const p = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight);
          const active = Math.min(lines.length - 1, Math.floor(p * lines.length));
          lines.forEach((el, i) => {
            el.classList.toggle('sn-on', i <= active);
            el.classList.toggle('sn-dim', i > active);
          });
        });
      }
    `,
    previewCode: `// 结合 Framer Motion useScroll 控制每句透明度
const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
<motion.span style={{ opacity }} className="transition-colors">
  {sentence}
</motion.span>`,
  },
  {
    id: 'tracing-beam',
    name: '滚动追踪光束',
    enName: 'Tracing Beam',
    category: 'motion',
    tagline: '时间线或文档左侧有一道发光渐变细线，随滚动实时向下追踪当前阅读位置。',
    constraints: ['SVG / 渐变高度联动', '1.5px 细线', '低干扰微光'],
    prompt:
      '为时间轴或流程说明区块添加滚动追踪光束（Tracing Beam）：左侧放置一条 2px 浅色轨道，内部叠加蓝紫渐变发光进度线，随滚动进度平滑向下延伸，并在端点配一枚柔和发光节点。',
    beforeLabel: '静态灰线',
    afterLabel: '发光追踪轨',
    css: `
      .tb-box { width: 100%; height: 138px; overflow-y: auto; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); padding: 12px 12px 12px 24px; position: relative; }
      .tb-rail { position: absolute; left: 11px; top: 14px; width: 2px; height: 170px; background: var(--border); border-radius: 99px; }
      .tb-beam { position: absolute; left: 11px; top: 14px; width: 2px; height: 34px; background: linear-gradient(to bottom, #38bdf8, #6366f1); border-radius: 99px; box-shadow: 0 0 10px rgba(99,102,241,.8); transition: height .12s ease-out; }
      .tb-step { font-size: 11px; margin-bottom: 24px; color: var(--muted); }
      .tb-step strong { color: var(--fg); display: block; margin-bottom: 2px; }
    `,
    beforeHtml: `
      <div class="tb-box">
        <div class="tb-rail"></div>
        <div class="tb-step"><strong>01. 构思</strong>写下产品需求</div>
        <div class="tb-step"><strong>02. 生成</strong>挑选词库提示词</div>
        <div class="tb-step"><strong>03. 上线</strong>静态轨道无进度感</div>
      </div>
    `,
    afterHtml: `
      <div class="tb-box" id="tbBox">
        <div class="tb-rail"></div>
        <div class="tb-beam" id="tbBeam"></div>
        <div class="tb-step"><strong>01. 构思</strong>向下滚动看左侧光束</div>
        <div class="tb-step"><strong>02. 生成</strong>光束实时追踪阅读进度</div>
        <div class="tb-step"><strong>03. 交付</strong>丝滑延伸到底部</div>
      </div>
    `,
    js: `
      const b = document.getElementById('tbBox');
      const beam = document.getElementById('tbBeam');
      if (b && beam) {
        b.addEventListener('scroll', () => {
          const p = b.scrollTop / Math.max(1, b.scrollHeight - b.clientHeight);
          beam.style.height = (34 + p * 136) + 'px';
        });
      }
    `,
    previewCode: `<div className="relative pl-6">
  <div className="absolute left-2 top-0 bottom-0 w-[2px] bg-white/10" />
  <motion.div
    style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
    className="absolute left-2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.7)]"
  />
  {steps}
</div>`,
  },
  {
    id: 'staggered-children',
    name: '错峰级联入场',
    enName: 'Staggered Children',
    category: 'motion',
    tagline: '网格或列表子项按 50~80ms 节奏波浪式依次显现，避免整屏同时生硬弹出。',
    constraints: ['delay 50-80ms', '上限总时长', '优雅波浪感'],
    prompt:
      '卡片网格或功能列表使用错峰级联入场（Staggered Children）：父容器编排子元素以 60ms 递增延迟依次淡入并轻移 10px 到位，营造如多米诺骨牌般轻快的秩序感。',
    beforeLabel: '齐刷刷硬出',
    afterLabel: '60ms 波浪级联',
    css: `
      @keyframes sgIn { from { opacity: 0; transform: translateY(10px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .sg-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; }
      .sg-cell { height: 44px; border-radius: 8px; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 500; }
      .sg-a { opacity: 0; animation: sgIn .45s cubic-bezier(0.16,1,0.3,1) forwards; }
    `,
    beforeHtml: `
      <div class="sg-grid">
        <div class="sg-cell">01</div><div class="sg-cell">02</div><div class="sg-cell">03</div>
        <div class="sg-cell">04</div><div class="sg-cell">05</div><div class="sg-cell">06</div>
      </div>
    `,
    afterHtml: `
      <div class="sg-grid">
        <div class="sg-cell sg-a" style="animation-delay:.00s">01</div>
        <div class="sg-cell sg-a" style="animation-delay:.06s">02</div>
        <div class="sg-cell sg-a" style="animation-delay:.12s">03</div>
        <div class="sg-cell sg-a" style="animation-delay:.18s">04</div>
        <div class="sg-cell sg-a" style="animation-delay:.24s">05</div>
        <div class="sg-cell sg-a" style="animation-delay:.30s">06</div>
      </div>
    `,
    previewCode: `<motion.ul
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
>
  {items.map((i) => (
    <motion.li key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} />
  ))}
</motion.ul>`,
  },
  {
    id: 'natural-scale-origin',
    name: '非零微缩放弹窗',
    enName: 'Natural Scale (0.95→1)',
    category: 'motion',
    tagline: 'Emil Kowalski 黄金法则：弹窗绝不从 scale(0) 凭空蹦出，而是从 0.95 轻盈显现。',
    constraints: ['拒绝 scale(0)', '0.95 → 1.0', '搭配 opacity'],
    prompt:
      '弹窗、浮层与菜单严格禁止从 scale(0) 缩放出现，改为非零微缩放（Natural Scale）：从 scale(0.95) + opacity: 0 配合 180ms ease-out 过渡到 scale(1) + opacity: 1，符合真实物理惯性，视觉更沉稳高级。',
    beforeLabel: 'scale(0) 廉价蹦出',
    afterLabel: 'scale(0.95) 沉稳浮现',
    css: `
      @keyframes popZero { 0%,15% { opacity:0; transform: scale(0); } 45%,85% { opacity:1; transform: scale(1); } 100% { opacity:0; transform: scale(0); } }
      @keyframes popNat { 0%,15% { opacity:0; transform: scale(0.94) translateY(4px); filter: blur(2px); } 45%,85% { opacity:1; transform: scale(1) translateY(0); filter: blur(0); } 100% { opacity:0; transform: scale(0.96); } }
      .ns-modal { width: 128px; padding: 12px; border-radius: 12px; background: var(--surface); border: 1px solid var(--border); box-shadow: 0 12px 28px rgba(0,0,0,.25); text-align: center; font-size: 11px; }
      .ns-zero { animation: popZero 2.6s ease infinite; }
      .ns-nat { animation: popNat 2.6s cubic-bezier(0.16,1,0.3,1) infinite; border-color: rgba(99,102,241,.4); }
    `,
    beforeHtml: `<div class="ns-modal ns-zero"><strong>弹窗</strong><div style="color:var(--muted);font-size:10px;margin-top:4px">scale(0) 很像玩具</div></div>`,
    afterHtml: `<div class="ns-modal ns-nat"><strong>弹窗</strong><div style="color:var(--muted);font-size:10px;margin-top:4px">scale(0.95) 细腻克制</div></div>`,
    previewCode: `// Emil Kowalski 推荐的浮层入场参数
<motion.div
  initial={{ opacity: 0, scale: 0.95, y: 4 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.96 }}
  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
/>`,
  },
]
