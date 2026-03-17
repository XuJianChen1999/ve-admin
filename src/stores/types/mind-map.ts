export interface MindMapLocalConfig {
  isZenMode: boolean // 是否是禅模式
  openNodeRichText: boolean // 是否开启节点富文本
  useLeftKeySelectionRightKeyDrag: boolean // 鼠标行为
  isShowScrollbar: boolean // 是否显示滚动条
   enableNodeRichText: boolean // 是否开启节点富文本
}

export interface MindMapState {
  mindMapData: Record<string, any> | null // 思维导图数据
  isHandleLocalFile: Ref<boolean> // 是否处理本地文件
  isOutlineEdit: Ref<boolean> // 是否是大纲编辑模式
  isReadonly: Ref<boolean> // 是否只读模式
  isDark: Ref<boolean> // 是否是深色模式
  activeSidebar: Ref<string> // 当前显示的侧边栏
  localConfig: Ref<MindMapLocalConfig> // 本地配置
  setMindMapData: (data: Record<string, any> | null) => void
  setIsHandleLocalFile: (isHandle: boolean) => void
  setIsOutlineEdit: (isEdit: boolean) => void
  setIsReadonly: (readonlyMode: boolean) => void
  setActiveSidebar: (sidebar: string) => void
  setLocalConfig: (config: MindMapLocalConfig) => void
  setIsDark: (darkMode: boolean) => void
  getZIndex: () => number
}
