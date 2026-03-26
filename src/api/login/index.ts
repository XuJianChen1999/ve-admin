import type { LoginParams } from '@/api/login/types'
import type { Result } from '@/http/interface/response'
import http from '@/http'

export const login = (data: LoginParams): Promise<Result> => {
  return http({
    url: '/login',
    method: 'POST',
    data,
  })
}
