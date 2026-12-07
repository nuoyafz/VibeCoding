import { MOTION_PROMPTS } from './prompts-motion'
import { MICRO_PROMPTS } from './prompts-micro'
import { VISUAL_PROMPTS } from './prompts-visual'
import { ATMOSPHERE_PROMPTS } from './prompts-atmosphere'
import { TYPOGRAPHY_PROMPTS } from './prompts-typography'
import type { PromptItem } from '../types/prompt'

export const BUILTIN_PROMPTS: PromptItem[] = [
  ...MOTION_PROMPTS,
  ...MICRO_PROMPTS,
  ...VISUAL_PROMPTS,
  ...ATMOSPHERE_PROMPTS,
  ...TYPOGRAPHY_PROMPTS,
].map((item) => ({ ...item, source: 'builtin' as const }))

export { PROMPT_TEMPLATES } from './templates'
