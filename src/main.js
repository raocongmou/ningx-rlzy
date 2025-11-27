import Cookies from 'js-cookie'
import Vue from 'vue'

import ElementUI from 'element-ui'
import locale from 'element-ui/lib/locale/lang/zh-CN' // lang i18n
import vuescroll from 'vuescroll/dist/vuescroll-native'

import * as Utils from './utils'
import APPCONFIG from './AppConfig'

import './globalStyles' // 全部样式

import App from './App'
import store from './store'
import * as filters from './filters' // global filters
import router from './router'

import '@/icons' // icon
import '@/permission' // permission control
import '@/utils/error-log' // error log

import XComponents from './components/XIndex'
import '@/assets/iconFont/iconfont.js'
import Echarts from "echarts";

// set ElementUI lang to EN
Vue.use(ElementUI, {
  size: Cookies.get('size') || 'medium', // set element-ui default size
  locale
})
Vue.use(XComponents)
Vue.use(vuescroll)
// register global utility filters.
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})
Vue.prototype.$bus = new Vue();
Vue.prototype.$echarts = Echarts;
Vue.prototype.$utils = Utils // 全局公共方法
Vue.prototype.$appConfig = APPCONFIG // 全局项目属性
Vue.prototype.$reportConfig = window.location.protocol + '//' + window.location.hostname + ':7868/demo/reportJsp/showReport.jsp'
Vue.config.productionTip = false

Vue.filter('fixed5', function (value) {
  if (!value) {
    return ''
  } else if (isNaN(value)) {
    return value
  } else {
    return parseFloat(value).toFixed(5)
  }
})
new Vue({
  store,
  router,
  render: h => h(App)
}).$mount('#app')
