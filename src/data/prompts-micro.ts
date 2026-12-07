import type { PromptItem } from '../types/prompt'

export const MICRO_PROMPTS: PromptItem[] = [
  {
    id: 'magnetic-button',
    name: '磁吸按钮',
    enName: 'Magnetic Button',
    category: 'micro',
    tagline: '鼠标靠近按钮时按钮产生轻微磁力吸附偏移，移出后以弹性曲线回弹复位。',
    constraints: ['最大偏移 ≤ 10px', '移出弹性回位', '仅用于核心 CTA'],
    prompt:
      '为主 CTA 按钮加入磁吸效果（Magnetic Button）：监听容器内 mousemove 相对中心坐标，按钮按 0.25 阻尼系数轻微跟随光标移动（最大偏移 8px），mouseleave 时以 spring / cubic-bezier(0.22, 1, 0.36, 1) 平滑回弹。',
    beforeLabel: '静态无吸附',
    afterLabel: '光标磁力跟随',
    css: `
      .mg-btn { padding: 9px 18px; border-radius: 99px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 12px; font-weight: 600; transition: transform .28s cubic-bezier(0.22,1,0.36,1), box-shadow .2s ease; }
      .mg-a { background: linear-gradient(135deg, #6366f1, #4f46e5); color: #fff; border-color: rgba(255,255,255,.22); box-shadow: 0 8px 20px rgba(99,102,241,.35); }
      .mg-zone { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
    `,
    beforeHtml: `<div class="mg-zone"><button class="mg-btn">普通按钮</button></div>`,
    afterHtml: `<div class="mg-zone" id="mgZone"><button class="mg-btn mg-a" id="mgBtn">移近体验磁吸 ✦</button></div>`,
    js: `
      const z = document.getElementById('mgZone');
      const b = document.getElementById('mgBtn');
      if (z && b) {
        z.addEventListener('mousemove', (e) => {
          const r = b.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
          b.style.transform = 'translate(' + Math.max(-12, Math.min(12, dx)) + 'px,' + Math.max(-10, Math.min(10, dy)) + 'px)';
        });
        z.addEventListener('mouseleave', () => { b.style.transform = 'translate(0,0)'; });
      }
    `,
    previewCode: `const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
  setOffset({ x, y });
};`,
    featured: true,
  },
  {
    id: 'spotlight-card',
    name: '聚光灯追踪卡片',
    enName: 'Spotlight Glow Card',
    category: 'micro',
    tagline: 'Linear 标志性质感：鼠标滑过卡片时，一束柔和径向光晕实时跟随光标照亮表面。',
    constraints: ['CSS 变量 --x/--y', '低透明度光晕', '暗色模式极佳'],
    prompt:
      '特性卡片加入聚光灯追踪效果（Spotlight Glow Card）：通过 mousemove 更新 CSS 变量 --mx / --my，在卡片顶层叠一层 pointer-events-none 的 radial-gradient 柔和光斑（rgba(99,102,241,0.18)），hover 时渐显照亮表面与边缘。',
    beforeLabel: '单调变色',
    afterLabel: '光标聚光追踪',
    css: `
      .sp-card { width: 152px; height: 96px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); padding: 12px; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; }
      .sp-b:hover { background: var(--surface2); }
      .sp-a::before { content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity .25s ease; pointer-events: none; background: radial-gradient(110px circle at var(--x, 50%) var(--y, 50%), rgba(129,140,248,.32), transparent 70%); }
      .sp-a:hover::before { opacity: 1; }
      .sp-a:hover { border-color: rgba(129,140,248,.45); }
    `,
    beforeHtml: `<div class="sp-card sp-b"><strong style="font-size:12px">普通卡片</strong><span style="font-size:10px;color:var(--muted)">悬停只整体换色</span></div>`,
    afterHtml: `<div class="sp-card sp-a" id="spCard"><strong style="font-size:12px">聚光灯卡片</strong><span style="font-size:10px;color:var(--muted)">移动光标照亮表面</span></div>`,
    js: `
      const c = document.getElementById('spCard');
      if (c) {
        c.addEventListener('mousemove', (e) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty('--x', (e.clientX - r.left) + 'px');
          c.style.setProperty('--y', (e.clientY - r.top) + 'px');
        });
      }
    `,
    previewCode: `<div
  onMouseMove={(e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', \`\${e.clientX - r.left}px\`);
    e.currentTarget.style.setProperty('--y', \`\${e.clientY - r.top}px\`);
  }}
  className="relative overflow-hidden rounded-2xl border border-white/10 before:pointer-events-none before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:bg-[radial-gradient(240px_circle_at_var(--x)_var(--y),rgba(99,102,241,0.18),transparent_75%)]"
/>`,
    featured: true,
  },
  {
    id: '3d-tilt-card',
    name: '3D 视差倾斜卡片',
    enName: '3D Tilt & Glare Card',
    category: 'micro',
    tagline: '随鼠标位置在三维空间轻度倾斜并伴随镜面反光，赋予实体卡片般的精致手感。',
    constraints: ['最大倾角 ≤ 12deg', 'perspective: 700px', '柔和反光层'],
    prompt:
      '重要展示卡片支持 3D 视差倾斜（3D Tilt Card）：外层设置 perspective: 800px，根据光标位置计算 rotateX / rotateY（限制在 ±10deg 内保持克制），同时叠加一层随角度移动的微弱光泽反光，离开时平滑回正。',
    beforeLabel: '平面静止',
    afterLabel: '3D 轻倾反光',
    css: `
      .td-stage { perspective: 600px; }
      .td-card { width: 138px; height: 88px; border-radius: 12px; border: 1px solid var(--border); background: linear-gradient(140deg, rgba(99,102,241,.28), var(--surface)); padding: 12px; display: flex; flex-direction: column; justify-content: space-between; transition: transform .18s ease-out; transform-style: preserve-3d; }
    `,
    beforeHtml: `<div class="td-card"><span style="font-size:10px;color:var(--muted)">FLAT</span><strong style="font-size:12px">平面卡片</strong></div>`,
    afterHtml: `<div class="td-stage"><div class="td-card" id="tdCard" style="box-shadow:0 14px 30px rgba(0,0,0,.28)"><span style="font-size:10px;color:#a5b4fc">3D TILT</span><strong style="font-size:12px">滑过体验倾斜</strong></div></div>`,
    js: `
      const c = document.getElementById('tdCard');
      if (c) {
        c.addEventListener('mousemove', (e) => {
          const r = c.getBoundingClientRect();
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -18;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
          c.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.03)';
        });
        c.addEventListener('mouseleave', () => { c.style.transform = 'rotateX(0) rotateY(0) scale(1)'; });
      }
    `,
    previewCode: `const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
  e.currentTarget.style.transform = \`perspective(800px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`;
};`,
  },
  {
    id: 'shared-active-pill',
    name: '弹性导航指示器',
    enName: 'Shared Active Pill',
    category: 'micro',
    tagline: '切换 Tab 时选中胶囊背景平滑滑动追踪，而非生硬的瞬间跳变。',
    constraints: ['layoutId 共享布局', 'spring 物理滑动', '清晰高对比'],
    prompt:
      '分段控制器与导航 Tab 使用弹性共享指示器（Shared Active Pill / Framer Motion layoutId）：点击切换选项时，高亮胶囊背景沿轨道平滑滑动到目标项，采用 spring(stiffness: 380, damping: 30) 物理参数。',
    beforeLabel: '瞬间硬切',
    afterLabel: '丝滑胶囊跟随',
    css: `
      .sp-tabs { position: relative; display: inline-flex; padding: 3px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); }
      .sp-t { position: relative; z-index: 2; border: 0; background: transparent; color: var(--muted); font-size: 11px; padding: 5px 11px; border-radius: 99px; font-weight: 500; transition: color .2s; }
      .sp-t.on { color: #fff; }
      .sp-t-b.on { background: var(--accent); color: #fff; }
      .sp-pill { position: absolute; top: 3px; bottom: 3px; left: 3px; width: 48px; border-radius: 99px; background: var(--accent); transition: transform .32s cubic-bezier(0.22,1.15,0.36,1), width .28s ease; }
    `,
    beforeHtml: `
      <div class="sp-tabs" id="tbB">
        <button class="sp-t sp-t-b on" onclick="this.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));this.classList.add('on')">全部</button>
        <button class="sp-t sp-t-b" onclick="this.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));this.classList.add('on')">动效</button>
        <button class="sp-t sp-t-b" onclick="this.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));this.classList.add('on')">细节</button>
      </div>
    `,
    afterHtml: `
      <div class="sp-tabs" id="tbA">
        <div class="sp-pill" id="tbPill"></div>
        <button class="sp-t on" data-i="0">全部</button>
        <button class="sp-t" data-i="1">动效</button>
        <button class="sp-t" data-i="2">细节</button>
      </div>
    `,
    js: `
      const wrap = document.getElementById('tbA');
      const pill = document.getElementById('tbPill');
      if (wrap && pill) {
        const btns = wrap.querySelectorAll('button');
        const move = (btn) => {
          pill.style.width = btn.offsetWidth + 'px';
          pill.style.transform = 'translateX(' + (btn.offsetLeft - 3) + 'px)';
        };
        move(btns[0]);
        btns.forEach((btn) => btn.addEventListener('click', () => {
          btns.forEach((x) => x.classList.remove('on'));
          btn.classList.add('on');
          move(btn);
        }));
      }
    `,
    previewCode: `{tabs.map((tab) => (
  <button key={tab.id} onClick={() => setActive(tab.id)} className="relative px-3 py-1.5">
    {active === tab.id && (
      <motion.span
        layoutId="active-pill"
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="absolute inset-0 rounded-full bg-indigo-500 -z-10"
      />
    )}
    {tab.label}
  </button>
))}`,
  },
  {
    id: 'tactile-press',
    name: '触觉按压缩放',
    enName: 'Tactile Press Scale',
    category: 'micro',
    tagline: '点击瞬间按钮轻微下压至 scale(0.96)，给予手指清晰的物理阻尼与反馈。',
    constraints: ['active:scale-[0.96]', '120ms 快响应', '不晃动周围布局'],
    prompt:
      '全站所有可点击按钮与交互卡片添加触觉按压缩放（Tactile Press Scale）：按下状态设置 active:scale-[0.96]，配合 transition-transform duration-150 ease-out，提供接近原生 iOS 的物理点击反馈。',
    beforeLabel: '点击无反馈',
    afterLabel: '物理微压手感',
    css: `
      .tp-btn { padding: 9px 18px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 12px; font-weight: 600; }
      .tp-a { background: var(--accent); color: #fff; border-color: rgba(255,255,255,.2); transition: transform .14s cubic-bezier(0.2,0,0,1), filter .14s; box-shadow: 0 4px 12px rgba(99,102,241,.35); }
      .tp-a:hover { filter: brightness(1.08); transform: translateY(-1px); }
      .tp-a:active { transform: scale(0.95) translateY(0); filter: brightness(0.96); }
    `,
    beforeHtml: `<button class="tp-btn">点击试试（呆板）</button>`,
    afterHtml: `<button class="tp-btn tp-a">按住体验物理回弹</button>`,
    previewCode: `<button className="rounded-xl bg-indigo-500 px-4 py-2 text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.96]">
  立即复制
</button>`,
  },
  {
    id: 'macos-dock',
    name: 'macOS 放大 Dock 栏',
    enName: 'Magnification Dock',
    category: 'micro',
    tagline: '光标掠过底部悬浮图标栏时，邻近图标按距离曲线平滑放大并轻度上浮。',
    constraints: ['距离衰减曲线', '底部居中悬浮', '磨砂胶囊底座'],
    prompt:
      '底部快捷工具栏采用 macOS 放大 Dock（Magnification Dock）：半透明磨砂胶囊承载图标组，悬停某图标时平滑放大至 1.32 倍并上浮 6px，相邻图标联动放大至 1.15 倍，曲线柔和顺滑。',
    beforeLabel: '固定等大',
    afterLabel: '邻近联动放大',
    css: `
      .dk-bar { display: flex; align-items: flex-end; gap: 6px; padding: 6px 10px; border-radius: 16px; background: var(--surface); border: 1px solid var(--border); }
      .dk-ic { width: 28px; height: 28px; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 12px; transition: transform .22s cubic-bezier(0.16,1,0.3,1), margin .22s ease; }
      .dk-a .dk-ic:hover { transform: scale(1.38) translateY(-5px); margin: 0 4px; background: rgba(99,102,241,.28); border-color: rgba(99,102,241,.5); }
      .dk-a .dk-ic:has(+ .dk-ic:hover), .dk-a .dk-ic:hover + .dk-ic { transform: scale(1.16) translateY(-2px); }
    `,
    beforeHtml: `
      <div class="dk-bar">
        <div class="dk-ic">✦</div><div class="dk-ic">⚡</div><div class="dk-ic">◈</div><div class="dk-ic">★</div>
      </div>
    `,
    afterHtml: `
      <div class="dk-bar dk-a">
        <div class="dk-ic">✦</div><div class="dk-ic">⚡</div><div class="dk-ic">◈</div><div class="dk-ic">★</div>
      </div>
    `,
    previewCode: `.dock-icon {
  transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
.dock-icon:hover {
  transform: scale(1.35) translateY(-6px);
}
.dock-icon:has(+ .dock-icon:hover),
.dock-icon:hover + .dock-icon {
  transform: scale(1.15) translateY(-2px);
}`,
  },
  {
    id: 'floating-label',
    name: '悬浮标签输入框',
    enName: 'Floating Label Input',
    category: 'micro',
    tagline: '聚焦或输入内容后，占位标签平滑缩小上浮到顶部，既省空间又清晰可读。',
    constraints: ['纯 CSS :placeholder-shown', '聚焦发光环', '无占位丢失'],
    prompt:
      '表单输入框使用悬浮标签（Floating Label Input）：利用 CSS :placeholder-shown 与 :focus-within，在聚焦或已有内容时将占位文字平滑缩小上浮至输入框左上角，并配 2px 柔和 Indigo 聚焦外环。',
    beforeLabel: '输入后标签消失',
    afterLabel: '标签平滑上浮',
    css: `
      .fl-wrap { position: relative; width: 152px; }
      .fl-in { width: 100%; padding: 14px 10px 6px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 12px; outline: none; transition: border-color .2s, box-shadow .2s; }
      .fl-in:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(99,102,241,.2); }
      .fl-lb { position: absolute; left: 10px; top: 11px; font-size: 11px; color: var(--muted); pointer-events: none; transition: all .18s ease; }
      .fl-in:focus + .fl-lb, .fl-in:not(:placeholder-shown) + .fl-lb { top: 4px; font-size: 9px; color: var(--accent); }
    `,
    beforeHtml: `<input class="fl-in" style="padding:10px;width:152px" placeholder="搜索关键词..." />`,
    afterHtml: `
      <div class="fl-wrap">
        <input class="fl-in" placeholder=" " />
        <label class="fl-lb">输入关键词试试</label>
      </div>
    `,
    previewCode: `<div className="relative">
  <input placeholder=" " className="peer w-full rounded-xl border px-3.5 pt-5 pb-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none" />
  <label className="pointer-events-none absolute left-3.5 top-3.5 text-sm text-zinc-400 transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-indigo-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px]">
    邮箱地址
  </label>
</div>`,
  },
  {
    id: 'error-shake',
    name: '错误抖动反馈',
    enName: 'Error Shake Feedback',
    category: 'micro',
    tagline: '校验失败时输入框水平轻抖 3 次并微红描边，比冷冰冰弹 alert 更直觉。',
    constraints: ['总时长 ≤ 360ms', '振幅 ≤ 5px', '配合柔和红边'],
    prompt:
      '表单提交校验失败时触发错误抖动反馈（Error Shake Micro-Interaction）：输入框执行 320ms 水平衰减抖动关键帧（±5px），同时边框过渡为柔和警示红，引导用户立即修正。',
    beforeLabel: '静态红框',
    afterLabel: '轻抖直观提示',
    css: `
      @keyframes errShake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-5px)} 40%{transform:translateX(5px)} 60%{transform:translateX(-3px)} 80%{transform:translateX(3px)} }
      .es-col { display: flex; flex-direction: column; gap: 6px; width: 146px; }
      .es-in { padding: 7px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 11px; }
      .es-err { border-color: #ef4444; box-shadow: 0 0 0 2px rgba(239,68,68,.2); }
      .es-shake { animation: errShake .34s ease; }
      .es-btn { padding: 5px; border-radius: 7px; border: 1px solid var(--border); background: var(--surface2); color: var(--fg); font-size: 10px; }
    `,
    beforeHtml: `
      <div class="es-col">
        <input class="es-in es-err" value="格式错误" readonly />
        <button class="es-btn">静态提示</button>
      </div>
    `,
    afterHtml: `
      <div class="es-col">
        <input class="es-in" id="esIn" value="点下方按钮测试" readonly />
        <button class="es-btn" id="esBtn" style="border-color:rgba(239,68,68,.4)">触发校验抖动</button>
      </div>
    `,
    js: `
      const btn = document.getElementById('esBtn');
      const inp = document.getElementById('esIn');
      if (btn && inp) {
        btn.addEventListener('click', () => {
          inp.classList.remove('es-shake');
          void inp.offsetWidth;
          inp.classList.add('es-err', 'es-shake');
        });
      }
    `,
    previewCode: `@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
}
.input-error {
  animation: shake 0.32s ease;
  border-color: rgb(239 68 68 / 0.8);
}`,
  },
  {
    id: 'morphing-copy-btn',
    name: '形态平滑切换按钮',
    enName: 'Morphing Copy Button',
    category: 'micro',
    tagline: '点击复制后图标在原地缩放模糊过渡为绿勾，1.5 秒后优雅恢复，零位移抖动。',
    constraints: ['图标原地切换', 'blur + scale 过渡', '状态自动复原'],
    prompt:
      '复制按钮采用形态平滑切换（Morphing Action Button）：点击后“复制”图标缩小淡出并带微模糊，“已复制 ✓”图标弹性放大显现且文字切换为翡翠绿，1.6 秒后自动平滑复位，按钮宽度保持稳定不跳动。',
    beforeLabel: '文字硬闪',
    afterLabel: '图标弹性变形',
    css: `
      .mc-btn { min-width: 96px; height: 34px; padding: 0 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); color: var(--fg); font-size: 11px; font-weight: 500; position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; }
      .mc-s { position: absolute; transition: all .24s cubic-bezier(0.16,1,0.3,1); }
      .mc-hide { opacity: 0; transform: scale(.7); filter: blur(3px); }
      .mc-ok { color: #34d399; }
    `,
    beforeHtml: `<button class="mc-btn" onclick="this.textContent='已复制';setTimeout(()=>this.textContent='复制 Prompt',1200)">复制 Prompt</button>`,
    afterHtml: `
      <button class="mc-btn" id="mcBtn">
        <span class="mc-s" id="mc1">❐ 一键复制</span>
        <span class="mc-s mc-ok mc-hide" id="mc2">✓ 已复制成功</span>
      </button>
    `,
    js: `
      const b = document.getElementById('mcBtn');
      const s1 = document.getElementById('mc1');
      const s2 = document.getElementById('mc2');
      if (b && s1 && s2) {
        b.addEventListener('click', () => {
          s1.classList.add('mc-hide'); s2.classList.remove('mc-hide');
          b.style.borderColor = 'rgba(52,211,153,.45)';
          setTimeout(() => {
            s2.classList.add('mc-hide'); s1.classList.remove('mc-hide');
            b.style.borderColor = '';
          }, 1400);
        });
      }
    `,
    previewCode: `<AnimatePresence mode="wait" initial={false}>
  {copied ? (
    <motion.span key="ok" initial={{ opacity: 0, scale: 0.75, filter: "blur(2px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.75 }}>
      <Check className="h-3.5 w-3.5 text-emerald-400" />
    </motion.span>
  ) : (
    <motion.span key="copy" initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.75 }}>
      <Copy className="h-3.5 w-3.5" />
    </motion.span>
  )}
</AnimatePresence>`,
  },
  {
    id: 'spring-toggle',
    name: '物理弹簧开关',
    enName: 'Spring Toggle Switch',
    category: 'micro',
    tagline: '拨动开关时滑块带有弹性过冲与按压拉伸感，细节精致堪比原生系统控件。',
    constraints: ['弹性贝塞尔', '按压横向微拉伸', '色彩平滑渐变'],
    prompt:
      '主题/设置开关采用物理弹簧开关（Spring Toggle Switch）：切换时圆点采用 spring 缓动沿轨道滑动，按住瞬间圆点轻微横向拉伸 4px，轨道背景色平滑过渡为高饱和主题色。',
    beforeLabel: '生硬跳变',
    afterLabel: '弹性微拉伸',
    css: `
      .st-sw { width: 48px; height: 26px; border-radius: 99px; background: var(--surface2); border: 1px solid var(--border); padding: 2px; position: relative; transition: background .25s ease; }
      .st-dot { width: 20px; height: 20px; border-radius: 99px; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,.25); }
      .st-on { background: var(--accent); border-color: transparent; }
      .st-b.st-on .st-dot { transform: translateX(22px); }
      .st-a .st-dot { transition: transform .34s cubic-bezier(0.34,1.45,0.64,1), width .15s ease; }
      .st-a:active .st-dot { width: 25px; }
      .st-a.st-on .st-dot { transform: translateX(22px); }
      .st-a.st-on:active .st-dot { transform: translateX(17px); }
    `,
    beforeHtml: `<button class="st-sw st-b" onclick="this.classList.toggle('st-on')"><div class="st-dot"></div></button>`,
    afterHtml: `<button class="st-sw st-a st-on" onclick="this.classList.toggle('st-on')"><div class="st-dot"></div></button>`,
    previewCode: `<button
  onClick={() => setOn(!on)}
  className={cn("w-12 h-7 rounded-full p-1 transition-colors", on ? "bg-indigo-500" : "bg-zinc-700")}
>
  <motion.div
    layout
    transition={{ type: "spring", stiffness: 500, damping: 28 }}
    className={cn("h-5 w-5 rounded-full bg-white shadow", on && "ml-auto")}
  />
</button>`,
  },
]
