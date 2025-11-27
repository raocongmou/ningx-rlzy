/**
 * 计算密码强度信息
 * @return {(number|number)[]} - [一级强度<=1，二级强度<=4]
 */
export function computePasswordStrength (password) {
  const strength = {
    capitalLetter: /[A-Z]+/.test(password),
    littleLetter: /[a-z]+/.test(password),
    number: /[0-9]+/.test(password),
    specialCharacters: ''
  }
  let strengthNum = 0

  Object.keys(strength).forEach(key => {
    strengthNum += +strength[key]
  })

  return [password.length >= 8 ? 1 : 0, strengthNum]
}

/**
 * #是否为弱密码
 * @return {boolean}
 */
export function isWeakPassword (password) {
  const specificity = computePasswordStrength(password)
  let flag = true

  if (specificity) {
    flag = flag && specificity[0] > 0
    flag = flag && specificity[1] >= 2
  }

  return !flag
}
