// import Cookies from 'js-cookie'
import request from '@/utils/request'
import Cdn from '@/utils/cdn'
import { GetQueryString } from '@/utils'
import { objectFill } from '@/utils/commonFn'
import { getSingleWindowLoginForm, setSingleWindowLoginForm } from '@/utils/storageKeys'
import { getEntrySignDetail as getIcCardInfo } from '@/api/entry/entry'

// const server = '/singleWindowApp'
// const CAS_LOGIN = `${server}/cas/login?_local_card_flag=1&service=http%3A%2F%2Fapp.singlewindow.cn%2Fcas%2Fjump.jsp%3FtoUrl%3DaHR0cDovL2FwcC5zaW5nbGV3aW5kb3cuY24vY2FzL29hdXRoMi4wL2F1dGhvcml6ZT9jbGllbnRfaWQ9MTM2NyZyZXNwb25zZV90eXBlPWNvZGUmcmVkaXJlY3RfdXJpPWh0dHAlM0ElMkYlMkZ3d3cuc2luZ2xld2luZG93LmdkLmNuJTJGcG9ydGFsJTJGc3dPYXV0aExvZ2luLmFjdGlvbiUzRnNlcnZpY2VVcmwlM0Q%3D&configInfoB64=JmNvbG9yQTE9RkZGRkZGJmNvbG9yQTI9NjAsNjAsNjEsIDAuNQ%3D%3D&_local_login_flag=1&logoutFlag=1&localServerUrl=http%3A%2F%2Fwww.singlewindow.gd.cn&isLocalLogin=1&localLoginLinkName=5pys5Zyw55m75b2V&localLoginUrl=L2xvY2FsX2xvZ2luLmpzcA%3D%3D`
const CLIENT_JS = `https://app.singlewindow.cn/cas/js/sw/client.js`

/**
 * #=获取登录表单动态数据
 * @returns {Promise<any>}
 */
export function getLoginForm () {
  /*
  return new Promise(resolve => {
    request({
      url: CAS_LOGIN,
      method: 'get',
      headers: {
        Accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*!/!*;q=0.8`,
      }
    }).then(res => {
      const docF = document.createDocumentFragment()
      const div = document.createElement('div')
      div.innerHTML = res
      docF.appendChild(div)
      const cookies = [
        `SESSION=${Cookies.get('SESSION')}`,
      ]
      resolve({
        'cookies': cookies.join('; '),
        'actionPath': docF.querySelector('#fm1').getAttribute('action'),
        'random': docF.querySelector('[name="random"]').value,
        'serverDate': docF.querySelector('[name="serverDate"]').value,
        'lt': docF.querySelector('[name="lt"]').value,
        'execution': docF.querySelector('[name="execution"]').value,
        'lpid': docF.querySelector('[name="lpid"]').value,
      })
    })
  })
  */
  return request({
    url: '/entry/singlewin/loginParams',
    method: 'get',
    params: {
      userId: GetQueryString('userId'),
      sysType: GetQueryString('sysType'),
    },
  }).then(res => {
    return res.data
  })
}

/**
 * #=获取登录表单与CA卡信息
 * @param resolve
 * @param reject
 * @returns {Promise<void>}
 */
export async function caIdentify (resolve, reject) {
  const localD = getSingleWindowLoginForm()

  if (localD) {
    resolve({
      data: localD,
    })
  } else {
    await Cdn(CLIENT_JS)
    let formD = await getLoginForm()

    // setSingleWindowLoginForm(formD) // 保存表单

    console.log(formD)

    const carInfo = await getIcCardInfo({
      userId: GetQueryString('userId'),
      sysType: GetQueryString('sysType'),
    })
    const password = (carInfo.data || {}).icPassword
    if (!password) {
      const msg = '卡密码不能为空，请到个人信息“IC卡设置”中设置'
      reject(msg)
      return Promise.resolve(true)
    }

    formD = objectFill({
      'cookies': '',
      'actionPath': '',
      'icCard': '',
      'certNo': '',
      'signData': '',
      'random': '',
      'serverDate': '',
      'userPin': password,
      'lt': '',
      'execution': '',
      'swLoginFlag': 'swCard',
      'lpid': '',
      '_eventId': 'submit',
    }, formD)

    window.EportClient.isInstalledTest(window.EportClient.spcSignRandom, password, formD.random, msg => {
      if (msg.Result) {
        formD.signData = msg.Data[0]

        window.EportClient.getGetCardUserInfoAll(password, msg2 => {
          if (msg.Result) {
            const ary = (msg2.Data)[0].split('||')
            formD.icCard = ary[5]
            formD.certNo = ary[0]
            setSingleWindowLoginForm(formD) // 保存表单
            resolve({
              data: formD,
            })
          } else {
            alert(msg.Error.join(','))
            reject(msg.Error.join(','))
          }
        })
      } else {
        alert(msg.Error.join(','))
        reject(msg.Error.join(','))
      }
    })
  }

  return Promise.resolve(true)
}

/**
 * 登录单一窗口
 * @returns {Promise<any>}
 */
export async function loginSingleWindow () {
  return new Promise((resolve, reject) => {
    caIdentify(resolve, reject)
  })
}
