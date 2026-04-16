/*
 * @Author: Xujianchen
 * @Date: 2026-04-16 08:47:43
 * @LastEditTime: 2026-04-16 09:48:45
 * @LastEditors: Xujianchen
 * @Description: x-markdown流式渲染的骨架屏组件
 */
import type { CSSProperties } from 'vue'
import type { SkeletonItemProps } from 'element-plus'
import { ElSkeleton, ElSkeletonItem } from 'element-plus'

const style = {
  backgroundColor: 'var(--skeleton-bg-color)',
  display: 'inline-block',
}

interface SkeletonOptions {
  variant: SkeletonItemProps['variant']
  rows?: number
  style?: CSSProperties
}

const createSkeleton = (options: SkeletonOptions) => ({
  render() {
    const { variant, rows, style: itemStyle } = options
    return h('div', { style }, [
      h(
        ElSkeleton,
        { rows, animated: true },
        {
          template: () =>
            h(ElSkeletonItem, {
              variant,
              animated: true,
              style: itemStyle,
            }),
        }
      ),
    ])
  },
})

/** 图片骨架屏 */
export const imageSkeleton = createSkeleton({
  variant: 'image',
  style: { width: '100px', height: '100px' },
})

/** 链接骨架屏 */
export const linkSkeleton = createSkeleton({
  variant: 'text',
  rows: 1,
  style: { width: '120px' },
})

/** 表格骨架屏 */
export const tableSkeleton = createSkeleton({
  variant: 'caption',
  style: { width: '200px', height: '200px' },
})
