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
  component: C,
): Required<MergeXComponentsConfig>[C] & XComponentConfig => {
  const xProviderContext = inject(XProviderContextKey, {} as any)

  return computed(() => ({
    ...defaultXComponentStyleConfig,
    ...xProviderContext[component],
  })).value
}

export default useComponentConfig
