import type { AxiosInstance } from 'axios'
import { setupInterceptors } from '@/http/helper/interceptors'
import { BASE_URL, TIMEOUT, HEADERS } from '@/http/config'
import axios from 'axios'

const instance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: HEADERS,
})

setupInterceptors(instance)

export default instance
