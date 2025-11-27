import validateFn from './validateFn'

const rules = {
  required: { required: true, message: '不能为空', trigger: 'blur' },
  number: { validator: validateFn('number'), trigger: 'blur' },
  // email
  email: { validator: validateFn('email'), trigger: 'blur' },
  // 手机号
  mobile: { validator: validateFn('mobile'), trigger: 'blur' },
  // 座机
  phone: { validator: validateFn('phone'), trigger: 'blur' },
  // 企业10位海关编码
  entCode: { validator: validateFn('entCode'), trigger: 'blur' },
  // 企业18位社会信用代码
  entCodeScc: { validator: validateFn('entCodeScc'), trigger: 'blur' }
}

/**
 * 返回验证规则
 * @param {...string} ruleName - 规则名称
 * @returns {[]} - 规则数组
 */
export default function validateRules (...ruleName) {
  const list = []
  ruleName.forEach(el => {
    list.push(rules[el])
  })
  return list
}
