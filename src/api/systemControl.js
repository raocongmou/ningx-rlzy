import request from '@/utils/request'
// import {retrieveColumnLayout} from "echarts/src/layout/barGrid";

/**
 * 系统管理
 */
/** * * * * * * * ***** 系统管理-平台账号管理 **************************************************/
/**
 * 系统管理-平台账号管理-列表
 */
export function listPlatformUser (params) {
  return request({
    url: '/tscp-operating/optUser/list',
    method: 'get',
    params
  })
}

/**
 * 系统管理
 */
/** * * * * * * * ***** 系统管理-自定义的用户管理 **************************************************/

/** * * * * * * * ***** 系统管理-登录解锁（往来企业） **************************************************/
/**
 * 锁定账号(往来企业)列表
 */
export function listLockDealingsUser (params) {
  return request({
    url: `/ccp-industry/ccpIndustryUser/lock/list`,
    method: 'get',
    params
  })
}
/**
 * 解锁往来企业账号
 */
export function UnlockDealingsUser (id) {
  return request({
    url: `/ccp-industry/ccpIndustryUser/${id}/unlock`,
    method: 'get',
  })
}
/** * * * * * * * ***** 系统管理-登录解锁 **************************************************/
/**
 * 锁定账号列表
 */
export function listLockUser (params) {
  return request({
    url: `/tscp-operating/optUser/lock/list`,
    method: 'get',
    params
  })
}
/**
 * 解锁账号
 */
export function UnlockUser (id) {
  return request({
    url: `/tscp-operating/optUser/${id}/unlock`,
    method: 'get',
  })
}
/** * * * * * * * ***** 系统管理-区域机构管理（总部） **************************************************/
/** * * * * * * * ***** 系统管理-角色管理 **************************************************/
/**
 * 平台角色列表
 * params orgCode
 */
export function platformRoleList (params) {
  return request({
    url: `/tscp-operating/role/platformList`,
    method: 'get',
    params
  })
}
/**
 * 角色列表
 * params orgCode
 */
export function roleList (params) {
  return request({
    url: `/tscp-operating/role/list`,
    method: 'get',
    params
  })
}

/**
 * 解锁往来企业账号
 */
export function getRoleInfo (params) {
  return request({
    url: `/tscp-operating/role/roleInfo`,
    method: 'post',
    params
  })
}
/**
 * 机构树 - 只展示2级（到区域）
 */
export function orgTreeLevel2 (params) {
  if (!params)params = {}
  params.level = 2
  return request({
    url: `/tscp-operating/ccpOrg/tree`,
    method: 'get',
    params
  })
}

/**
 *删除角色(同步删除该角色下的用户和菜单)
 */
export function deleteRole (params) {
  alert('adb')
  console.log(params)
  return request({
    url: `/tscp-operating/role/delete?id=${params}`,
    method: 'delete',
  })
}

/**
 *新增、修改角色
 */
export function saveRole (data) {
  return request({
    url: `/tscp-operating/role/save`,
    method: 'post',
    data
  })
}

/**
 * 角色用户列表
 */
export function roleUserList (params) {
  return request({
    url: `/tscp-operating/role/userList`,
    method: 'post',
    params
  })
}
/**
 * 角色用户列表
 */
export function roleCustomUserList (params) {
  return request({
    url: `/tscp-operating/role/customUserList`,
    method: 'get',
    params
  })
}
/**
 * 角色添加用户 -备选列表（无角色用户）
 */
export function standbyUserList (params) {
  return request({
    url: `/tscp-operating/role/standbyUserList`,
    method: 'get',
    params
  })
}

/**
 * 角色添加用户 -备选列表（无角色用户）
 */
export function findUserByName (params) {
  return request({
    url: `/tscp-operating/role/findUserByName`,
    method: 'get',
    params
  })
}
/**
 * 角色添加用户 -备选列表（无角色用户）
 */
export function findCustomUserByName (params) {
  return request({
    url: `/tscp-operating/role/findCustomUserByName`,
    method: 'get',
    params
  })
}

/**
 * 角色添加用户
 */
export function roleAddUser (data) {
  return request({
    url: `/tscp-operating/role/addUser`,
    method: 'post',
    data
  })
}

/**
 * 角色添加用户
 */
export function roleDeleteUser (params) {
  return request({
    url: `/tscp-operating/role/deleteUser`,
    method: 'delete',
    params
  })
}
/**
 * 角色菜单获取
 */
export function roleMenuTree (params) {
  return request({
    url: `/tscp-operating/role/menuTree`,
    method: 'get',
    params
  })
}

