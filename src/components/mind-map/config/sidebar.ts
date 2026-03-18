// 字体
export const fontFamilyList = [
  { label: '宋体', value: '宋体, SimSun, Songti SC' },
  { label: '微软雅黑', value: '微软雅黑, Microsoft YaHei' },
  { label: '楷体', value: '楷体, 楷体_GB2312, SimKai, STKaiti' },
  { label: '黑体', value: '黑体, SimHei, Heiti SC' },
  { label: '隶书', value: '隶书, SimLi' },
  { label: 'Andale Mono', value: 'andale mono' },
  { label: 'Arial', value: 'arial, helvetica, sans-serif' },
  { label: 'arialBlack', value: 'arial black, avant garde' },
  { label: 'Comic Sans Ms', value: 'comic sans ms' },
  { label: 'Impact', value: 'impact, chicago' },
  { label: 'Times New Roman', value: 'times new roman' },
  { label: 'Sans-Serif', value: 'sans-serif' },
  { label: 'serif', value: 'serif' },
]

// 字体大小
export const fontSizeList = [10, 12, 16, 18, 24, 32, 48].map((item) => ({
  label: item + 'px',
  value: item,
}))

// 行高
export const lineHeightList = [1, 1.5, 2, 2.5, 3].map((item) => ({
  label: item + '倍',
  value: item,
}))

// 通用颜色
export const colorList = [
  '#4D4D4D',
  '#999999',
  '#FFFFFF',
  '#F44E3B',
  '#FE9200',
  '#FCDC00',
  '#DBDF00',
  '#A4DD00',
  '#68CCCA',
  '#73D8FF',
  '#AEA1FF',
  '#FDA1FF',
  '#333333',
  '#808080',
  '#cccccc',
  '#D33115',
  '#E27300',
  '#FCC400',
  '#B0BC00',
  '#68BC00',
  '#16A5A5',
  '#009CE0',
  '#7B64FF',
  '#FA28FF',
  '#000000',
  '#666666',
  '#B3B3B3',
  '#9F0500',
  '#C45100',
  '#FB9E00',
  '#808900',
  '#194D33',
  '#0C797D',
  '#0062B1',
  '#653294',
  '#AB149E',
  'transparent',
]

// 边框样式
export const borderDashedList = [
  { label: '实线', value: 'none' },
  { label: '虚线1', value: '5,5' },
  { label: '虚线2', value: '10,10' },
  { label: '虚线3', value: '20,10,5,5,5,10' },
  { label: '虚线4', value: '5, 5, 1, 5' },
  { label: '虚线5', value: '15, 10, 5, 10, 15' },
  { label: '虚线6', value: '1, 5' },
]

// 边框宽度
export const borderWidthList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => ({
  label: `${item}px`,
  value: item,
}))

// 圆角
export const borderRadiusList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => ({
  label: `${item}px`,
  value: item,
}))

// 渐变
export const gradientList = [
  { label: '从左到右', value: 'to right' },
  { label: '从右到左', value: 'to left' },
  { label: '从上到下', value: 'to bottom' },
  { label: '从下到上', value: 'to top' },
  { label: '从左上到右下', value: 'to bottom right' },
  { label: '从左下到右上', value: 'to top right' },
  { label: '从右上到左下', value: 'to bottom left' },
  { label: '从右下到左上', value: 'to top left' },
]

// 形状
export const shapeListMap = {
  rectangle: 'M 4 12 L 4 3 L 56 3 L 56 21 L 4 21 L 4 12 Z',
  diamond: 'M 4 12 L 30 3 L 56 12 L 30 21 L 4 12 Z',
  parallelogram: 'M 10 3 L 56 3 L 50 21 L 4 21 L 10 3 Z',
  roundedRectangle: 'M 13 3 L 47 3 A 9 9 0, 0 1 47 21 L 13 21 A 9 9 0, 0 1 13 3 Z',
  octagonalRectangle: 'M 4 12 L 4 9 L 10 3 L 50 3 L 56 9 L 56 15 L 50 21 L 10 21 L 4 15 L 4 12 Z',
  outerTriangularRectangle: 'M 4 12 L 10 3 L 50 3 L 56 12 L 50 21 L 10 21 L 4 12 Z',
  innerTriangularRectangle: 'M 10 12 L 4 3 L 56 3 L 50 12 L 56 21 L 4 21 L 10 12 Z',
  ellipse: 'M 4 12 A 26 9 0, 1, 0 30 3 A 26 9 0, 0, 0 4 12 Z',
  circle: 'M 21 12 A 9 9 0, 1, 0 30 3 A 9 9 0, 0, 0 21 12 Z',
}

export const shapeList = [
  { label: '矩形', value: 'rectangle' },
  { label: '菱形', value: 'diamond' },
  { label: '平行四边形', value: 'parallelogram' },
  { label: '圆角矩形', value: 'roundedRectangle' },
  { label: '八角矩形', value: 'octagonalRectangle' },
  { label: '外三角矩形', value: 'outerTriangularRectangle' },
  { label: '内三角矩形', value: 'innerTriangularRectangle' },
  { label: '椭圆', value: 'ellipse' },
  { label: '圆', value: 'circle' },
]

