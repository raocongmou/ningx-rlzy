import { MessageBox } from 'element-ui'
import { login, getInfo, userInfo, menuInfo, logout } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { resetRouter } from '@/router'
import Storage from '@/utils/storage'

const projectCode = 'BLS-NEMS|BLS-TEMS|BLS-BWS|BLS-BASE|BLS-SYSTEM|BLS-ASSIST'

const state = {
  token: getToken(),
  loginName: '',
  id: '',
  name: '',
  realName: '',
  inputCopName: '',
  info: {},
  userInfo: {},
  avatar: '',
  projectCode,
  taskcardCacheData: {}
}

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token
    setToken(token)
  },
  SET_INFO: (state, user) => {
    state.loginName = user.loginName
    state.name = user.userName
    state.realName = user.realName
    state.id = user.userId
    state.inputCopName = user.inputCopName
    state.info = user
  },
  DEL_INFO: (state) => {
    state.name = ''
    state.realName = ''
    state.id = ''
    state.inputCopName = ''
    state.info = {}
  },
  SET_USER: (state, userInfo) => {
    state.userInfo = userInfo
    state.inputCopName = userInfo.enterpriseName
    state.loginName = userInfo.loginName
    state.name = userInfo.nickName
    state.realName = userInfo.realName
    state.id = userInfo.userId
  },
  SET_TASKCARD_CACHEDATA: (state, data) => {
    state.taskcardCacheData[state.info.inputCopNo + '-' + state.id] = data
  }
}

const actions = {
  // 登录
  login ({ commit }, { username, password }) {
    let data = {
      username: username,
      password: password,
      imageValidCode: '',
      imageValidCodeKey: ''
    }
    return login(data).then(res => {
      setToken(res.data.access_token, res.data.refresh_token, res.data.userId)
      commit('SET_TOKEN', res.data.access_token)
      return res
    })
    // return login(username, password).then(res => {
    //   const token = getToken()
    //   const token = 'abc'
    //   if (token) {
    //     commit('SET_TOKEN', token)
    //   }
    //   return res
    // })
  },

  // 获取用户信息
  getInfo ({ commit, state }) {
    return new Promise((resolve, reject) => {
      let data = new FormData()
      data.append('projectCode', state.projectCode)
      getInfo(data)
        .then(response => {
          const systemProject = response.data.systemProject
          const systemUser = response.data.systemUser
          Storage.set('STORAGE_MENU_' + systemUser.userId, systemProject)
          commit('SET_INFO', systemUser)
          if (!systemUser.customsCode) {
            MessageBox.alert('当前账号没有填写“主管海关”信息，可能会影响您的业务流程！请到SSO-机构维护中补全。', '提示', {
              confirmButtonText: '确定'
            })
          }
          resolve(response)
        })
        .catch(error => {
          reject(error)
        })
    })
  },
  // 获取用户信息
  getUserInfo ({ commit }) {
    return new Promise((resolve, reject) => {
      userInfo().then(async res => {
        // let res = { 'code': 1, 'message': '获得用户信息成功', 'data': { 'userId': '5df0d033999711e99de0000c29126022', 'email': null, 'phone': '13926925274', 'loginName': 'PB_13926925274', 'nickName': 'xuerui', 'realName': 'xuerui', 'gender': null, 'profilePicture': null, 'enterpriseName': '宁波朝云物流有限公司' }, 'total': 0 }
        // commit('SET_NAME', res.data.realName)
        commit('SET_USER', res.data)
        resolve(res)
      }).catch(error => {
        reject(error)
      })
    })
  },

  getMenuInfo ({ commit }) {
    return new Promise(resolve => {
      menuInfo().then(res => {
        resolve({ data: res.data })
        // console.log(res.data)
        // let accessedRouters = filterAsyncRouter(asyncRouterMap, res.data, '')
        // resolve({ data: { LEFT: accessedRouters } })
      })
    })
  },

  // 登出
  logout ({ commit, state, dispatch }) {
    return new Promise((resolve, reject) => {
      logout().then(_ => {
        dispatch('resetToken')
        resolve()
      }).catch(err => {
        reject(err)
      })
    })
  },

  // 前端 登出
  resetToken ({ commit, dispatch }) {
    return new Promise(resolve => {
      commit('tagsView/DEL_ALL_VIEWS', [], { root: true })
      commit('SET_TOKEN', '')
      commit('DEL_INFO')
      removeToken()
      resetRouter()
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
