import { IconTypeMap } from '@/constant'

export const defaultProps = {
  width: 250,
  height: 40,
  text: '拖动滑块完成验证',
  successText: '验证通过',
  background: 'var(--app-hover-bg-color)',
  progressBg: 'var(--el-color-success)',
  completedBg: 'var(--el-color-success)',
  circle: false,
  radius: 'var(--el-border-radius-base)',
  handlerBg: 'var(--app-bg-white)',
  textSize: '14px',
  textColor: 'var(--el-text-color-primary)',
  handlerIcon: 'd-arrow-right',
  successIcon: 'Check',
  handlerIconType: IconTypeMap.ElIcon,
  successIconType: IconTypeMap.ElIcon,
}

export const defaultImgProps = {
  ...defaultProps,
  barWidth: 70,
  barHeight: 40,
  barRadius: 2,
  showRefresh: true,
  showTips: true,
  successTip: '验证通过',
  failTip: '验证未通过，请重试',
  refreshIcon: 'Refresh',
  diffWidth: 10,
}

export const defaultNotchProps = {
  ...defaultProps,
  barWidth: 40,
  barRadius: 8,
  showRefresh: true,
  showTips: true,
  refreshIcon: 'Refresh',
  successTip: '验证通过，超过80%用户',
  failTip: '验证未通过，拖动滑块将悬浮图像正确合并',
  diffWidth: 20,
}

export const defaultRotateProps = {
  ...defaultProps,
  showTips: true,
  successTip: '验证通过',
  failTip: '验证失败',
  diffDegree: 10,
  minDegree: 90,
  maxDegree: 270,
}