// 图片重复方式
export const backgroundRepeatList = [
  { label: '不重复', value: 'no-repeat' },
  { label: '重复', value: 'repeat' },
  { label: '水平方向重复', value: 'repeat-x' },
  { label: '垂直方向重复', value: 'repeat-y' },
]

// 背景图片定位
export const backgroundPositionList = [
  { label: '默认', value: '0% 0%' },
  { label: '左上', value: 'left top' },
  { label: '左中', value: 'left center' },
  { label: '左下', value: 'left bottom' },
  { label: '右上', value: 'right top' },
  { label: '右中', value: 'right center' },
  { label: '右下', value: 'right bottom' },
  { label: '中上', value: 'center top' },
  { label: '居中', value: 'center center' },
  { label: '中下', value: 'center bottom' },
]

// 背景图片大小
export const backgroundSizeList = [
  { label: '自动', value: 'auto' },
  { label: '覆盖', value: 'cover' },
  { label: '保持', value: 'contain' },
]

// 线宽
export const lineWidthList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => ({
  label: `${item}px`,
  value: item,
}))

// 连线风格
export const lineStyleList = [
  { name: '直线', value: 'straight' },
  { name: '曲线', value: 'curve' },
  { name: '直连', value: 'direct' },
]

export const lineStyleMap = {
  straight: `<svg width="60" height="26"><path d="M18,14L30,14L30,5L42,5" fill="none" stroke="#000" stroke-width="2"></path><path d="M18,14L30,14L30,23L42,23" fill="none" stroke="#000" stroke-width="2"></path></svg>`,
  curve: `<svg width="60" height="26"><path d="M18,14L30,14A12,-9 0 0 1 42,5" fill="none" stroke="#000" stroke-width="2"></path><path d="M18,14L30,14A12,9 0 0 0 42,23" fill="none" stroke="#000" stroke-width="2"></path></svg>`,
  direct: `<svg width="60" height="26"><path d="M18,14L30,14L42,5" fill="none" stroke="#000" stroke-width="2"></path><path d="M18,14L30,14L42,23" fill="none" stroke="#000" stroke-width="2"></path></svg>`,
}

// 快捷键列表
export const shortcutKeyList = [
  {
    type: '节点操作',
    list: [
      {
        icon: 'format-painter',
        name: '插入下级节点',
        value: 'Tab',
      },
      {
        icon: 'control',
        name: '插入同级节点',
        value: 'Enter',
      },
      {
        icon: 'fork',
        name: '插入父节点',
        value: 'Shift + Tab',
      },
      {
        icon: 'arrow-up',
        name: '上移节点',
        value: 'Ctrl + ↑',
      },
      {
        icon: 'arrow-down',
        name: '下移节点',
        value: 'Ctrl + ↓',
      },
      {
        icon: 'profile',
        name: '插入概要',
        value: 'Ctrl + G',
      },
      {
        icon: 'plus-circle',
        name: '展开/收起节点',
        value: '/',
      },
      {
        icon: 'delete',
        name: '删除节点',
        value: 'Delete | Backspace',
      },
      {
        icon: 'delete',
        name: '删除当前节点',
        value: 'Shift + Backspace',
      },
      {
        icon: 'copy',
        name: '复制节点',
        value: 'Ctrl + C',
      },
      {
        icon: 'scissor',
        name: '剪切节点',
        value: 'Ctrl + X',
      },
      {
        icon: 'snippets',
        name: '粘贴节点',
        value: 'Ctrl + V',
      },
      {
        icon: 'edit',
        name: '编辑节点',
        value: 'F2',
      },
      {
        icon: 'enter',
        name: '文本换行',
        value: 'Shift + Enter',
      },
      {
        icon: 'next',
        name: '回退',
        value: 'Ctrl + Z',
      },
      {
        icon: 'prev',
        name: '前进',
        value: 'Ctrl + Y',
      },
      {
        icon: 'check-circle',
        name: '全选',
        value: 'Ctrl + A',
      },
      {
        icon: 'check-circle',
        name: '多选',
        value: '右键 / Ctrl + 左键',
      },
      {
        icon: 'layout',
        name: '一键整理布局',
        value: 'Ctrl + L',
      },
      {
        icon: 'search',
        name: '搜索',
        value: 'Ctrl + F',
      },
    ],
  },
  {
    type: '画布操作',
    list: [
      {
        icon: 'zoom-in',
        name: '放大',
        value: 'Ctrl + +',
      },
      {
        icon: 'zoom-out',
        name: '缩小',
        value: 'Ctrl + -',
      },
      {
        icon: 'zoom-in',
        name: '放大/缩小',
        value: 'Ctrl + 鼠标滚动',
      },
      {
        icon: 'rollback',
        name: '回到根节点',
        value: 'Ctrl + Enter',
      },
      {
        icon: 'retweet',
        name: '适应画布',
        value: 'Ctrl + i',
      },
    ],
  },
]
