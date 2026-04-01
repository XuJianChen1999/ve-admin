import type { ThemeType } from '@/stores/types/config'
import type { BaseMarkdownProps } from './index'

/* props */
export interface CodeProps extends BaseMarkdownProps {
  enableLineNumbers?: boolean // 是否显示行号
  codeConfig?: Record<string, any> // 代码块配置
}

/* emits */
export interface CodeEmits {
  (e: 'theme-change', value: ThemeType): void
  (e: 'copy', value: string): void
}
