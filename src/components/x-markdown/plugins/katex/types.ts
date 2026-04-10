import type { KatexOptions } from 'katex'

export type KatexOption = {
  katexOptions?: KatexOptions
  replaceAlignStart?: boolean
}

export type Token = {
  text: string
  displayMode: boolean
}

export type Render = (token: Token) => string

export type ILevel = 'inline' | 'block'
