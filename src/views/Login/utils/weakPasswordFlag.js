import Cookies from 'js-cookie'

const WeakPasswordFlagKey = 'weakPasswordFlag'

export function setWeakPasswordFlag (val) {
  return Cookies.set(WeakPasswordFlagKey, val + '')
}

export function getWeakPasswordFlag () {
  return Cookies.get(WeakPasswordFlagKey) === 'true'
}

export function removeWeakPasswordFlag () {
  return Cookies.remove(WeakPasswordFlagKey)
}
