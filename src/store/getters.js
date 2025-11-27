const getters = {
  sidebar: state => state.app.sidebar,
  size: state => state.app.size,
  device: state => state.app.device,
  visitedViews: state => state.tagsView.visitedViews,
  cachedViews: state => state.tagsView.cachedViews,
  token: state => state.user.token,
  avatar: state => state.user.avatar,
  loginName: state => state.user.loginName,
  name: state => state.user.name,
  realName: state => state.user.realName,
  inputCopName: state => state.user.inputCopName,
  userId: state => state.user.id,
  // userInfo: state => state.user.info,
  userInfo: state => state.user.userInfo,
  copGbCode: state => state.user.info.copGbCode,
  taskcardCacheData: state => state.user.taskcardCacheData,
  permission_routes: state => {
    const project = state.permission.projects.find(el => el.projectCode === state.permission.menuKey)
    return project ? state.permission.routes.concat(project.data) : state.permission.routes
  },
  projects: state => state.permission.projects,
  menuKey: state => state.permission.menuKey,
  btnFlags: state => state.permission.btnFlags,
  errorLogs: state => state.errorLog.logs,
  printPagination: state => state.print.pagination,
}
export default getters
