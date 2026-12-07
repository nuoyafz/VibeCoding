import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CloudDownload, Code2, RefreshCw, Trash2, Upload, X } from 'lucide-react'
import { toast } from 'sonner'

interface SyncRegistryModalProps {
  open: boolean
  onClose: () => void
  remoteUrl: string
  setRemoteUrl: (url: string) => void
  lastSyncedAt: string | null
  isSyncing: boolean
  builtinCount: number
  extraCount: number
  onSync: (url?: string) => Promise<{ added: number; totalRemote: number }>
  onImportJson: (jsonText: string) => number
  onResetExtra: () => void
}

const SAMPLE_SCHEMA = `{
  "id": "custom-glow-pill",
  "name": "霓虹光晕徽章",
  "enName": "Neon Glow Pill",
  "category": "atmosphere",
  "tagline": "给状态徽章增加低饱和脉冲呼吸灯点与柔和外发光。",
  "constraints": ["低饱和光晕", "呼吸灯 2s", "不刺眼"],
  "prompt": "为在线状态徽章加入脉冲呼吸灯点与柔和外发光（Neon Glow Pill），点亮核心状态。",
  "beforeHtml": "<span style='padding:4px 10px;border-radius:99px;border:1px solid var(--border)'>Beta</span>",
  "afterHtml": "<span style='padding:4px 10px;border-radius:99px;background:rgba(16,185,129,.15);border:1px solid rgba(16,185,129,.45);color:#10b981;box-shadow:0 0 14px rgba(16,185,129,.35)'>● Live Beta</span>",
  "previewCode": "<span className=\\"inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-600\\">● Live</span>"
}`

export function SyncRegistryModal({
  open,
  onClose,
  remoteUrl,
  setRemoteUrl,
  lastSyncedAt,
  isSyncing,
  builtinCount,
  extraCount,
  onSync,
  onImportJson,
  onResetExtra,
}: SyncRegistryModalProps) {
  const [jsonInput, setJsonInput] = useState('')

  const handleSyncClick = async () => {
    try {
      const res = await onSync(remoteUrl)
      toast.success(
        `同步成功！远程共 ${res.totalRemote} 条扩展词库（本次新增 ${res.added} 条）`
      )
    } catch (err) {
      toast.error(err instanceof Error ? err.message : '同步失败')
    }
  }

  const handleImportClick = () => {
    if (!jsonInput.trim()) {
      toast.error('请先粘贴词条 JSON')
      return
    }
    try {
      const count = onImportJson(jsonInput)
      toast.success(`成功导入 ${count} 条自定义词条，已立即渲染实时预览！`)
      setJsonInput('')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'JSON 解析失败')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-md dark:bg-black/60"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg-card relative z-10 max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                  词库自动同步与无限扩展中心
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                  当前内置 <strong className="text-slate-900 dark:text-zinc-200">{builtinCount}</strong> 条 + 已同步/导入{' '}
                  <strong className="text-indigo-600 dark:text-indigo-400">{extraCount}</strong> 条。所有新词条零改代码自动渲染 Before/After 预览。
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="lg-btn inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Section 1: Remote Registry URL */}
            <div className="lg-well mt-5 rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-zinc-200">
                <CloudDownload className="h-4 w-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                远程数据源自动拉取（支持 GitHub Raw / API / 本地 registry.json）
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-zinc-400">
                可配合项目内的 <code className="rounded bg-black/[0.06] px-1 py-0.5 dark:bg-white/[0.08]">scripts/auto-fetch-prompts.mjs</code> 定时抓取新动效写入远程 JSON，前端一键同步即自动上架。
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={remoteUrl}
                  onChange={(e) => setRemoteUrl(e.target.value)}
                  placeholder="/registry.json 或 https://raw.githubusercontent.com/.../registry.json"
                  className="lg-input flex-1 rounded-full px-3.5 py-2 font-mono text-xs text-slate-800 outline-none dark:text-zinc-200"
                />
                <button
                  type="button"
                  disabled={isSyncing}
                  onClick={handleSyncClick}
                  className="lg-btn-primary inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} strokeWidth={1.75} />
                  立即同步
                </button>
              </div>
              {lastSyncedAt && (
                <p className="mt-2 text-[10px] text-slate-500">上次同步时间：{lastSyncedAt}</p>
              )}
            </div>

            {/* Section 2: Custom JSON Import */}
            <div className="lg-well mt-4 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-zinc-200">
                  <Code2 className="h-4 w-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                  直接粘贴词条 JSON 立即预览
                </div>
                <button
                  type="button"
                  onClick={() => setJsonInput(SAMPLE_SCHEMA)}
                  className="text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  填入示例 JSON
                </button>
              </div>

              <textarea
                rows={5}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder="粘贴单个词条对象或包含 items 数组的 JSON..."
                className="lg-input mt-2.5 w-full rounded-2xl p-3 font-mono text-[11px] text-slate-800 outline-none dark:text-zinc-200"
              />

              <div className="mt-3 flex items-center justify-between gap-2">
                {extraCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      onResetExtra()
                      toast.success('已清空所有扩展词条')
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    清空已扩展词条
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={handleImportClick}
                  className="lg-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-800 dark:text-zinc-100"
                >
                  <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                  导入并实时渲染
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
