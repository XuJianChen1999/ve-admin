// 前缀键类型
export type PrefixKeysInfo = [keyof KeyboardEvent, string, string]

// 任意对象类型
export type AnyObject = Record<PropertyKey, any>

// 前缀类型
export type PrefixKeysType = {
  Ctrl: PrefixKeysInfo
  Alt: PrefixKeysInfo
  Meta: PrefixKeysInfo
  Shift: PrefixKeysInfo
}

// 快捷键类型
export type ShortcutKeys<CustomKey = number | 'number'> =
  | [keyof PrefixKeysType, keyof PrefixKeysType, CustomKey]
  | [keyof PrefixKeysType, CustomKey]

// 插值原始类型
export type InterpolationPrimitive = null | undefined | boolean | number | string
