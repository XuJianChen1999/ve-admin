import { ElMessage, ElLoading, ElNotification } from 'element-plus'
import { getToken, removeToken, removeUser } from '@/app/storage'
import { LOGIN_NAME } from '@/const/router'
import router from '@/router'
import axios from 'axios'

axios.defaults.withCredentials = true
const instance = axios.create({
  baseURL:
    import.meta.env.MODE === 'development'
      ? '/api'
      : 'https://mock.mengxuegu.com/mock/66cd892d05e6fb352280e5c2/apis',
  timeout: 80000,
})
// const userStore = useUserStore()
let lodInstance = null

// 请求拦截
instance.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (!token) {
      ElMessage.warning('暂未登录或已过期')
      removeToken()
      removeUser()
      setTimeout(() => router.replace(`/${LOGIN_NAME}`), 500)
      return Promise.reject(new Error('暂未登录或已过期'))
    }
    // TODO: 指定target时，每次返回的都是单独的实例，需在service前进行关闭：lodInstance && lodInstance.close()
    const options = config?.options || {}
    const {
      lock = true,
      loading = true,
      loadingText = '加载中...',
      background = 'rgba(0, 0, 0, 0.5)',
    } = options
    loading &&
      (lodInstance = ElLoading.service({
        lock,
        text: loadingText,
        background,
      }))

    if (token) {
      config.headers.token = token
    }

    return config
  },
  (error) => Promise.reject(error),
)

// 响应拦截
instance.interceptors.response.use(
  (res) => {
    const {
      data: { data },
      config: { options },
    } = res
    hideLoading()

    if ([403, 401].includes(+data.code)) {
      ElMessage.warning('登录失效,请重新登录')
      removeToken()
      removeUser()
      setTimeout(() => router.replace(`/${LOGIN_NAME}`), 500)
      return Promise.reject(data.message || '登录失效,请重新登录')
    }

    if (+res.status !== 200) {
      ElMessage.error(data.message || options?.errorText)
      return Promise.reject(data.message || options?.errorText)
    }

    options?.successText &&
      ElMessage.success(data.message || options?.successText)
    return data
  },
  (error) => {
    const ERROR_CODES_MAP = {
      400: '请求错误',
      401: '登录状态失效，请重新登录',
      403: '拒绝访问',
      404: '请求地址不存在',
      500: '服务器繁忙',
      502: '网关错误',
      503: '服务不可用，服务器暂时过载或维护',
      504: '网关超时',
    }
    hideLoading()
    ElNotification.error({
      title: '请求错误',
      message: !error.response
        ? '网络连接异常'
        : ERROR_CODES_MAP[error.response.status],
    })
    return Promise.reject(new Error('请求错误'))
  },
)

function hideLoading() {
  const timer = setTimeout(() => {
    lodInstance && lodInstance.close()
    clearTimeout(timer)
  }, 500)
}

export default instance
