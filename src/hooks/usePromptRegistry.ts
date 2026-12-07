import { useCallback, useEffect, useMemo, useState } from 'react'
import { BUILTIN_PROMPTS } from '../data'
import type { PromptItem, RemoteRegistryPayload } from '../types/prompt'

const REMOTE_ITEMS_KEY = 'vibe-prompt-remote-items-v1'
const REMOTE_URL_KEY = 'vibe-prompt-remote-url-v1'
const LAST_SYNC_KEY = 'vibe-prompt-last-sync-v1'

const DEFAULT_REGISTRY_URL = '/registry.json'

function validatePromptItem(raw: unknown): raw is PromptItem {
  if (!raw || typeof raw !== 'object') return false
  const item = raw as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.enName === 'string' &&
    typeof item.category === 'string' &&
    typeof item.prompt === 'string' &&
    typeof item.beforeHtml === 'string' &&
    typeof item.afterHtml === 'string' &&
    typeof item.previewCode === 'string'
  )
}

export function usePromptRegistry() {
  const [remoteUrl, setRemoteUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(REMOTE_URL_KEY) || DEFAULT_REGISTRY_URL
    } catch {
      return DEFAULT_REGISTRY_URL
    }
  })

  const [extraItems, setExtraItems] = useState<PromptItem[]>(() => {
    try {
      const raw = localStorage.getItem(REMOTE_ITEMS_KEY)
      return raw ? (JSON.parse(raw) as PromptItem[]) : []
    } catch {
      return []
    }
  })

  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LAST_SYNC_KEY)
    } catch {
      return null
    }
  })

  const [isSyncing, setIsSyncing] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(REMOTE_ITEMS_KEY, JSON.stringify(extraItems))
    } catch {
      // ignore
    }
  }, [extraItems])

  const allPrompts = useMemo(() => {
    const map = new Map<string, PromptItem>()
    for (const item of BUILTIN_PROMPTS) {
      map.set(item.id, item)
    }
    for (const item of extraItems) {
      map.set(item.id, item)
    }
    return Array.from(map.values())
  }, [extraItems])

  const syncFromUrl = useCallback(
    async (urlToFetch?: string): Promise<{ added: number; totalRemote: number }> => {
      const targetUrl = (urlToFetch ?? remoteUrl).trim()
      if (!targetUrl) {
        throw new Error('请输入有效的词库 JSON 地址')
      }
      setIsSyncing(true)
      try {
        const res = await fetch(targetUrl, { cache: 'no-store' })
        if (!res.ok) {
          throw new Error(`请求失败（HTTP ${res.status}）`)
        }
        const data = (await res.json()) as RemoteRegistryPayload | PromptItem[]
        const rawList = Array.isArray(data) ? data : data.items
        if (!Array.isArray(rawList)) {
          throw new Error('JSON 格式不符合词库协议（缺少 items 数组）')
        }
        const valid = rawList
          .filter(validatePromptItem)
          .map((item) => ({ ...item, source: 'remote' as const }))

        const existingIds = new Set(allPrompts.map((p) => p.id))
        const newlyAdded = valid.filter((p) => !existingIds.has(p.id)).length

        setExtraItems((prev) => {
          const map = new Map<string, PromptItem>()
          prev.filter((p) => p.source === 'custom').forEach((p) => map.set(p.id, p))
          valid.forEach((p) => map.set(p.id, p))
          return Array.from(map.values())
        })

        setRemoteUrl(targetUrl)
        const now = new Date().toLocaleString('zh-CN', { hour12: false })
        setLastSyncedAt(now)
        try {
          localStorage.setItem(REMOTE_URL_KEY, targetUrl)
          localStorage.setItem(LAST_SYNC_KEY, now)
        } catch {
          // ignore
        }

        return { added: newlyAdded, totalRemote: valid.length }
      } finally {
        setIsSyncing(false)
      }
    },
    [remoteUrl, allPrompts]
  )

  const importCustomJson = useCallback((jsonText: string): number => {
    const parsed = JSON.parse(jsonText) as RemoteRegistryPayload | PromptItem | PromptItem[]
    const list = Array.isArray(parsed)
      ? parsed
      : 'items' in parsed && Array.isArray(parsed.items)
        ? parsed.items
        : [parsed]

    const valid = list
      .filter(validatePromptItem)
      .map((item) => ({ ...item, source: 'custom' as const }))

    if (valid.length === 0) {
      throw new Error('未识别到合法的词条，请检查 JSON 字段是否完整')
    }

    setExtraItems((prev) => {
      const map = new Map<string, PromptItem>()
      prev.forEach((p) => map.set(p.id, p))
      valid.forEach((p) => map.set(p.id, p))
      return Array.from(map.values())
    })
    return valid.length
  }, [])

  const resetExtraItems = useCallback(() => {
    setExtraItems([])
  }, [])

  return {
    allPrompts,
    builtinCount: BUILTIN_PROMPTS.length,
    extraCount: extraItems.length,
    remoteUrl,
    setRemoteUrl,
    lastSyncedAt,
    isSyncing,
    syncFromUrl,
    importCustomJson,
    resetExtraItems,
  }
}
