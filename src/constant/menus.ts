export default [
  {
    path: '/home',
    component: '/home',
    name: 'home',
    meta: {
      title: '首页',
      titleEn: 'Home',
      icon: 'desktop',
      iconType: 'svg',
      isAffix: true,
      showTitle: false,
      badge: {
        value: '待完成',
        type: 'warning',
      },
    },
    children: [],
  },
  {
    path: '/ai',
    component: '/ai',
    name: 'ai',
    meta: {
      title: 'AI对话',
      titleEn: 'AI Chat',
      icon: 'chat-bot',
      iconType: 'svg',
      isAffix: false,
      fullPage: false,
      iconSize: 20,
    },
    children: [],
  },
  {
    path: '/components',
    redirect: '/components/modal',
    name: 'components',
    meta: {
      title: '组件',
      titleEn: 'Components',
      icon: 'components',
      iconType: 'svg',
    },
    children: [
      {
        path: '/components/modal',
        name: 'components-modal',
        component: '/components/modal',
        meta: {
          title: '弹窗',
          titleEn: 'Modal',
          showTitle: false,
          icon: 'project',
          iconType: 'svg',
        },
      },
      {
        path: '/components/editor',
        name: 'components-editor',
        component: '/components/editor',
        meta: {
          title: '编辑器',
          titleEn: 'Editor',
          icon: 'edit',
          iconType: 'svg',
        },
      },
      {
        path: '/components/table',
        name: 'components-table',
        component: '/components/table',
        meta: {
          title: '表格',
          titleEn: 'Table',
          icon: 'table',
          iconType: 'svg',
          badge: {
            isDot: true,
          },
        },
      },
      {
        path: '/components/json-editor',
        name: 'components-json-editor',
        component: '/components/json-editor',
        meta: {
          title: 'json编辑器',
          titleEn: 'JSON Editor',
          icon: 'json',
          iconType: 'svg',
        },
      },
      {
        path: '/components/dropdown-modal',
        name: 'components-dropdown-modal',
        component: '/components/dropdown-modal',
        meta: {
          title: '下拉菜单弹窗',
          titleEn: 'Dropdown Modal',
          icon: 'down-circle',
          iconType: 'svg',
        },
      },
      {
        path: '/components/signature',
        name: 'components-signature',
        component: '/components/signature',
        meta: {
          title: '签名板',
          titleEn: 'Signature Pad',
          icon: 'signature',
          iconType: 'svg',
        },
      },
      {
        path: '/components/qrcode',
        name: 'components-qrcode',
        component: '/components/qrcode',
        meta: {
          title: '二维码',
          titleEn: 'QR Code',
          icon: 'qrcode',
          iconType: 'svg',
        },
      },
      {
        path: '/components/barcode',
        name: 'components-barcode',
        component: '/components/barcode',
        meta: {
          title: '条形码',
          titleEn: 'Barcode',
          icon: 'barcode',
          iconType: 'svg',
        },
      },
      {
        path: '/components/icon-select',
        name: 'components-icon-select',
        component: '/components/icon-select',
        meta: {
          title: '图标选择器',
          titleEn: 'Icon Select',
          icon: 'select',
          iconType: 'svg',
        },
      },
      {
        path: '/components/cropper',
        name: 'components-cropper',
        component: '/components/cropper',
        meta: {
          title: '图片裁剪',
          titleEn: 'Image Cropper',
          icon: 'cropper',
          iconType: 'svg',
        },
      },
      {
        path: '/components/upload',
        name: 'components-upload',
        component: '/components/upload',
        meta: {
          title: '上传',
          titleEn: 'Upload',
          icon: 'cloud-upload',
          iconType: 'svg',
        },
      },
      {
        path: '/components/slide-verify',
        name: 'components-slide-verify',
        component: '/components/slide-verify',
        meta: {
          title: '滑动验证',
          titleEn: 'slideVerify',
          icon: 'safety',
          iconType: 'svg',
        },
      },
      {
        path: '/components/context-menu',
        name: 'components-context-menu',
        component: '/components/context-menu',
        meta: {
          title: '右键菜单',
          titleEn: 'Context Menu',
          icon: 'context-menu',
          iconType: 'svg',
        },
      },
    ],
  },
  {
    path: '/feature',
    redirect: '/feature/print',
    name: 'feature',
    meta: {
      title: '功能演示',
      titleEn: 'Feature',
      icon: 'laptop',
      iconType: 'svg',
    },
    children: [
      {
        path: '/feature/print',
        name: 'feature-print',
        component: '/feature/print',
        meta: {
          title: '打印',
          titleEn: 'Print',
          icon: 'print',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/watermark',
        name: 'feature-watermark',
        component: '/feature/watermark',
        meta: {
          title: '水印',
          titleEn: 'Watermark',
          showTitle: false,
          icon: 'audit',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/pdf',
        name: 'feature-pdf',
        component: '/feature/pdf',
        meta: {
          title: 'pdf',
          titleEn: 'PDF',
          showTitle: false,
          icon: 'file-pdf',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/directives',
        name: 'feature-directives',
        component: '/feature/directives',
        meta: {
          title: '指令',
          titleEn: 'Directives',
          icon: 'flag',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/message',
        name: 'feature-message',
        component: '/feature/message',
        meta: {
          title: '消息提示',
          titleEn: 'Message Prompt',
          icon: 'message',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/zip',
        name: 'feature-zip',
        component: '/feature/zip',
        meta: {
          title: '导出zip',
          titleEn: 'Export Zip',
          icon: 'file-zip',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/draggable',
        name: 'feature-draggable',
        component: '/feature/draggable',
        meta: {
          title: '拖拽',
          titleEn: 'Drag',
          icon: 'drag',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/date',
        name: 'feature-date',
        component: '/feature/date',
        meta: {
          title: '时间/日期相关操作',
          titleEn: 'Date/Time Operations',
          icon: 'field-time',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/step-form',
        name: 'feature-step-form',
        component: '/feature/step-form',
        meta: {
          title: '分步表单',
          titleEn: 'Step Form',
          icon: 'container',
          iconType: 'svg',
        },
      },
      {
        path: '/feature/color-transform',
        name: 'feature-color-transform',
        component: '/feature/color-transform',
        meta: {
          title: '颜色转换',
          titleEn: 'Color Transform',
          icon: 'bg-colors',
          iconType: 'svg',
        },
      },
    ],
  },
  {
    path: '/form',
    redirect: '/form/base',
    name: 'form',
    meta: {
      title: '动态表单',
      titleEn: 'Form',
      icon: 'form',
      iconType: 'svg',
      badge: {
        value: 'beta',
      },
    },
    children: [
      {
        path: '/form/base',
        name: 'form-base',
        component: '/form/base',
        meta: {
          title: '基本使用',
          titleEn: 'Basic Form',
        },
      },
      {
        path: '/form/dynamic',
        name: 'form-dynamic',
        component: '/form/dynamic',
        meta: {
          title: '动态表单',
          titleEn: 'Dynamic Form',
        },
      },
    ],
  },
  {
    path: '/system',
    redirect: '/system/modal',
    name: 'system',
    meta: {
      title: '系统管理',
      titleEn: 'System Management',
      icon: 'control',
      iconType: 'svg',
      badge: {
        isDot: true,
      },
    },
    children: [
      {
        path: '/system/log',
        name: 'system-log',
        component: '/system/log',
        meta: {
          title: '系统日志',
          titleEn: 'System Log',
        },
      },
      {
        path: '/system/menu',
        name: 'system-menu',
        component: '/system/menu',
        meta: {
          title: '菜单管理',
          titleEn: 'Menu Management',
        },
      },
      {
        path: '/system/logDetail',
        name: 'system-logDetail',
        component: '/system/log/detail',
        meta: {
          title: '日志详情',
          titleEn: 'Log Detail',
          isKeepAlive: true,
          showTitle: false,
          hidden: true,
        },
      },
      {
        path: '/system/users',
        name: 'system-users',
        component: '/system/users',
        meta: {
          title: '用户管理',
          titleEn: 'User Management',
          icon: 'user',
          iconType: 'svg',
          showTitle: false,
        },
      },
    ],
  },
  {
    path: '/link',
    redirect: '/link/bilibili',
    name: 'link',
    meta: {
      title: '链接',
      titleEn: 'Link',
      icon: 'Link',
    },
    children: [
      {
        name: 'bilibili',
        path: '/link/bilibili',
        meta: {
          icon: 'bilibili',
          iconType: 'svg',
          title: '哔哩哔哩(内嵌)',
          titleEn: 'Bilibili Embed',
          type: 'iframe',
          isKeepAlive: true,
          url: 'https://bilibili.com',
        },
      },
      {
        name: 'vue',
        path: '/link/vue',
        meta: {
          icon: 'vue',
          iconType: 'svg',
          title: 'vue文档(外部)',
          titleEn: 'Vue Docs',
          type: 'link',
          url: 'https://cn.vuejs.org',
        },
      },
    ],
  },
  {
    path: '/excel',
    redirect: '/excel/exportExcel',
    name: 'excel',
    meta: {
      title: 'excel',
      titleEn: 'Excel',
      icon: 'excel',
      iconType: 'svg',
      iconSize: 15,
      badge: {
        value: '新',
        color: '#626aef',
      },
    },
    children: [
      {
        path: '/excel/export-excel',
        name: 'excel-export-excel',
        component: '/excel/export-excel',
        meta: {
          title: '导出excel',
          titleEn: 'Export Excel',
        },
      },
      {
        path: '/excel/export-tree-table',
        name: 'excel-export-tree-table',
        component: '/excel/export-tree-table',
        meta: {
          title: '导出树形表格',
          titleEn: 'Export Tree Table',
        },
      },
      {
        path: '/excel/export-complex-table',
        name: 'excel-export-complex-table',
        component: '/excel/export-complex-table',
        meta: {
          title: '导出复杂表格',
          titleEn: 'Export Complex Table',
        },
      },
      {
        path: '/excel/upload-excel',
        name: 'excel-upload-excel',
        component: '/excel/upload-excel',
        meta: {
          title: '上传excel',
          titleEn: 'Upload Excel',
        },
      },
    ],
  },
  {
    path: '/logic-flow',
    component: '/logic-flow',
    name: 'logic-flow',
    meta: {
      title: '流程图',
      titleEn: 'Logic Flow',
      icon: 'merge',
      iconType: 'svg',
      badge: {
        value: '新增',
        type: 'success',
      },
    },
    children: [],
  },
  {
    path: '/mind-map',
    component: '/mind-map',
    name: 'mind-map',
    meta: {
      title: '思维导图',
      titleEn: 'Mind Map',
      icon: 'partition',
      iconType: 'svg',
      badge: {
        value: '导图',
        type: 'primary',
        badgeStyle: {
          background: 'linear-gradient(#e66465, #9198e5)',
          borderRadius: 0,
        },
      },
    },
    children: [],
  },
  {
    path: '/nesting',
    redirect: '/nesting/router1',
    name: 'nesting',
    meta: {
      title: '嵌套路由',
      titleEn: 'Nesting Router',
      icon: 'nesting',
      iconType: 'svg',
    },
    children: [
      {
        path: '/nesting/router',
        name: 'nesting-router',
        component: '/nesting/router',
        meta: {
          title: '嵌套路由',
          titleEn: 'Nesting Router',
        },
        children: [
          {
            path: '/nesting/router/router1',
            name: 'nesting/router-router1',
            component: '/nesting/router/router1',
            meta: {
              title: '嵌套路由1',
              titleEn: 'Nesting Router 1',
            },
          },
          {
            path: '/nesting/router/router2',
            name: 'nesting/router-router2',
            component: '/nesting/router/router2',
            meta: {
              title: '嵌套路由2',
              titleEn: 'Nesting Router 2',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/abnormal',
    redirect: '/abnormal/403',
    name: 'abnormal',
    meta: {
      title: '异常页面',
      titleEn: 'Abnormal Pages',
      icon: 'exception',
      iconType: 'svg',
    },
    children: [
      {
        path: '/abnormal/403',
        name: 'abnormal-403',
        component: '/abnormal/403',
        meta: {
          title: '403',
          titleEn: '403',
          showTitle: false,
        },
      },
      {
        path: '/abnormal/404',
        name: 'abnormal-404',
        component: '/abnormal/404',
        meta: {
          title: '404',
          titleEn: '404',
          showTitle: false,
        },
      },
      {
        path: '/abnormal/500',
        name: 'abnormal-500',
        component: '/abnormal/500',
        meta: {
          title: '500',
          titleEn: '500',
          showTitle: false,
        },
      },
    ],
  },
  {
    path: '/full-page',
    component: '/full-page',
    name: 'full-page',
    meta: {
      title: '全屏页面',
      titleEn: 'Full Screen Page',
      icon: 'FullScreen',
      fullPage: true,
    },
  },
  {
    path: '/about',
    component: '/about',
    name: 'about',
    meta: {
      title: '关于项目',
      titleEn: 'About',
      icon: 'Warning',
    },
  },
  {
    path: '/overflow',
    redirect: '/overflow/menu',
    name: 'overflow',
    meta: {
      title: '目录超出显示tooltip文字提示哈哈哈哈哈',
      titleEn: 'Overflow Tooltip Title Example Example Example',
      icon: 'smile',
      iconType: 'svg',
    },
    children: [
      {
        path: '/overflow/menu',
        name: 'overflow-menu',
        component: '/overflow/menu',
        meta: {
          title: '目录超出显示tooltip文字提示哦哦哦哦哦',
          titleEn: 'Overflow Tooltip Title Example Example Example',
        },
      },
    ],
  },
]
