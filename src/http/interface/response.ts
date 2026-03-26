/** 接口响应结果 */
export interface Result<T = unknown> {
  code: number
  message: string
  data: T
}

export namespace Result {
  /** 分页结果 */
  export interface PageResult<T = unknown> {
    records: T[]
    total: number
    size: number
    current: number
    pages: number
  }

  /** 登录结果 */
  export interface LoginResult {
    token: string
    userInfo: UserInfo
  }

  /** 用户信息 */
  export interface UserInfo {
    id: string | number
    username: string
    nickname?: string
    avatar?: string
    roles?: string[]
    permissions?: string[]
  }

  /** 上传结果 */
  export interface UploadResult {
    url: string
    filename: string
  }

  /** 导出结果 */
  export interface ExportResult {
    url: string
    filename: string
  }

  /** 统计数据 */
  export interface StatisticsResult {
    count: number
  }
}
