export interface FetchOptions {
  url: string
  body?: Record<string, any>
  headers?: Record<string, string>
  signal?: AbortSignal
  token?: string
  clientId?: string
}

export interface CreateFetchReturn {
  response: Response
  reader: ReadableStreamDefaultReader<Uint8Array>
}

const baseURL = '/dev-api'

export const createFetch = async (options: FetchOptions): Promise<CreateFetchReturn> => {
  const { url, body, headers = {}, signal } = options
  const headerObj = new Headers({
    'Content-Type': 'application/json',
    Accept: 'text/event-stream',
    ...headers,
  })
  headerObj.set('Authorization', `Bearer ${options.token}`)
  headerObj.set('clientId', 'xxxxxxx')

  const response = await fetch(baseURL + url, {
    method: 'POST',
    mode: 'cors',
    headers: headerObj,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const stream = response.body
  if (!stream) {
    throw new Error('Response body is not a readable stream')
  }

  const reader = stream.getReader()

  return { response, reader }
}
