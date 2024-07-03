/**
 * @description 获取用户浏览器版本及系统信息
 * @param {string='zh-cn' | 'en'} lang 返回中文的信息还是英文的
 * @returns {object} 返回浏览器版本及系统信息
 */
export default function getBrowserInfo(lang = 'zh-cn') {
  const ua = navigator.userAgent.toLowerCase()
  const getUa = (regexp) => regexp.test(ua)
  const getVersion = (regexp) =>
    ua
      .match(regexp)
      ?.toString()
      .replace(/[^0-9|_.]/g, '')
      .replace(/_/g, '.')
  // 系统
  const system =
    new Map([
      [getUa(/windows|win32|win64|wow32|wow64/g), 'windows'], // windows系统
      [getUa(/macintosh|macintel/g), 'macos'], // macos系统
      [getUa(/x11/g), 'linux'], // linux系统
      [getUa(/android|adr/g), 'android'], // android系统
      [getUa(/ios|iphone|ipad|ipod|iwatch/g), 'ios'], // ios系统
    ]).get(true) || 'unknow'

  // 系统版本
  const systemVs =
    new Map([
      [
        'windows',
        new Map([
          [getUa(/windows nt 5.0|windows 2000/g), '2000'],
          [getUa(/windows nt 5.1|windows xp/g), 'xp'],
          [getUa(/windows nt 5.2|windows 2003/g), '2003'],
          [getUa(/windows nt 6.0|windows vista/g), 'vista'],
          [getUa(/windows nt 6.1|windows 7/g), '7'],
          [getUa(/windows nt 6.2|windows 8/g), '8'],
          [getUa(/windows nt 6.3|windows 8.1/g), '8.1'],
          [getUa(/windows nt 10.0|windows 10/g), '10'],
        ]).get(true),
      ],
      ['macos', getVersion(/os x [\d._]+/g)],
      ['android', getVersion(/android [\d._]+/g)],
      ['ios', getVersion(/os [\d._]+/g)],
    ]).get(system) || 'unknow'

  // 平台: PC端 | 移动端
  let platform = 'unknow'
  if (['windows', 'macos', 'linux'].includes(system)) {
    platform = 'PC'
  } else if (['android', 'ios'].includes(system) || getUa(/mobile/g)) {
    platform = 'mobile'
  }

  // 内核和载体
  const [engine = 'unknow', supporter = 'unknow'] = new Map([
    [
      getUa(/applewebkit/g),
      [
        'webkit',
        new Map([
          // webkit内核
          [getUa(/safari/g), 'safari'],
          [getUa(/chrome/g), 'chrome'],
          [getUa(/opr/g), 'opera'],
          [getUa(/edge/g), 'edge'],
        ]).get(true),
      ] || 'unknow',
    ], // [webkit内核, xxx浏览器]
    [getUa(/gecko/g) && getUa(/firefox/g), ['gecko', 'firefox']], // [gecko内核,firefox浏览器]
    [getUa(/presto/g), ['presto', 'opera']], // [presto内核,opera浏览器]
    [getUa(/trident|compatible|msie/g), ['trident', 'iexplore']], // [trident内核,iexplore浏览器]
  ]).get(true) || ['unknow', 'unknow']

  // 内核版本
  const engineVs =
    new Map([
      ['webkit', getVersion(/applewebkit\/[\d._]+/g)],
      ['gecko', getVersion(/gecko\/[\d._]+/g)],
      ['presto', getVersion(/presto\/[\d._]+/g)],
      ['trident', getVersion(/trident\/[\d._]+/g)],
    ]).get(engine) || 'unknow'

  // 载体版本
  const supporterVs =
    new Map([
      ['firefox', getVersion(/firefox\/[\d._]+/g)],
      ['opera', getVersion(/opr\/[\d._]+/g)],
      ['iexplore', getVersion(/(msie [\d._]+)|(rv:[\d._]+)/g)],
      ['edge', getVersion(/edge\/[\d._]+/g)],
      ['safari', getVersion(/version\/[\d._]+/g)],
      ['chrome', getVersion(/chrome\/[\d._]+/g)],
    ]).get(supporter) || 'unknow'

  // 外壳和外壳版本
  const [shell = 'none', shellVs = 'unknow'] = new Map([
    [getUa(/micromessenger/g), ['wechat', getVersion(/micromessenger\/[\d._]+/g)]], // [微信浏览器,]
    [getUa(/qqbrowser/g), ['qq', getVersion(/qqbrowser\/[\d._]+/g)]], // [QQ浏览器,]
    [getUa(/ucbrowser/g), ['uc', getVersion(/ucbrowser\/[\d._]+/g)]], // [UC浏览器,]
    [getUa(/qihu 360se/g), ['360', 'unknow']], // [360浏览器(无版本),]
    [getUa(/2345explorer/g), ['2345', getVersion(/2345explorer\/[\d._]+/g)]], // [2345浏览器,]
    [getUa(/metasr/g), ['sougou', 'unknow']], // [搜狗浏览器(无版本),]
    [getUa(/lbbrowser/g), ['liebao', 'unknow']], // [猎豹浏览器(无版本),]
    [getUa(/maxthon/g), ['maxthon', getVersion(/maxthon\/[\d._]+/g)]], // [遨游浏览器,]
  ]).get(true) || ['none', 'unknow']

  return {
    'zh-cn': Object.assign(
      {
        内核: engine, // 内核: webkit gecko presto trident
        内核版本: engineVs, // 内核版本
        平台: platform, // 平台: desktop mobile
        载体: supporter, // 载体: chrome safari firefox opera iexplore edge
        载体版本: supporterVs, // 载体版本
        系统: system, // 系统: windows macos linux android ios
        系统版本: `${system} ${systemVs}`, // 系统版本
      },
      shell === 'none'
        ? {}
        : {
            外壳: shell, // 外壳: wechat qq uc 360 2345 sougou liebao maxthon
            外壳版本: shellVs, // 外壳版本
          },
    ),
  }[lang]
}
