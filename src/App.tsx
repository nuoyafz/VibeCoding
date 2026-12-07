import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { Toaster, toast } from 'sonner'
import { SearchX } from 'lucide-react'
import { useTheme } from './hooks/useTheme'
import { useFavorites } from './hooks/useFavorites'
import { usePromptRegistry } from './hooks/usePromptRegistry'
import { CATEGORY_META, type PromptCategory } from './types/prompt'
import { LiquidGlassSvgDefs } from './components/LiquidGlassSvgDefs'
import {
  FloatingLiquidDock,
  ScrollNarrativeManifesto,
  ScrollProgressBeam,
} from './components/ScrollChoreography'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { PromptCard } from './components/PromptCard'
import { Footer } from './components/Footer'
import { cn } from './lib/utils'

const TemplateSection = lazy(() =>
  import('./components/TemplateSection').then((m) => ({ default: m.TemplateSection }))
)
const PreviewLightboxModal = lazy(() =>
  import('./components/PreviewLightboxModal').then((m) => ({ default: m.PreviewLightboxModal }))
)
const FavoritesDrawer = lazy(() =>
  import('./components/FavoritesDrawer').then((m) => ({ default: m.FavoritesDrawer }))
)
const SyncRegistryModal = lazy(() =>
  import('./components/SyncRegistryModal').then((m) => ({ default: m.SyncRegistryModal }))
)
const EasterEggOverlay = lazy(() =>
  import('./components/EasterEggOverlay').then((m) => ({ default: m.EasterEggOverlay }))
)

const CATEGORY_ORDER: PromptCategory[] = [
  'motion',
  'micro',
  'visual',
  'atmosphere',
  'typography',
]