/**
 * 角色后台菜单保存
 */
export function saveRoleMenuTree (data) {
  return request({
    url: `/tscp-operating/role/saveMenuTree`,
    method: 'post',
    data
  })
}

/**
 * 角色后台菜单保存
 */
export function saveRoleMenu2Tree (data) {
  return request({
    url: `/tscp-operating/role/saveMenu2Tree`,
    method: 'post',
    data
  })
}

/** * * * * * * * ***** 系统管理-账号管理 **************************************************/
/**
 * 区域树  - 仅到区域（2级）
 */
export function areaTreeList () {
  return request({
    url: `/tscp-operating/XXX/tree`,
    method: 'get'
  })
}

/**
 * 根据选择的区域查询账号 - 列表
 */
export function listUserByOrg (params) {
  return request({
    url: '/tscp-operating/optUser/user/list',
    method: 'get',
    params
  })
}

/**
 * 所有区域列表
 */
export function areaList (params) {
  return request({
    url: '/tscp-operating/XXX/list',
    method: 'get',
    params
  })
}

/**
 * 账号列表 - 修改账号信息 - 详情
 */
export function viewUserInfo (params) {
  return request({
    // url: `/tscp-operating/optUser/userInfo`,
    url: '/ccp-uaa/personal/getUserInfo',
    method: 'get',
    params
  })
}

export function platUserInfo (params) {
  return request({
    // url: '/tscp-operating/login/getUserInfo',
    url: '/ccp-uaa/personal/getUserInfoById',
    // method: 'post'
    // url: '/tscp-operating/optUser/getUserInfo',
    method: 'get',
    params
  })
}

/**
 * 用户信息关联委托方 - 保存
 */
export function savePlatUser (data) {
  return request({
    url: `/ccp-uaa/operator/update`,
    method: 'post',
    data
  })
}
/**
 * 用户信息关联委托方 - 保存
 */
export function saveCustomUser (data) {
  return request({
    url: `/ccp-uaa/operator/updateCustomUser`,
    method: 'post',
    data
  })
}
/**
 * 锁定/解锁用户
 */
export function unablePlatUser (params) {
  return request({
    url: `/ccp-uaa/operator/unable`,
    method: 'get',
    params
  })
}

export function enablePlatUser (params) {
  return request({
    url: `/ccp-uaa/operator/enable`,
    method: 'get',
    params
  })
}
/**
 * 锁定/解锁用户
 */
export function unableCustomUser (params) {
  return request({
    url: `/ccp-uaa/operator/unableCustomUser`,
    method: 'get',
    params
  })
}

export function enableCustomUser (params) {
  return request({
    url: `/ccp-uaa/operator/enableCustomUser`,
    method: 'get',
    params
  })
}
/**
 * 锁定/解锁用户
 */
export function lockUser (data) {
  return request({
    url: `/tscp-operating/optUser/user/lock`,
    method: 'post',
    data
  })
}

/**
 * 修改用户信息 - 保存
 */
export function saveUser (data) {
  return request({
    url: `/tscp-operating/optUser/update`,
    method: 'post',
    data
  })
}

/**
 *  添加用户
 */
export function addUser (data) {
  return request({
    url: '/tscp-operating/optUser/user/add',
    method: 'post',
    data
  })
}

/**
 * 用户角色列表 - 获取机构下的角色列表，不含超级管理员
 */
export function userRoleList (params) {
  return request({
    url: `/tscp-operating/role/list/org`,
    method: 'get',
    params
  })
}

/** * * * * * * * ***** 系统管理-菜单管理 **************************************************/
/**
 * 平台树
 */
export function platformTree (params) {
  return request({
    url: `/tscp-operating/ccpPlatform/tree`,
    method: 'get',
    params
  })
}

/**
 * 平台菜单树
 */

export function menuTree (params) {
  return request({
    url: `/tscp-operating/ccpPlatformMenu/tree`,
    method: 'get',
    params
  })
}

/**
 * 基础菜单树
 */

export function baseMenuTree (params) {
  return request({
    url: `/tscp-operating/menu/tree`,
    method: 'get',
    params
  })
}

/**
 * 平台菜单-批量添加
 */

export function batchAddMenu (data) {
  return request({
    url: `/tscp-operating/ccpPlatformMenu/batchAdd`,
    method: 'post',
    data
  })
}

/**
 * 平台菜单-批量添加
 */

