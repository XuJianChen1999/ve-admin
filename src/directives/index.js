import longpress from './longpress'
import copy from './copy'
import debounce from './debounce'

const directives = {
  longpress,
  copy,
  debounce,
}

export default function setupDirectives(app) {
  Object.keys(directives).forEach((key) => {
    app.directive(key, directives[key])
  })
}
