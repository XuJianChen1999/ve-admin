import longpress from './longpress'
import copy from './copy'
import debounce from './debounce'
import sizeObserve from './size-observe'

const directives = {
  longpress,
  copy,
  debounce,
  sizeObserve,
}

export default function setupDirectives(app) {
  Object.keys(directives).forEach((key) => {
    app.directive(key, directives[key])
  })
}
