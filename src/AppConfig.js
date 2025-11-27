// 项目配置
const entryHost = {
  production: window.location.origin + '/iframe/entry/#/',
  development: window.location.protocol + '//' + window.location.hostname + ':8080/#/'
}
const APPCONFIG = {
  iframeHost: window.location.protocol + '//' + window.location.hostname + ':8501/',
  entryHost: entryHost[process.env.NODE_ENV],
  name: 'ECIS',
  cnName: '宏桥金二关务管理',
  version: '4.8.0'
}

export default APPCONFIG