export function addOrUpdateMenu (data) {
  return request({
    url: `/tscp-operating/ccpPlatformMenu/addOrUpdate`,
    method: 'post',
    data
  })
}

/**
 * 委托方选择
 */
export function findConsignorByName (params) {
  return request({
    url: 'tscp-erp/findConsignorByName',
    method: 'post',
    data: params
  })
}

export function getAccountSetList (params) {
  return request({
    url: '/tscp-operating/optUser/getAccountSetList',
    method: 'get',
    params
  })
}

export function getUserAccountSetList (params) {
  return request({
    url: '/tscp-operating/optUser/getUserAccountSetList',
    method: 'get',
    params
  })
}

/** * * * * * * 自定义用户管理和角色管理 */
/**
 * 自定义用户管理 - 列表
 */
export function listCustomUser (params) {
  return request({
    url: '/tscp-operating/optUser/user/list',
    method: 'get',
    params
  })
}

/** * * * * * * * ***** 系统管理-操作日志 **************************************************/
//
//
//
//
//
//
//
//
//
//
//

//
// /**
//  * 系统管理-用户管理-用户新增
//  */
// export function menberAdd (data) {
//   return request({
//     url: '/tscp-operating/optUser/list/add',
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-用户管理-用户修改
//  */
// export function menberUpdate (data) {
//   return request({
//     url: '/tscp-operating/optUser/list/update',
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-用户管理-用户重置密码
//  */
// export function menberReset (data) {
//   return request({
//     url: '/tscp-operating/optUser/list/updatePwd',
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-用户管理-用户重置密码
//  */
// export function menberLock (data) {
//   return request({
//     url: '/tscp-operating/optUser/user/lock',
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-菜单管理-菜单树查询
//  */
// export function menuList (params) {
//   return request({
//     url: '/tscp-operating/menu/list',
//     method: 'get',
//     params
//   })
// }
//
// /**
//  * 系统管理-菜单管理-菜单树查询
//  */
// export function menuInfor (id) {
//   return request({
//     url: `/tscp-operating/menu/function/${id}/list`,
//     method: 'get'
//   })
// }
//

//
// /**
//  * 系统管理-角色管理-角色列表查询
//  */
// export function roleSave (data) {
//   return request({
//     url: `/tscp-operating//menu/roleMenu/save`,
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-角色管理-所属菜单查询
//  */
// export function roleAscList (id) {
//   return request({
//     url: `/tscp-operating/role/menu/${id}/list`,
//     method: 'get'
//   })
// }
//
// /**
//  * 系统管理-角色管理-所属用户查询
//  */
// export function roleAscUser (params) {
//   return request({
//     url: `/tscp-operating/optUser/roleUser/list`,
//     method: 'get',
//     params
//   })
// }
//
// /**
//  * 系统管理-角色管理-未分配用户查询
//  */
// export function UnroleAscUser (params) {
//   return request({
//     url: `/tscp-operating/optUser/notAuth/list`,
//     method: 'get',
//     params
//   })
// }
//
// /**
//  * 系统管理-角色管理-角色分配用户
//  */
// export function assginRole (data) {
//   return request({
//     url: `/tscp-operating/optUser/auth/saveUserRole`,
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-角色管理-删除角色权限
//  */
// export function deleteUserInfo (params) {
//   return request({
//     url: `/tscp-operating/optUser/roleUser/${params.roleId}/${params.userId}/delete`,
//     method: 'delete',
//     params
//   })
// }
//
// /**
//  * 系统管理-角色管理-未分配用户查询
//  */
// export function sysLog (params) {
//   return request({
//     url: `/tscp-operating/optLog/list`,
//     method: 'get',
//     params
//   })
// }
//

//
// /**
//  * 系统管理-机构管理-授权方式下拉查询
//  */
// export function sysOrgList () {
//   return request({
//     url: `/tscp-operating/scope/list`,
//     method: 'get'
//   })
// }
//
// /**
//  * 系统管理-机构管理-新增菜单
//  */
// export function sysOrgAdd (data) {
//   return request({
//     url: `/tscp-operating/ccpOrg/list/save`,
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-机构管理-修改菜单
//  */
// export function sysOrgUpdate (data) {
//   return request({
//     url: `/tscp-operating/ccpOrg/list/update`,
//     method: 'post',
//     data
//   })
// }
//
// /**
//  * 系统管理-机构管理-授权方式下拉查询
//  */
// export function sysOrgDelete (id) {
//   return request({
//     url: `/tscp-operating/ccpOrg/list/${id}/delete`,
//     method: 'delete'
//   })
// }
