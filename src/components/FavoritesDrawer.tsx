import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Copy, Trash2, X, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import type { PromptItem } from '../types/prompt'
import { copyToClipboard } from '../lib/utils'

interface FavoritesDrawerProps {
  open: boolean
  onClose: () => void
  favorites: PromptItem[]
  onRemove: (id: string) => void
  onClear: () => void
}

export function FavoritesDrawer({
  open,
  onClose,
  favorites,
  onRemove,
  onClear,
}: FavoritesDrawerProps) {
  const handleCombineCopy = async () => {
    if (favorites.length === 0) return
    const combined = [
      '请使用 React + Tailwind CSS + Framer Motion 构建现代化高质感网页，融合以下我精选的动效与视觉细节规范：',
      '',
      ...favorites.map(
        (item, idx) => `${idx + 1}. 【${item.name} / ${item.enName}】\n${item.prompt}`
      ),
      '',
      '【全局性能与审美约束】',
      '- 全部动效克制柔和，采用 spring / cubic-bezier(0.16, 1, 0.3, 1) 缓动，低性能消耗；',
      '- 留白充足、文字对比度达标、移动端完全响应式适配。',
    ].join('\n')

    const ok = await copyToClipboard(combined)
    if (ok) {
      toast.success(`已将 ${favorites.length} 个收藏词条合并为一条完整 Prompt！`)
    } else {
      toast.error('复制失败，请重试')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end p-2 sm:p-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm dark:bg-black/60"
          />

          <motion.aside
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="lg-card relative z-10 flex h-full w-full max-w-md flex-col overflow-hidden rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-white/70 px-5 py-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">
                  我的收藏与 Prompt 拼装器
                </h2>
                <span className="lg-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 tabular-nums dark:text-indigo-300">
                  {favorites.length}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="lg-btn inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300"
                aria-label="关闭收藏夹"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {favorites.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                  <div className="lg-btn flex h-12 w-12 items-center justify-center rounded-2xl text-slate-500 dark:text-zinc-400">
                    <Bookmark className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-zinc-200">
                    还没有收藏词条
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                    点击任意卡片右上角的书签图标收藏，之后可以一键把它们拼装成一条完整 Vibe Coding 提示词。
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {favorites.map((item) => (
                    <div key={item.id} className="lg-well rounded-2xl p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                              {item.name}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                              {item.enName}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-600 dark:text-zinc-400">
                            {item.prompt}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={async () => {
                              await copyToClipboard(item.prompt)
                              toast.success(`已复制「${item.name}」`)
                            }}
                            className="lg-btn inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300"
                            title="单独复制"
                          >
                            <Copy className="h-3 w-3" strokeWidth={1.75} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="lg-btn inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 hover:text-red-500"
                            title="移除"
                          >
                            <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {favorites.length > 0 && (
              <div className="border-t border-white/70 p-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleCombineCopy}
                  className="lg-btn-primary flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  <Wand2 className="h-4 w-4" strokeWidth={1.75} />
                  一键合并复制全部（{favorites.length} 词）为完整 Prompt
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClear()
                    toast.success('已清空收藏夹')
                  }}
                  className="mt-2 w-full rounded-full py-1.5 text-[11px] text-slate-500 transition-colors hover:text-red-500"
                >
                  清空全部收藏
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