export default function App() {
  const { isDark, toggleTheme } = useTheme()
  const { favoriteIds, toggleFavorite, clearFavorites, isFavorite } = useFavorites()
  const {
    allPrompts,
    builtinCount,
    extraCount,
    remoteUrl,
    setRemoteUrl,
    lastSyncedAt,
    isSyncing,
    syncFromUrl,
    importCustomJson,
    resetExtraItems,
  } = usePromptRegistry()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<PromptCategory | 'all'>('all')
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [syncOpen, setSyncOpen] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [easterEggActive, setEasterEggActive] = useState(false)
  const [xrayMode, setXrayMode] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const toggleEasterEgg = useCallback(() => {
    setEasterEggActive((prev) => {
      const next = !prev
      if (next) {
        toast.success('🔮 已解锁隐藏彩蛋：全站光学液态透镜！移动鼠标看文字折射，点击桌面激起焦散水波纹，按 X 开启圆角透视！')
      } else {
        setXrayMode(false)
      }
      return next
    })
  }, [])

  // Cmd/Ctrl + K to focus search; press 'G' (outside input) to summon Liquid Loupe Easter Egg!
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        return
      }
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) {
        return
      }
      if (e.key.toLowerCase() === 'g') {
        toggleEasterEgg()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggleEasterEgg])

  // Delegated zero-React-render pointer tracker for Prismatic Liquid Glass Card Borders!
  const handleMainPointerMove = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    const card = (e.target as HTMLElement)?.closest?.('.lg-card') as HTMLElement | null
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`)
    card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts: Record<PromptCategory | 'all', number> = {
      all: allPrompts.length,
      motion: 0,
      micro: 0,
      visual: 0,
      atmosphere: 0,
      typography: 0,
    }
    for (const item of allPrompts) {
      if (item.category in counts) {
        counts[item.category] += 1
      }
    }
    return counts
  }, [allPrompts])

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allPrompts.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false
      }
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.enName.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.previewCode.toLowerCase().includes(q) ||
        item.constraints.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [allPrompts, activeCategory, searchQuery])

  const groupedByCategory = useMemo(() => {
    return CATEGORY_ORDER.map((cat) => ({
      category: cat,
      meta: CATEGORY_META[cat],
      items: filteredPrompts.filter((i) => i.category === cat),
    })).filter((g) => g.items.length > 0)
  }, [filteredPrompts])

  const favoriteItems = useMemo(
    () => allPrompts.filter((item) => favoriteIds.includes(item.id)),
    [allPrompts, favoriteIds]
  )

  const expandedIndex = useMemo(
    () => (expandedId ? filteredPrompts.findIndex((p) => p.id === expandedId) : -1),
    [expandedId, filteredPrompts]
  )

  const expandedItem = expandedIndex >= 0 ? filteredPrompts[expandedIndex] : null

  return (
    <div
      className={cn(
        'relative min-h-dvh overflow-x-clip bg-[#eceef2] text-slate-900 dark:bg-[#0b0d13] dark:text-zinc-100',
        xrayMode && 'xray-mode'
      )}
    >
      {/* Real SVG feDisplacementMap Optical Refraction Filters for Navbar, Dock & Easter Egg Lens */}
      <LiquidGlassSvgDefs />

      {/* Top 3px Iridescent Liquid Scroll Progress Beam */}
      <ScrollProgressBeam />

      {/* Zero-blur-cost Studio Backdrop Layer */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(600px circle at 18% 12%, rgba(99,102,241,0.14), transparent 70%), radial-gradient(520px circle at 85% 28%, rgba(56,189,248,0.11), transparent 70%), linear-gradient(145deg, #0b0d14 0%, #0f121b 50%, #090b10 100%)'
            : 'radial-gradient(650px circle at 16% 10%, rgba(99,102,241,0.13), transparent 70%), radial-gradient(560px circle at 86% 26%, rgba(56,189,248,0.13), transparent 70%), linear-gradient(145deg, #f4f6fa 0%, #eaedf3 52%, #dde3ec 100%)',
        }}
      />

      <Toaster
        position="bottom-center"
        theme={isDark ? 'dark' : 'light'}
        toastOptions={{
          style: {
            borderRadius: '999px',
            fontSize: '12px',
          },
        }}
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        favoritesCount={favoriteItems.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenSync={() => setSyncOpen(true)}
        onFocusSearch={() => {
          searchInputRef.current?.focus()
          searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }}
        isSyncing={isSyncing}
        totalCount={allPrompts.length}
        easterEggActive={easterEggActive}
        onToggleEasterEgg={toggleEasterEgg}
      />

      <main onPointerMove={handleMainPointerMove}>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          categoryCounts={categoryCounts}
          searchInputRef={searchInputRef}
        />

        {/* Apple-Style Scroll Narrative Manifesto */}
        {!searchQuery && activeCategory === 'all' && <ScrollNarrativeManifesto />}

        {/* Categorized Prompt Library */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          {groupedByCategory.length === 0 ? (
            <div className="lg-card flex flex-col items-center justify-center rounded-3xl py-20 text-center">
              <SearchX className="h-9 w-9 text-slate-400" strokeWidth={1.5} />
              <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-zinc-200">
                没有找到匹配「{searchQuery}」的词条
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('all')
                }}
                className="lg-btn mt-4 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              >
                重置搜索与筛选
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {groupedByCategory.map((group, groupIdx) => (
                <section
                  key={group.category}
                  id={`section-${group.category}`}
                  className={groupIdx > 0 ? 'cv-section scroll-mt-24' : 'scroll-mt-24'}
                >
                  <div className="mb-6 flex flex-col justify-between gap-2 border-b border-white/75 pb-4 dark:border-white/10 sm:flex-row sm:items-end">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-2xl">
                          {group.meta.label}
                        </h2>
                        <span className="lg-pill rounded-full px-3 py-0.5 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-zinc-300">
                          {group.items.length} 条
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 sm:text-sm">
                        {group.meta.description}
                      </p>
                    </div>
                  </div>

                  {/* 2-column spacious Liquid Glass cards with cursor-tracked prismatic borders */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {group.items.map((item) => (
                      <PromptCard
                        key={item.id}
                        item={item}
                        isDark={isDark}
                        isFavorite={isFavorite(item.id)}
                        onToggleFavorite={toggleFavorite}
                        onExpand={(clicked) => setExpandedId(clicked.id)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Section C: 5 Full Prompt Templates */}
        <Suspense fallback={null}>
          <TemplateSection />
        </Suspense>
      </main>

      <Footer />

      {/* Floating Bottom iOS 26 Optical Liquid Glass Dock */}
      <FloatingLiquidDock
        easterEggActive={easterEggActive}
        onToggleEasterEgg={toggleEasterEgg}
      />

      <Suspense fallback={null}>
        {easterEggActive && (
          <EasterEggOverlay
            active={easterEggActive}
            xray={xrayMode}
            onToggleXray={() => setXrayMode((v) => !v)}
            onClose={() => {
              setEasterEggActive(false)
              setXrayMode(false)
            }}
          />
        )}

        {expandedItem && (
          <PreviewLightboxModal
            item={expandedItem}
            isDark={isDark}
            isFavorite={isFavorite(expandedItem.id)}
            onToggleFavorite={toggleFavorite}
            onClose={() => setExpandedId(null)}
            onPrev={
              expandedIndex > 0
                ? () => setExpandedId(filteredPrompts[expandedIndex - 1].id)
                : undefined
            }
            onNext={
              expandedIndex >= 0 && expandedIndex < filteredPrompts.length - 1
                ? () => setExpandedId(filteredPrompts[expandedIndex + 1].id)
                : undefined
            }
          />
        )}

        {favoritesOpen && (
          <FavoritesDrawer
            open={favoritesOpen}
            onClose={() => setFavoritesOpen(false)}
            favorites={favoriteItems}
            onRemove={toggleFavorite}
            onClear={clearFavorites}
          />
        )}

        {syncOpen && (
          <SyncRegistryModal
            open={syncOpen}
            onClose={() => setSyncOpen(false)}
            remoteUrl={remoteUrl}
            setRemoteUrl={setRemoteUrl}
            lastSyncedAt={lastSyncedAt}
            isSyncing={isSyncing}
            builtinCount={builtinCount}
            extraCount={extraCount}
            onSync={syncFromUrl}
            onImportJson={importCustomJson}
            onResetExtra={resetExtraItems}
          />
        )}
      </Suspense>
    </div>
  )
}
