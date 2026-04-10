import {
  StreamCacheTokenType,
  type Recognizer,
  type StreamCache,
} from '@/components/x-markdown/interface/stream'

export const STREAM_INCOMPLETE_REGEX = {
  image: [/^!\[[^\]\r\n]{0,1000}$/, /^!\[[^\r\n]{0,1000}\]\(*[^)\r\n]{0,1000}$/],
  link: [/^\[[^\]\r\n]{0,1000}$/, /^\[[^\r\n]{0,1000}\]\(*[^)\r\n]{0,1000}$/],
  html: [/^<\/$/, /^<\/?[a-zA-Z][a-zA-Z0-9-]{0,100}[^>\r\n]{0,1000}$/],
  commonEmphasis: [/^(\*{1,3}|_{1,3})(?!\s)(?!.*\1$)[^\r\n]{0,1000}$/],
  // regex2 matches cases like "- **" (list item with emphasis start).
  list: [/^[-+*]\s{0,3}$/, /^[-+*]\s{1,3}(\*{1,3}|_{1,3})(?!\s)(?!.*\1$)[^\r\n]{0,1000}$/],
  'inline-code': [/^`[^`\r\n]{0,300}$/],
}

// 检查表格是否完整
export const isTableInComplete = (markdown: string) => {
  if (markdown.includes('\n\n')) return false

  const lines = markdown.split('\n')
  if (lines.length <= 1) return true

  const [header, separator] = lines
  const trimmedHeader = header?.trim()
  if (!/^\|.*\|$/.test(trimmedHeader!)) return false

  const trimmedSeparator = separator?.trim()
  const columns = trimmedSeparator!
    .split('|')
    .map((col) => col.trim())
    .filter(Boolean)

  const separatorRegex = /^:?-+:?$/
  return columns.every((col, index) =>
    index === columns.length - 1
      ? col === ':' || separatorRegex.test(col)
      : separatorRegex.test(col),
  )
}

export const tokenRecognizerMap: Partial<Record<StreamCacheTokenType, Recognizer>> = {
  [StreamCacheTokenType.Link]: {
    tokenType: StreamCacheTokenType.Link,
    isStartOfToken: (markdown: string) => markdown.startsWith('['),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX.link.some((re) => re.test(markdown)),
  },
  [StreamCacheTokenType.Image]: {
    tokenType: StreamCacheTokenType.Image,
    isStartOfToken: (markdown: string) => markdown.startsWith('!'),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX.image.some((re) => re.test(markdown)),
  },
  [StreamCacheTokenType.Html]: {
    tokenType: StreamCacheTokenType.Html,
    isStartOfToken: (markdown: string) => markdown.startsWith('<'),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX.html.some((re) => re.test(markdown)),
  },
  [StreamCacheTokenType.Emphasis]: {
    tokenType: StreamCacheTokenType.Emphasis,
    isStartOfToken: (markdown: string) => markdown.startsWith('*') || markdown.startsWith('_'),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX.commonEmphasis.some((re) => re.test(markdown)),
  },
  [StreamCacheTokenType.List]: {
    tokenType: StreamCacheTokenType.List,
    isStartOfToken: (markdown: string) => /^[-+*]/.test(markdown),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX.list.some((re) => re.test(markdown)),
    // On backtick after list, commit only the prefix; treat the rest as inline code.
    getCommitPrefix: (pending: string) => {
      const listPrefix = pending.match(/^([-+*]\s{0,3})/)?.[1]
      const rest = listPrefix ? pending.slice(listPrefix.length) : ''
      return listPrefix && rest.startsWith('`') ? listPrefix : null
    },
  },
  [StreamCacheTokenType.Table]: {
    tokenType: StreamCacheTokenType.Table,
    isStartOfToken: (markdown: string) => markdown.startsWith('|'),
    isStreamingValid: isTableInComplete,
  },
  [StreamCacheTokenType.InlineCode]: {
    tokenType: StreamCacheTokenType.InlineCode,
    isStartOfToken: (markdown: string) => markdown.startsWith('`'),
    isStreamingValid: (markdown: string) =>
      STREAM_INCOMPLETE_REGEX['inline-code'].some((re) => re.test(markdown)),
  },
}

