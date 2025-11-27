export default {
  bind (el, binding, vnode) {
  },
  inserted (el, binding, vnode) {
  },
  componentUpdated (el, binding, vnode) {
    const css = window.getComputedStyle(el, null)
    if (css.textOverflow === 'ellipsis' && el.clientWidth && el.scrollWidth > el.clientWidth) {
      el.title = el.innerText
    } else {
      el.title = ''
    }
  },
  unbind (el, binding) {
  }
}
