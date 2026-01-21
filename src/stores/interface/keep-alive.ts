export interface KeepAliveState {
  routeVisible: Ref<boolean>
  keepAliveList: Ref<string[]>
  addKeepAlive: (componentName: string) => void
  setKeepAlive: (components: string[]) => void
  removeKeepAlive: (componentName: string) => void
  clearKeepAlive: () => void
  setRouteShow: (show: boolean) => void
}
