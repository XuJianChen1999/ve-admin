/**
 * @description 自动透传组件实例的所有属性与方法，直接使用函数ref和new Proxy已经
 * @param exposeObj 已经定义好的 defineExpose 对象
 * @param targetRef 想要透传的子组件 ref (如elDialogRef)
 */
// FIXME: 使用defineExpose(new Proxy) Vue 不会把它当成“普通对象”来用，setup时已经定死。而动态ref在新版本中返回值已变更
const useAutoExpose = (exposeObj: Record<string, any>, targetRef: Ref<any>): void => {
  onMounted(() => {
    const instance = targetRef.value
    if (!instance) return

    const methodsMap: Record<string, any> = {}
    const proto = Object.getPrototypeOf(instance)
    const allKeys = [...Object.keys(instance), ...Object.getOwnPropertyNames(proto)]
    allKeys.forEach((key) => {
      if (key.startsWith('_') || key.startsWith('$') || key in exposeObj) return

      try {
        const descriptor =
          Object.getOwnPropertyDescriptor(instance, key) ||
          Object.getOwnPropertyDescriptor(proto, key)

        if (typeof instance[key] === 'function') {
          // 确保原生方法可用
          methodsMap[key] = instance[key].bind(instance)
        } else if (descriptor && descriptor.get) {
          // 处理 Getter 属性
          Object.defineProperty(methodsMap, key, {
            get: () => instance[key],
            enumerable: true,
          })
        } else {
          // 普通属性值
          methodsMap[key] = instance[key]
        }
      } catch (error) {
        console.error(error)
      }
    })

    Object.assign(exposeObj, methodsMap)
  })
}

export default useAutoExpose
