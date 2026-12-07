import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import {
  ArrowUp,
  Sparkles,
  Wand2,
  Layers,
  MousePointerClick,
  Palette,
  Type,
  FileCode2,
} from 'lucide-react'
import { cn } from '../lib/utils'

const MARQUEE_ROW_1 = [
  'Apple Liquid Glass · 光学折射',
  'Parallax Scroll · 视差景深',
  'Nested Radius · 同心嵌套圆角',
  'Spotlight Glow · 聚光灯追踪',
  'Spring Physics · 物理弹簧阻尼',
  'Border Beam · 流光动态边框',
  'Scroll Narrative · 滚动叙事',
  'Tabular Nums · 等宽防抖数字',
]

const MARQUEE_ROW_2 = [
  'Magnetic Button · 磁吸跟随',
  'Mask Reveal · 遮罩丝滑揭幕',
  'Bento Grid · 便当盒网格',
  'Tracing Beam · 滚动追踪光束',
  'Chromatic Dispersion · 彩虹色散',
  'Natural Scale 0.95 · 非零微缩放',
  'Edge Fade · 边缘渐隐遮罩',
  'Dark Layering · 四阶海拔明度',
]

/**
 * 1. Top 2.5px Iridescent Liquid Scroll Progress Beam
 */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_14px_rgba(99,102,241,0.75)]"
    />
  )
}

/**
 * 2. Scroll-Velocity Reactive Dual Liquid Glass Marquee Strip
 */
export function VelocityMarqueeStrip() {
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 320,
  })
  // Subtle physical skew when flick-scrolling fast
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-6, 0, 6])

  return (
    <div className="mx-auto my-4 max-w-6xl overflow-hidden px-4">
      <motion.div style={{ skewX }} className="mask-edge-fade space-y-2.5 py-1">
        {/* Row 1 */}
        <div className="flex w-max gap-2.5 animate-marquee-left hover:[animation-play-state:paused]">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((text, idx) => (
            <span
              key={`r1-${idx}`}
              className="lg-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-slate-700 dark:text-zinc-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              {text}
            </span>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max gap-2.5 animate-marquee-right hover:[animation-play-state:paused]">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((text, idx) => (
            <span
              key={`r2-${idx}`}
              className="lg-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-slate-600 dark:text-zinc-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {text}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

const MANIFESTO_SEGMENTS = [
  { text: '平庸的生成页只会堆砌模板，', highlight: false },
  { text: '真正高级的界面', highlight: false },
  { text: '藏在 0.95 的微缩放里、', highlight: true },
  { text: '藏在同心圆角的几何秩序里、', highlight: false },
  { text: '藏在边缘玻璃的光学折射与色散里。', highlight: true },
  { text: '把这 52 个专业细节写进 Prompt，', highlight: false },
  { text: '让 AI 第一次就懂什么叫「质感」。', highlight: true },
]

function NarrativeSegment({
  text,
  highlight,
  index,
  total,
  progress,
}: {
  text: string
  highlight: boolean
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const start = (index / total) * 0.78
  const end = start + 0.22
  const opacity = useTransform(progress, [start, end], [0.18, 1])
  const y = useTransform(progress, [start, end], [6, 0])

  return (
    <motion.span
      style={{ opacity, y }}
      className={cn(
        'inline-block mr-1.5 transition-colors',
        highlight
          ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text font-extrabold text-transparent dark:from-indigo-300 dark:via-sky-300 dark:to-fuchsia-300'
          : 'text-slate-900 dark:text-zinc-100'
      )}
    >
      {text}
    </motion.span>
  )
}

/**
 * 3. Apple-Style Scroll Narrative Manifesto Section
 */
export function ScrollNarrativeManifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 45%'],
  })

  return (
    <section ref={ref} className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="lg-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
          Scroll Narrative · 向下滚动逐句点亮设计哲学
        </div>
        <p className="text-xl leading-relaxed font-bold tracking-tight sm:text-2xl lg:text-[28px] lg:leading-[1.55]">
          {MANIFESTO_SEGMENTS.map((seg, idx) => (
            <NarrativeSegment
              key={idx}
              text={seg.text}
              highlight={seg.highlight}
              index={idx}
              total={MANIFESTO_SEGMENTS.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  )
}

interface FloatingLiquidDockProps {
  easterEggActive: boolean
  onToggleEasterEgg: () => void
}

const DOCK_ITEMS = [
  { href: '#section-motion', label: '动效', icon: Sparkles },
  { href: '#section-micro', label: '微交互', icon: MousePointerClick },
  { href: '#section-visual', label: '视觉', icon: Layers },
  { href: '#section-atmosphere', label: '氛围', icon: Palette },
  { href: '#section-typography', label: '排版', icon: Type },
  { href: '#section-templates', label: '模板', icon: FileCode2 },
]

/**
 * 4. macOS + iOS 26 Optical Liquid Glass Floating Bottom Dock
 */
export function FloatingLiquidDock({
  easterEggActive,
  onToggleEasterEgg,
}: FloatingLiquidDockProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.div
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 28,
        pointerEvents: visible ? 'auto' : 'none',
      }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-3"
    >
      <div className="lg-optical-island flex items-center gap-1 rounded-full px-2.5 py-1.5">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.href}
              href={item.href}
              className="group relative flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition-transform duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-white/70 dark:text-zinc-100 dark:hover:bg-white/15"
              title={`跳至${item.label}`}
            >
              <Icon className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.85} />
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          )
        })}

        <div className="mx-1 h-4 w-[1px] bg-slate-400/30 dark:bg-white/15" />

        <button
          type="button"
          onClick={onToggleEasterEgg}
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-all hover:-translate-y-1 hover:scale-105',
            easterEggActive
              ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-md'
              : 'bg-indigo-500/15 text-indigo-700 hover:bg-indigo-500/25 dark:text-indigo-300'
          )}
          title="召唤全站光学液态放大镜彩蛋 (快捷键 G)"
        >
          <Wand2 className="h-3.5 w-3.5" strokeWidth={1.85} />
          <span>彩蛋</span>
        </button>

        <a
          href="#"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-700 transition-transform hover:-translate-y-1 hover:bg-white/70 dark:text-zinc-200 dark:hover:bg-white/15"
          title="回到顶部"
        >
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.85} />
        </a>
      </div>
    </motion.div>
  )
}
