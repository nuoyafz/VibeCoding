import { useRef, type RefObject } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, X, Sparkles, Layers } from 'lucide-react'
import { CATEGORY_META, type PromptCategory } from '../types/prompt'
import { LiquidGlassShowcase } from './LiquidGlassShowcase'
import { VelocityMarqueeStrip } from './ScrollChoreography'
import { cn } from '../lib/utils'

interface HeroProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  activeCategory: PromptCategory | 'all'
  onCategoryChange: (cat: PromptCategory | 'all') => void
  categoryCounts: Record<PromptCategory | 'all', number>
  searchInputRef: RefObject<HTMLInputElement | null>
}

const CATEGORIES: Array<{ id: PromptCategory | 'all'; label: string }> = [
  { id: 'all', label: '全部词库' },
  { id: 'motion', label: CATEGORY_META.motion.shortLabel },
  { id: 'micro', label: CATEGORY_META.micro.shortLabel },
  { id: 'visual', label: CATEGORY_META.visual.shortLabel },
  { id: 'atmosphere', label: CATEGORY_META.atmosphere.shortLabel },
  { id: 'typography', label: CATEGORY_META.typography.shortLabel },
]

export function Hero({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  categoryCounts,
  searchInputRef,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Real Scroll Parallax & Depth Scale on the Hero Header!
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -48])
  const headerScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.95])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.55])

  return (
    <section ref={heroRef} className="relative pt-8 pb-6 sm:pt-12 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          style={{ y: headerY, scale: headerScale, opacity: headerOpacity }}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07 } },
          }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Liquid Glass Pill Badge */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>
              全站光学液态玻璃折射 · {categoryCounts.all} 个词条支持点击放大对比 · 按 G 触发隐藏彩蛋
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance bg-gradient-to-b from-slate-950 via-slate-800 to-indigo-950/75 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-zinc-100 dark:to-indigo-300/80 sm:text-5xl lg:text-6xl"
          >
            给 Vibe Coding 用的
            <br />
            网页提示词弹药库
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base"
          >
            告别“帮我做一个好看的网页”。把拉开高级感差距的专业动效词、视觉细节、
            <span className="font-semibold text-slate-900 dark:text-zinc-200">
              可放大交互的 Before/After 预览与代码
            </span>
            直接喂给 Cursor、V0、Bolt 与 Lovable，一键复制。
          </motion.p>
        </motion.div>

        {/* Liquid Glass Search Input & Category Capsule Bar */}
        <div className="mx-auto mt-7 max-w-2xl">
          <div className="lg-input relative flex items-center rounded-full px-2 py-1.5 transition-all focus-within:ring-4 focus-within:ring-indigo-500/15">
            <Search
              className="ml-3.5 h-4 w-4 shrink-0 text-slate-500 dark:text-zinc-400"
              strokeWidth={1.75}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="搜索中英文关键词、效果说明或代码（如：视差、Liquid Glass、Bento、blur）..."
              className="w-full bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="lg-btn mr-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 dark:text-zinc-300"
                aria-label="清空搜索"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>

          {/* Liquid Glass Category Filter Capsules */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={cn(
                    'relative isolate inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all active:scale-[0.96]',
                    active
                      ? 'text-white'
                      : 'lg-btn text-slate-700 dark:text-zinc-300'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="lg-btn-primary absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={cn(
                      'relative z-10 font-mono text-[10px] tabular-nums',
                      active ? 'text-indigo-100' : 'text-slate-500 dark:text-zinc-400'
                    )}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Scroll-Velocity Reactive Infinite Marquee Strip */}
        <div className="mt-7">
          <VelocityMarqueeStrip />
        </div>

        {/* Live WebGL2 Liquid Glass Showcase (using yetai-boli/assets/liquid-glass.js) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-5xl"
        >
          <div className="mb-2.5 flex items-center justify-between px-2 text-xs text-slate-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-zinc-200">
              <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
              样板直击 · 集成 WebGL2 光学液态玻璃（Liquid Glass）
            </span>
            <span className="hidden sm:inline">
              滚动页面观察顶部液态玻璃导航栏边缘如何真实弯折下方文字 ✨
            </span>
          </div>
          <LiquidGlassShowcase />
        </motion.div>
      </div>
    </section>
  )
}
