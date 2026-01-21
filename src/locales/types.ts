import type { SupportLanguagesType } from '@/stores/interface/config'

export type ImportLocaleFn = () => Promise<{ default: Record<string, string> }>

export type LoadMessageFn = (
  lang: SupportLanguagesType
) => Promise<Record<string, string> | undefined>

export type LocaleOptions = {
  lang?: SupportLanguagesType
  loadMessages?: LoadMessageFn
  missingWarn?: boolean
}

export interface LocaleModule {
  default: Record<string, any>
  [key: string]: any
}
