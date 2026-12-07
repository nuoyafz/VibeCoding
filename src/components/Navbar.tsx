import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bookmark,
  Moon,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Wand2,
} from 'lucide-react'
import { cn } from '../lib/utils'

interface NavbarProps {
  isDark: boolean
  onToggleTheme: () => void
  favoritesCount: number
  onOpenFavorites: () => void
  onOpenSync: () => void
  onFocusSearch: () => void
  isSyncing: boolean
  totalCount: number
  easterEggActive: boolean
  onToggleEasterEgg: () => void
}

const NAV_LINKS = [
  { id: 'section-motion', href: '#section-motion', label: '动效词库' },
  { id: 'section-micro', href: '#section-micro', label: '微交互' },
  { id: 'section-visual', href: '#section-visual', label: '视觉细节' },
  { id: 'section-templates', href: '#section-templates', label: '模板 Prompt' },
]

export function Navbar({
  isDark,
  onToggleTheme,
  favoritesCount,
  onOpenFavorites,
  onOpenSync,
  onFocusSearch,
  isSyncing,
  totalCount,
  easterEggActive,
  onToggleEasterEgg,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const clickCountRef = useRef(0)
  const clickTimerRef = useRef<number>(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy active section for sliding Liquid Glass droplet pill
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [totalCount])

  const handleLogoClick = () => {
    clickCountRef.current += 1
    window.clearTimeout(clickTimerRef.current)
    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0
      onToggleEasterEgg()
    } else {
      clickTimerRef.current = window.setTimeout(() => {
        clickCountRef.current = 0
      }, 600)
    }
  }

  return (
    <header className="sticky top-3 z-40 mx-auto w-full px-3 sm:px-6">
      {/* True Optical Liquid Glass Floating Capsule Island (bends scrolling DOM text behind its rim!) */}
      <div
        className={cn(
          'lg-optical-island mx-auto flex h-14 items-center justify-between gap-3 rounded-full px-3.5 transition-all duration-300 sm:px-5',
          scrolled ? 'max-w-5xl' : 'max-w-7xl'
        )}
      >
        {/* Brand Logo (Triple-click triggers Easter Egg!) */}
        <a
          href="#"
          onClick={handleLogoClick}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 select-none dark:text-zinc-100"
          title="连击 3 次图标也可召唤隐藏液态透镜彩蛋！"
        >
          <span className="lg-btn flex h-9 w-9 items-center justify-center rounded-full text-indigo-600 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-105 dark:text-indigo-400">
            <Sparkles className="h-4 w-4" strokeWidth={1.85} />
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[15px] font-extrabold">Vibe Prompt 工坊</span>
            <span className="lg-pill hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 tabular-nums dark:text-zinc-300 lg:inline-block">
              {totalCount} 词
            </span>
          </span>
        </a>

        {/* Center Nav with Sliding Liquid Glass Droplet */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative isolate rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-700 hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-liquid-droplet"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="lg-btn absolute inset-0 -z-10 rounded-full"
                  />
                )}
                {link.label}
              </a>
            )
          })}
          <button
            type="button"
            onClick={onOpenFavorites}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white"
          >
            <span>收藏</span>
            {favoritesCount > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Liquid Glass Action Capsules */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            className="lg-btn hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-zinc-200 lg:inline-flex"
            title="聚焦搜索框 (⌘K)"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>搜索</span>
            <kbd className="rounded-full bg-black/[0.06] px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Easter Egg Trigger Pill */}
          <button
            type="button"
            onClick={onToggleEasterEgg}
            className={cn(
              'inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-bold transition-all active:scale-95',
              easterEggActive
                ? 'lg-btn-primary ring-2 ring-fuchsia-400/50'
                : 'lg-btn text-indigo-700 dark:text-indigo-300'
            )}
            title="开启/关闭全站液态光学透镜彩蛋（快捷键 G）"
          >
            <Wand2 className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span className="hidden sm:inline">
              {easterEggActive ? '退出彩蛋' : '液态彩蛋'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSync}
            className="lg-btn inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-800 dark:text-zinc-100"
            title="远程词库同步与自定义导入"
          >
            <RefreshCw
              className={cn(
                'h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400',
                isSyncing && 'animate-spin'
              )}
              strokeWidth={1.75}
            />
            <span className="hidden xl:inline">扩展词库</span>
          </button>

          <button
            type="button"
            onClick={onOpenFavorites}
            className="lg-btn relative inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 dark:text-zinc-200 md:hidden"
            aria-label="打开收藏夹"
          >
            <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-semibold text-white tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="lg-btn inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 dark:text-zinc-200"
            title={isDark ? '切换为白调影棚模式' : '切换为深色玻璃模式'}
            aria-label="切换浅色或深色主题"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