// 获取初始缓存
export const getInitialCache = (): StreamCache => ({
  pending: '',
  token: StreamCacheTokenType.Text,
  processedLength: 0,
  completeMarkdown: '',
})

// 提交缓存
export const commitCache = (cache: StreamCache): void => {
  if (cache.pending) {
    cache.completeMarkdown += cache.pending
    cache.pending = ''
  }
  cache.token = StreamCacheTokenType.Text
}

// 识别缓存
export const recognize = (cache: StreamCache, tokenType: StreamCacheTokenType): void => {
  const recognizer = tokenRecognizerMap[tokenType]
  if (!recognizer) return

  const { token, pending } = cache
  if (token === StreamCacheTokenType.Text && recognizer.isStartOfToken(pending)) {
    cache.token = tokenType
    return
  }

  if (token === tokenType && !recognizer.isStreamingValid(pending)) {
    const prefix = recognizer.getCommitPrefix?.(pending)
    if (prefix) {
      cache.completeMarkdown += prefix
      cache.pending = pending.slice(prefix.length)
      cache.token = StreamCacheTokenType.Text
      return
    }
    commitCache(cache)
  }
}

// 识别缓存处理
export const recognizeHandlers = Object.values(tokenRecognizerMap).map((rec) => ({
  tokenType: rec.tokenType,
  recognize: (cache: StreamCache) => recognize(cache, rec.tokenType),
}))

// 是否在代码块中
export const isInCodeBlock = (text: string, isFinalChunk = false): boolean => {
  const lines = text.split('\n')
  let inFenced = false
  let fenceChar = ''
  let fenceLen = 0

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i]
    const line = rawLine?.endsWith?.('\r') ? rawLine.slice(0, -1) : rawLine

    const match = line?.match?.(/^(`{3,}|~{3,})(.*)$/)
    if (match) {
      const fence = match[1]
      const after = match[2]
      const char = fence?.[0]
      const len = fence?.length

      if (!inFenced) {
        inFenced = true
        fenceChar = char || ''
        fenceLen = len || 0
      } else {
        // Check if this is a valid closing fence
        const isValidEnd = char === fenceChar && len! >= fenceLen && /^\s*$/.test(after!)

        if (isValidEnd) {
          // In streaming context, only close if this is the final chunk
          // or if there are more lines after this fence
          if (isFinalChunk || i < lines.length - 1) {
            inFenced = false
            fenceChar = ''
            fenceLen = 0
          }
          // Otherwise, keep the fence open for potential streaming continuation
        }
      }
    }
  }

  return inFenced
}

// 对URI组件进行转义
export const sanitizeForURIComponent = (input: string): string => {
  let result = ''
  for (let i = 0; i < input.length; i++) {
    const charCode = input.charCodeAt(i)

    // 处理代理对：保留合法，跳过孤立
    if (charCode >= 0xd800 && charCode <= 0xdbff) {
      // High surrogate
      // Check for a following low surrogate to form a valid pair
      if (
        i + 1 < input.length &&
        input.charCodeAt(i + 1) >= 0xdc00 &&
        input.charCodeAt(i + 1) <= 0xdfff
      ) {
        result += input[i]! + input[i + 1]!
        i++ // Skip the low surrogate as it's already processed
      }
      // Lone high surrogates are otherwise skipped
    } else if (charCode < 0xdc00 || charCode > 0xdfff) {
      // Append characters that are not lone low surrogates
      result += input[i]
    }
    // Lone low surrogates are otherwise skipped
  }
  return result
}

// 安全编码URI组件
export const safeEncodeURIComponent = (str: string): string => {
  try {
    return encodeURIComponent(str)
  } catch (e) {
    if (e instanceof URIError) {
      return encodeURIComponent(sanitizeForURIComponent(str))
    }
    return ''
  }
}
