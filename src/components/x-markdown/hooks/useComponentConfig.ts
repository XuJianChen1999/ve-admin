/*
 * @Author: Xujianchen
 * @Date: 2026-04-10 10:05:45
 * @LastEditTime: 2026-04-13 16:18:54
 * @LastEditors: Xujianchen
 * @Description: 获取组件配置
 */
import {
  type XComponentConfig,
  type XComponentsConfig,
} from '@/components/x-markdown/interface/context'
import { XProviderContextKey } from '@/components/x-markdown/components/provider/context'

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
  const xProviderContext = inject(XProviderContextKey, {} as any)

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
