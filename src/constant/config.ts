import { STORAGE_CONFIG } from '@/constant/storage'
import { Themes, Layouts, SupportLanguages, TransitionName } from '@/constant'
import { getStorage } from '@/utils/storage'
import { getBrowserLang } from '@/utils/utils'
import type { BaseConfigState } from '@/stores/types/config'

export const DefaultConfig: BaseConfigState = {
  primaryColor: '#0d53ff',
  theme: Themes.Light,
  size: 'default',
  lang: getStorage(STORAGE_CONFIG)?.lang || getBrowserLang() || SupportLanguages.Zh,
  transitionName: TransitionName.SlideRight,
  layout: Layouts.Default,
  asideWidth: 210,
  maxMessageCount: 30,
  componentRadius: 8,
  accordionMode: true,
  contentFullScreen: false,
  collapsed: false,
  isWeakMode: false,
  isGreyMode: false,
  footerVisible: false,
  tabsViewVisible: true,
  breadcrumbVisible: true,
  isBlur: false,
  isDarkAside: false,
}
