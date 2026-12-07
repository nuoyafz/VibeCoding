import type { PromptItem } from '../types/prompt'

export const VISUAL_PROMPTS: PromptItem[] = [
  {
    id: 'liquid-glass',
    name: 'Apple 液态玻璃',
    enName: 'Apple Liquid Glass (WebGL2)',
    category: 'visual',
    tagline: '基于高度图算法线，实时呈现边缘折射压弯、彩虹色散、菲涅尔高光与焦散投影。',
    constraints: ['中间平边缘曲', '拒绝死白蒙层', '需有背景纹理'],
    prompt:
      '核心悬浮胶囊/导航或主视觉容器采用 Apple 液态玻璃材质（Liquid Glass）：基于 WebGL2 高度图计算法线，保持中间平台微平（dome 0.04）、四分之一圆窄收边（rim 0.13），呈现边缘折射弯折背景文字、微弱 RGB 彩虹色散、接触阴影与焦散亮斑；无 WebGL 环境自动降级为高饱和 backdrop-blur + 内顶高光。',
    beforeLabel: '死白毛玻璃贴膜',
    afterLabel: '白底光学折射高光',
    css: `
      .lg-bg { width: 100%; height: 100%; position: relative; display: flex; align-items: center; justify-content: center; background: linear-gradient(140deg, #f5f7fa 0%, #e5eaf1 100%); overflow: hidden; }
      .lg-grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(15,23,42,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,.06) 1px, transparent 1px); background-size: 18px 18px; }
      .lg-chips { position: absolute; right: 12px; display: flex; flex-direction: column; gap: 5px; }
      .lg-chip { width: 14px; height: 14px; border-radius: 4px; }
      .lg-txt { position: absolute; font-family: Georgia, serif; font-weight: 800; font-size: 24px; letter-spacing: .04em; color: #11161f; user-select: none; }
      .lg-b { position: relative; z-index: 2; padding: 10px 20px; border-radius: 99px; background: rgba(255,255,255,.78); border: 1px solid rgba(0,0,0,.08); font-size: 11px; font-weight: 600; color: #334155; }
      .lg-a { position: relative; z-index: 2; padding: 10px 22px; border-radius: 99px; backdrop-filter: blur(2px) saturate(1.9) contrast(1.12); -webkit-backdrop-filter: blur(2px) saturate(1.9); background: linear-gradient(155deg, rgba(255,255,255,.55) 0%, rgba(255,255,255,.08) 45%, rgba(255,255,255,.28) 100%); border: 1.5px solid rgba(255,255,255,.92); box-shadow: inset 0 2px 1px rgba(255,255,255,.98), inset 0 -4px 10px rgba(99,102,241,.28), inset 3px 0 6px rgba(56,189,248,.32), inset -3px 0 6px rgba(244,63,94,.26), 0 12px 24px -8px rgba(15,23,42,.38), 0 2px 4px rgba(15,23,42,.18); font-size: 11px; font-weight: 700; color: #0f172a; transition: transform .25s cubic-bezier(0.16,1,0.3,1); }
      .lg-a:hover { transform: translateY(-2px) scale(1.03); }
    `,
    beforeHtml: `<div class="lg-bg"><div class="lg-grid"></div><span class="lg-txt">LIQUID</span><div class="lg-b">糊白塑料贴膜</div></div>`,
    afterHtml: `<div class="lg-bg"><div class="lg-grid"></div><div class="lg-chips"><span class="lg-chip" style="background:#ff4d5a"></span><span class="lg-chip" style="background:#2ed573"></span><span class="lg-chip" style="background:#1e90ff"></span></div><span class="lg-txt">LIQUID</span><div class="lg-a">光学折射 + 色散</div></div>`,
    previewCode: `// WebGL2 液态玻璃（配合 /yetai-boli 模块）
const glass = LiquidGlass.create(canvas, {
  waist: 0, rim: 0.13, dome: 0.045,
  dispersion: 1.35, caustics: 0.95
});

/* CSS 优雅降级 */
.liquid-glass {
  backdrop-filter: blur(14px) saturate(1.7);
  background: linear-gradient(150deg, rgba(255,255,255,.42), rgba(255,255,255,.08));
  border: 1px solid rgba(255,255,255,.55);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 12px 28px -12px rgba(0,0,0,.5);
}`,
    featured: true,
  },
  {
    id: 'nested-radius',
    name: '嵌套圆角',
    enName: 'Nested Border Radius',
    category: 'visual',
    tagline: '严格遵守「内圆角 = 外圆角 - 内边距」，消除嵌套卡片拐角处刺眼的视觉厚度差。',
    constraints: ['R_in = R_out - P', '光学同心弧', '卡片/按钮必用'],
    prompt:
      '所有嵌套容器严格遵循嵌套圆角公式（Nested Border Radius）：内层圆角 = 外层圆角 - 内边距（例如外卡片 rounded-2xl 16px、内边距 p-2 8px，则内层预览框/图片使用 rounded-lg 8px），确保拐角形成同心圆弧。',
    beforeLabel: '内外同圆角(违和)',
    afterLabel: '同心嵌套圆角',
    css: `
      .nr-out { width: 126px; padding: 10px; border-radius: 22px; background: var(--surface); border: 1px solid var(--border); }
      .nr-in { height: 64px; background: linear-gradient(135deg, rgba(99,102,241,.35), rgba(56,189,248,.22)); border: 1px solid rgba(99,102,241,.4); display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 600; }
    `,
    beforeHtml: `<div class="nr-out"><div class="nr-in" style="border-radius:22px">外22 / 内22 ❌</div></div>`,
    afterHtml: `<div class="nr-out"><div class="nr-in" style="border-radius:12px">外22 - 距10 = 内12 ✓</div></div>`,
    previewCode: `<!-- 外圆角 16px (rounded-2xl) - 内边距 8px (p-2) = 内圆角 8px (rounded-lg) -->
<div className="rounded-2xl p-2 border border-white/10 bg-zinc-900">
  <div className="rounded-lg bg-zinc-800 p-4">
    完美同心圆弧
  </div>
</div>`,
    featured: true,
  },
  {
    id: 'transparent-stroke',
    name: '透明描边',
    enName: 'Transparent Stroke',
    category: 'visual',
    tagline: '用极低不透明度的纯白/纯黑描边替代死板实色灰线，能自然融合任意底层渐变与色块。',
    constraints: ['border-white/[0.08]', '拒绝实色 #333', 'hover 提亮至 0.18'],
    prompt:
      '卡片、分割线与按钮描边全部使用透明描边（Transparent Stroke）：暗色模式用 border-white/[0.08]（悬停提亮至 border-white/[0.18]），浅色模式用 border-black/[0.08]，避免生硬的实色灰色边框。',
    beforeLabel: '死板实色灰线',
    afterLabel: '8% 透明微描边',
    css: `
      .ts-bg { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 30% 25%, rgba(99,102,241,.38), transparent 65%); }
      .ts-card { width: 132px; padding: 14px 12px; border-radius: 12px; background: rgba(24,24,27,.72); color: #f4f4f5; font-size: 11px; text-align: center; transition: border-color .2s; }
      .ts-b { border: 1.5px solid #52525b; }
      .ts-a { border: 1px solid rgba(255,255,255,.12); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
      .ts-a:hover { border-color: rgba(255,255,255,.26); }
    `,
    beforeHtml: `<div class="ts-bg"><div class="ts-card ts-b">solid #52525b<div style="font-size:9px;color:#a1a1aa;margin-top:3px">生硬割裂</div></div></div>`,
    afterHtml: `<div class="ts-bg"><div class="ts-card ts-a">white/12 + 顶高光<div style="font-size:9px;color:#a5b4fc;margin-top:3px">细腻融进背景</div></div></div>`,
    previewCode: `<div className="rounded-2xl border border-black/[0.08] hover:border-black/[0.16] dark:border-white/[0.08] dark:hover:border-white/[0.18] transition-colors">
  透明微描边
</div>`,
    featured: true,
  },
  {
    id: 'soft-gradient',
    name: '弥散渐变',
    enName: 'Soft / Mesh Gradient',
    category: 'visual',
    tagline: '低饱和多点径向柔光交融替代刺眼线性彩虹，为页面注入呼吸感与现代氛围。',
    constraints: ['低饱和高模糊', 'blur-3xl 弥散', '不抢主体文字'],
    prompt:
      'Hero 与重点卡片背景采用克制的弥散渐变（Soft Mesh Gradient）：叠加 2~3 个大半径低透明度 radial-gradient 光团（靛蓝/青蓝/紫罗兰，透明度 12%~22%），配合 filter: blur(60px) 柔和融化边界，不抢正文对比度。',
    beforeLabel: '刺眼线性渐变',
    afterLabel: '柔和弥散光晕',
    css: `
      .sg-box { width: 140px; height: 88px; border-radius: 12px; border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; position: relative; overflow: hidden; }
      .sg-b { background: linear-gradient(45deg, #ff0080, #7928ca, #00dfd8); color: #fff; }
      .sg-a { background: #0f1016; color: #f4f4f5; }
      .sg-a::before { content: ''; position: absolute; width: 110px; height: 110px; left: -20px; top: -30px; background: radial-gradient(circle, rgba(99,102,241,.55), transparent 70%); filter: blur(18px); }
      .sg-a::after { content: ''; position: absolute; width: 100px; height: 100px; right: -18px; bottom: -28px; background: radial-gradient(circle, rgba(56,189,248,.42), transparent 70%); filter: blur(18px); }
    `,
    beforeHtml: `<div class="sg-box sg-b">高饱和硬渐变</div>`,
    afterHtml: `<div class="sg-box sg-a"><span style="position:relative;z-index:2">克制弥散氛围</span></div>`,
    previewCode: `<div className="relative overflow-hidden bg-zinc-950">
  <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" />
</div>`,
  },
  {
    id: 'consistent-icon-stroke',
    name: '统一图标线宽',
    enName: 'Consistent Icon Stroke',
    category: 'visual',
    tagline: '全站锁定同一套线性图标与统一描边粗细（如 1.75px），立刻提升系统专业度。',
    constraints: ['同源图标库', '锁定 strokeWidth=1.75', '尺寸阶梯一致'],
    prompt:
      '全站图标严格保持统一图标线宽（Consistent Icon Stroke Weight）：统一使用 Lucide Icons，所有功能图标锁定 strokeWidth={1.75} 与圆角端点（stroke-linecap: round），禁止混用粗细不一的填充图标与细线图标。',
    beforeLabel: '粗细混搭杂乱',
    afterLabel: '1.75px 统一秩序',
    css: `
      .ic-row { display: flex; gap: 12px; align-items: center; padding: 12px 16px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); }
    `,
    beforeHtml: `
      <div class="ic-row">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M12 5v14M5 12h14"/></svg>
      </div>
    `,
    afterHtml: `
      <div class="ic-row" style="color:#a5b4fc">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      </div>
    `,
    previewCode: `// 全局统一 Lucide 图标描边宽度
<Search className="h-4 w-4" strokeWidth={1.75} />
<Star className="h-4 w-4" strokeWidth={1.75} />
<Plus className="h-4 w-4" strokeWidth={1.75} />`,
  },
  {
    id: 'edge-fade',
    name: '边缘渐隐',
    enName: 'Edge Fade Mask',
    category: 'visual',
    tagline: '利用 CSS mask-image 让滚动容器与溢出列表边缘自然羽化消失，告别生硬截断。',
    constraints: ['CSS mask-image', '适配任意背景色', '滚动区必配'],
    prompt:
      '为横向标签栏、跑马灯及长滚动列表添加边缘渐隐（Edge Fade）：使用 CSS mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent) 羽化两端边界，相比纯色渐变遮罩能完美适配透明/渐变背景。',
    beforeLabel: '边缘生硬切断',
    afterLabel: 'Mask 自然羽化',
    css: `
      .ef-box { width: 100%; overflow: hidden; display: flex; gap: 6px; padding: 8px 0; }
      .ef-mask { -webkit-mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent); mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent); }
      .ef-tag { flex: 0 0 auto; padding: 5px 10px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); font-size: 11px; }
    `,
    beforeHtml: `<div class="ef-box"><span class="ef-tag">React</span><span class="ef-tag">Tailwind</span><span class="ef-tag">Motion</span><span class="ef-tag">WebGL2</span></div>`,
    afterHtml: `<div class="ef-box ef-mask"><span class="ef-tag">React</span><span class="ef-tag">Tailwind</span><span class="ef-tag">Motion</span><span class="ef-tag">WebGL2</span></div>`,
    previewCode: `.edge-fade-x {
  -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}`,
  },
  {
    id: 'blur-transition',
    name: '模糊切换',
    enName: 'Blur Transition',
    category: 'visual',
    tagline: '文案、标签或卡片状态切换时叠加 4~8px 瞬时高斯模糊，消除视觉硬跳感。',
    constraints: ['blur(6px) → blur(0)', '搭配 opacity', '时长 220-350ms'],
    prompt:
      'Tab 内容切换、主题文案轮播与弹窗进出采用模糊切换（Blur Transition）：旧状态以 opacity: 0 + filter: blur(6px) 退场，新状态从 filter: blur(6px) + scale(0.98) 清晰聚焦呈现，过渡丝滑高级。',
    beforeLabel: '瞬间硬切',
    afterLabel: '失焦聚焦切换',
    css: `
      .bt-box { text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center; }
      .bt-txt { font-size: 13px; font-weight: 600; transition: opacity .26s ease, filter .26s ease, transform .26s ease; }
      .bt-blur { opacity: 0; filter: blur(7px); transform: scale(.96); }
      .bt-btn { font-size: 10px; padding: 4px 10px; border-radius: 7px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); }
    `,
    beforeHtml: `<div class="bt-box"><div class="bt-txt">设计决定第一眼</div><button class="bt-btn" onclick="var e=this.previousElementSibling;e.textContent=e.textContent.includes('第一眼')?'细节决定高级感':'设计决定第一眼'">点击切换文案</button></div>`,
    afterHtml: `<div class="bt-box"><div class="bt-txt" id="btA">设计决定第一眼</div><button class="bt-btn" id="btBtn" style="border-color:rgba(99,102,241,.45)">点击体验模糊切换</button></div>`,
    js: `
      const t = document.getElementById('btA');
      const b = document.getElementById('btBtn');
      let flip = false;
      if (t && b) {
        b.addEventListener('click', () => {
          t.classList.add('bt-blur');
          setTimeout(() => {
            flip = !flip;
            t.textContent = flip ? '细节决定高级感 ✨' : '设计决定第一眼';
            t.classList.remove('bt-blur');
          }, 210);
        });
      }
    `,
    previewCode: `<motion.div
  key={activeTab}
  initial={{ opacity: 0, filter: "blur(6px)", y: 4 }}
  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
  exit={{ opacity: 0, filter: "blur(6px)", y: -4 }}
  transition={{ duration: 0.24 }}
/>`,
  },
  {
    id: 'dark-mode-layering',
    name: '深色层次',
    enName: 'Dark Mode Layering',
    category: 'visual',
    tagline: '暗色模式拒绝纯黑一抹黑，通过 3~4 阶明度递进表面表达物理海拔高度。',
    constraints: ['L0 #09090B', 'L1 #111114', 'L2 #18181B + 顶光边'],
    prompt:
      '暗色模式构建清晰的深色层次（Dark Mode Layering）：画布底色使用 #09090B，一级卡片 #111114，二级嵌套模块 #18181B，悬浮交互层 #222226，越靠近用户的层级明度越高并配极淡顶部内高光。',
    beforeLabel: '纯黑糊成一片',
    afterLabel: '4 阶海拔明度',
    css: `
      .dm-l0 { width: 148px; padding: 8px; border-radius: 12px; font-size: 9px; color: #e4e4e7; }
      .dm-l1 { padding: 8px; border-radius: 8px; margin-top: 4px; }
      .dm-l2 { padding: 7px; border-radius: 6px; margin-top: 4px; }
    `,
    beforeHtml: `<div class="dm-l0" style="background:#000;border:1px solid #222">L0 #000<div class="dm-l1" style="background:#000;border:1px solid #222">L1 #000<div class="dm-l2" style="background:#000;border:1px solid #222">缺乏层次感</div></div></div>`,
    afterHtml: `<div class="dm-l0" style="background:#09090b;border:1px solid rgba(255,255,255,.07)">L0 #09090B<div class="dm-l1" style="background:#121216;border:1px solid rgba(255,255,255,.09)">L1 #121216<div class="dm-l2" style="background:#1c1c22;border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)">L2 清晰悬浮层</div></div></div>`,
    previewCode: `/* 暗色模式 4 阶表面令牌 */
:root.dark {
  --surface-0: #09090b; /* 画布 */
  --surface-1: #111114; /* 卡片 */
  --surface-2: #18181b; /* 嵌套区 */
  --surface-3: #222226; /* 浮层高亮 */
}`,
  },
  {
    id: 'multiply-blend',
    name: '正片叠底',
    enName: 'Multiply Blend Mode',
    category: 'visual',
    tagline: '利用 mix-blend-mode: multiply 一键去除产品图或材质白底，让画面与背景浑然一体。',
    constraints: ['mix-blend-multiply', '浅色背景神器', '暗色可用 screen'],
    prompt:
      '浅色卡片上的白底产品图、印章或装饰贴图应用正片叠底（mix-blend-mode: multiply），让纯白背景自动透明并自然融入浅色画布纹理；暗色模式对应使用 mix-blend-screen 去除纯黑底。',
    beforeLabel: '白底方块生硬',
    afterLabel: '正片叠底融入',
    css: `
      .mb-bg { width: 100%; height: 100%; border-radius: 8px; background: linear-gradient(135deg, #e0e7ff, #fce7f3); display: flex; align-items: center; justify-content: center; }
      .mb-sticker { width: 76px; height: 56px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #4338ca; font-size: 14px; border-radius: 6px; }
    `,
    beforeHtml: `<div class="mb-bg"><div class="mb-sticker">STUDIO</div></div>`,
    afterHtml: `<div class="mb-bg"><div class="mb-sticker" style="mix-blend-mode:multiply">STUDIO</div></div>`,
    previewCode: `<img
  src="/badge-on-white.png"
  alt="Badge"
  className="mix-blend-multiply dark:mix-blend-screen"
/>`,
  },
  {
    id: 'dynamic-viewport-height',
    name: '动态视口高度',
    enName: 'Dynamic Viewport Height (dvh)',
    category: 'visual',
    tagline: '用 100dvh 替代传统 100vh，彻底解决手机浏览器地址栏收放导致的底部裁切与跳动。',
    constraints: ['min-h-dvh', '兼容 iOS Safari', '回退 100vh'],
    prompt:
      '全屏 Hero 区块与移动端抽屉高度统一使用动态视口高度（100dvh / min-h-dvh）替代传统 100vh，并保留 100vh 作为旧浏览器回退，确保手机端地址栏伸缩时底部按钮不被遮挡。',
    beforeLabel: '100vh 底部被遮',
    afterLabel: '100dvh 完美适配',
    css: `
      .dv-phone { width: 92px; height: 128px; border-radius: 14px; border: 2px solid var(--border); background: var(--surface); position: relative; overflow: hidden; display: flex; flex-direction: column; }
      .dv-bar { height: 16px; background: var(--surface2); font-size: 8px; display: flex; align-items: center; justify-content: center; color: var(--muted); }
      .dv-body { flex: 1; padding: 8px; display: flex; flex-direction: column; justify-content: space-between; font-size: 9px; }
      .dv-cta { padding: 4px; border-radius: 5px; background: var(--accent); color: #fff; text-align: center; font-size: 9px; }
    `,
    beforeHtml: `<div class="dv-phone"><div class="dv-bar">safari.com</div><div class="dv-body"><span>100vh 溢出</span><div class="dv-cta" style="transform:translateY(14px);opacity:.5">被底部栏截断</div></div></div>`,
    afterHtml: `<div class="dv-phone" style="border-color:rgba(99,102,241,.5)"><div class="dv-bar">safari.com</div><div class="dv-body"><span>100dvh 动态贴合</span><div class="dv-cta">CTA 完整可见 ✓</div></div></div>`,
    previewCode: `.hero-fullscreen {
  min-height: 100vh;  /* 旧浏览器回退 */
  min-height: 100dvh; /* 动态适配移动端工具栏 */
}`,
  },
  {
    id: 'glassmorphism',
    name: '磨砂玻璃态',
    enName: 'Glassmorphism Surface',
    category: 'visual',
    tagline: '高饱和背景虚化 + 半透明层 + 1px 微亮内边框，让悬浮面板通透而有层次。',
    constraints: ['backdrop-blur + saturate', '低透明度背景', '1px 亮边'],
    prompt:
      '悬浮卡片与模态框采用精致磨砂玻璃态（Glassmorphism）：bg-white/10（浅色 bg-white/70）叠加 backdrop-blur-xl 与 backdrop-saturate-150，配合 1px border-white/15 及柔和阴影，确保背后内容隐约透出且前景文字清晰可读。',
    beforeLabel: '死板实色卡片',
    afterLabel: '通透磨砂玻璃',
    css: `
      .gl-bg { width: 100%; height: 100%; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .gl-orb1 { position: absolute; width: 64px; height: 64px; border-radius: 50%; background: #6366f1; left: 18px; top: 18px; }
      .gl-orb2 { position: absolute; width: 56px; height: 56px; border-radius: 50%; background: #06b6d4; right: 20px; bottom: 16px; }
      .gl-card { position: relative; z-index: 2; width: 122px; padding: 14px 10px; border-radius: 12px; text-align: center; font-size: 11px; font-weight: 600; }
      .gl-b { background: var(--surface); border: 1px solid var(--border); }
      .gl-a { background: rgba(255,255,255,.14); backdrop-filter: blur(14px) saturate(1.6); -webkit-backdrop-filter: blur(14px) saturate(1.6); border: 1px solid rgba(255,255,255,.28); color: #fff; box-shadow: 0 10px 24px rgba(0,0,0,.22); }
    `,
    beforeHtml: `<div class="gl-bg"><div class="gl-orb1"></div><div class="gl-orb2"></div><div class="gl-card gl-b">完全不透明</div></div>`,
    afterHtml: `<div class="gl-bg"><div class="gl-orb1"></div><div class="gl-orb2"></div><div class="gl-card gl-a">通透玻璃质感</div></div>`,
    previewCode: `<div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl backdrop-saturate-150 shadow-xl">
  Glassmorphism Panel
</div>`,
  },
  {
    id: 'border-beam',
    name: '流光动态边框',
    enName: 'Animated Border Beam',
    category: 'visual',
    tagline: '一道细柔光束沿卡片圆角轮廓缓慢环绕流动，低调标示主推套餐或 AI 生成态。',
    constraints: ['conic-gradient 旋转', '仅用于 1 个焦点卡片', '速度舒缓 4-6s'],
    prompt:
      '为主推卡片添加流光动态边框（Border Beam）：外层 1.5px padding 容器内放置旋转的 conic-gradient 光束（从透明到靛蓝青色再到透明），内层覆盖实色卡片，旋转周期 5s linear，克制吸睛。',
    beforeLabel: '静态普通边框',
    afterLabel: '流光环绕边框',
    css: `
      @keyframes bbSpin { to { transform: rotate(360deg); } }
      .bb-wrap { position: relative; width: 138px; height: 74px; border-radius: 12px; padding: 1.5px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
      .bb-beam { position: absolute; width: 200%; height: 200%; background: conic-gradient(from 0deg, transparent 68%, #38bdf8 82%, #6366f1 92%, transparent 100%); animation: bbSpin 3.6s linear infinite; }
      .bb-inner { position: relative; z-index: 2; width: 100%; height: 100%; border-radius: 10.5px; background: var(--surface); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; }
    `,
    beforeHtml: `<div class="bb-wrap" style="border:1px solid var(--border)"><div class="bb-inner">静态定价卡</div></div>`,
    afterHtml: `<div class="bb-wrap"><div class="bb-beam"></div><div class="bb-inner">Pro 推荐方案 ✨</div></div>`,
    previewCode: `<div className="relative overflow-hidden rounded-2xl p-[1.5px]">
  <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_70%,#38bdf8_85%,#6366f1_95%,transparent)]" />
  <div className="relative rounded-[14.5px] bg-zinc-950 p-6">核心内容</div>
</div>`,
  },
  {
    id: 'film-grain-noise',
    name: '微噪点胶片质感',
    enName: 'SVG Film Grain / Noise',
    category: 'visual',
    tagline: '在纯色或渐变表面叠加 3%~5% 极细 SVG 颗粒噪点，瞬间消除“塑料数码感”。',
    constraints: ['opacity 0.03-0.06', '内联 SVG feTurbulence', 'pointer-events-none'],
    prompt:
      '为暗色卡片或大面积渐变背景叠加微噪点胶片质感（SVG Noise Texture）：使用轻量内联 SVG feTurbulence 滤镜生成细腻颗粒，以 opacity: 0.05、mix-blend-overlay 覆盖在表面，彻底消除渐变色带与塑料感。',
    beforeLabel: '光滑数码塑料',
    afterLabel: '细腻颗粒质感',
    css: `
      .fg-card { width: 138px; height: 84px; border-radius: 12px; background: linear-gradient(135deg, #312e81, #1e1b4b); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.12); }
      .fg-noise { position: absolute; inset: 0; opacity: .24; mix-blend-mode: overlay; pointer-events: none; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
    `,
    beforeHtml: `<div class="fg-card">纯平滑渐变</div>`,
    afterHtml: `<div class="fg-card"><div class="fg-noise"></div><span style="position:relative;z-index:2">胶片颗粒质感</span></div>`,
    previewCode: `<div className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay bg-[url('data:image/svg+xml,...feTurbulence...')]" />`,
  },
]
