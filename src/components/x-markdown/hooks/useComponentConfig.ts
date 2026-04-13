/*
 * @Author: Xujianchen
 * @Date: 2026-04-10 10:05:45
 * @LastEditTime: 2026-04-13 21:37:57
 * @LastEditors: Xujianchen
 * @Description: 获取组件配置
 */
import type { 
  XComponentConfig,
  XComponentsConfig,
  ProviderProps
} from '@/components/x-markdown/types/context'
import { PROVIDER_CONTEXT_KEY } from '@/components/x-markdown/types/enum'

const defaultXComponentStyleConfig: XComponentConfig = {
  classNames: {},
  styles: {},
  className: '',
  style: {},
  shortcutKeys: {},
}

type MergeXComponentsConfig = XComponentsConfig
const useComponentConfig = <C extends keyof MergeXComponentsConfig>(
  component: C
): Required<MergeXComponentsConfig>[C] & XComponentConfig => {
  const xProviderContext = inject(PROVIDER_CONTEXT_KEY, {} as ProviderProps)

  return computed(() => {
    const config = unref(xProviderContext[component])
    return {
      ...defaultXComponentStyleConfig,
      ...xProviderContext,
      ...config,
    }
  }).value
}

export default useComponentConfig
