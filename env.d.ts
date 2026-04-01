declare module 'virtual:svg-icons-register' {
  const component: any
  export default component
}

declare module 'simple-mind-map/src/plugins/*.js' {
  const content: any
  export default content
}

declare module '@iktakahiro/markdown-it-katex' {
  import type MarkdownIt from 'markdown-it'

  const plugin: (md: MarkdownIt, options?: any) => void
  export default plugin
}

declare module 'simple-mind-map'

declare module 'simple-mind-map/src/*'

declare module 'simple-mind-map/src/constants/*'

declare module 'simple-mind-map-plugin-themes'

declare module 'simple-mind-map-plugin-themes/*'
