import type { RequestConfig } from '@/http/interface/config'
import type { Result } from '@/http/interface/response'

export type HttpRequest = <T = unknown>(config: RequestConfig) => Promise<Result<T>>
