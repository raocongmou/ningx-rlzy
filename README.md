猛点--[优雅查看.md文档](https://typora.io/#windows)

[TOC]
---

# 开发指南

> 这是一个vue后台模板，开发时需要在本地安装 [node](http://nodejs.org/) 和 [git](https://git-scm.com/) ，技术栈基于 [ES2015+](http://es6.ruanyifeng.com/)、[vue](https://cn.vuejs.org/index.html)、[vuex](https://vuex.vuejs.org/zh-cn/)、[vue-router](https://router.vuejs.org/zh-cn/) 和 [element-ui](https://github.com/ElemeFE/element)，请提前了解和学习这些知识

## 一、安装与开发

``` bash
# 安装
npm install

# 热加载开发 localhost:8080
npm run serve

# 发布构建
npm run build

# 代码检查
npm run lint
```
有关如何工作的详细说明，请参阅“Vue CLI 3”的 [指南](https://cli.vuejs.org/zh/guide/) 和 [文档](https://cli.vuejs.org/zh/config/)。 



## 二、目录结构

``` powershell
-dist              # 用于发布文件（发布构建后自动生成）
-node_modules      # npm包目录（安装项目时自动生成）
-public
	+static          # 静态资源(一般用绝对路径来引用，如：<img src='/static/img/1.jpg'/>)
	favicon.ico      # 网站图标
	index.html       # 首页入口文件
-src                 # 源码文件夹
	+api             # 服务接口
	+assets          # 资源文件夹，一般要通过加载器处理的静态资源
	+components      # 全局可复用组件
	+filters         # 全局过滤器
	+icons           # svg图标
	-router          # 页面路由配置文件夹
		authPages.js        # 权限页面配置（登录后才能查看的页面）
		authRouterMap.json  # 权限页面路由配置（发布的后，这个json配置应该是通过接口返回来的）
		index.js            # 页面路由配置
	+store           # 页面vuex配置文件夹
	+styles          # 页面样式
	+utils           # 工具文件夹
	+views           # 页面组件
	App.vue          # 页面根组件
	mani.js          # 项目入口文件
	permission.js    # 路由权根
.browserslistrc      # 浏览兼容配置（js编译器，css转换器会根据这里的配置做兼容转换）
.editorconfig        # 设置编辑器的代码规范(vs Code需要安装editorConfig插件)
.env.development     # 环境变量（开发）
.env.production      # 环境变量（发布构建）
.eslintrc.js         # ESLint代码风格配置
.eslintignore        # ESLint忽略列表
babel.config.js      # JavaScript编译器配置
postcss.config.js    # postcss配置
package.json         # 项目依赖配置文件
README.md            # 说明文档
vue.config.js        # 项目参数配置（详情：https://cli.vuejs.org/zh/config/）
```
以一个文件的方式使用解析好的webpack配置：

```powershell
<projectRoot>/node_modules/@vue/cli-service/webpack.config.js
```



##三、新增页面

###3.1、配置路由
分普通页面与权限页面两种路由配置（权限页面登录后才能访问）
> **如：新增一个TableList页面**

**1）增加普通路由**
在 `src/router/index.js` 中增加你需要添加的路由。

```js
{
  path: '/table',
  component: Layout,
  redirect: '/table/tableList',
  meta: { title: 'table', icon: 'table' },
  children: [
    {
      path: 'tableList',
      component: () => import('@/views/table/TableList'),
      name: 'TableList',
      meta: { title: 'Table list' }
    }
  ]
}
```

**2）增加权限路由**

1.首先在 `src/router/authPages.js` 配置权限页面

```js
import Layout from '@/views/layout/Layout'

export default {
  'Layout': Layout,
  // (TableList 页面)
  'TableList': () => import('@/views/table/TableList'),
}
```
2. 在`src/router/authRouterMap.js` 配置路由

```js
{
  path: '/table',
  component: 'Layout',
  redirect: '/table/tableList',
  meta: { title: 'table', icon: 'table' },
  children: [
    {
      path: 'tableList',
      component: 'TableList',
      name: 'TableList',
      meta: { title: 'Table list' }
    }
  ]
}
```

### 3.2、新增view

新增完路由之后不要忘记在 `src/views` 文件下 创建对应的文件夹，一般性一个路由对应一个文件，该模块下的功能组件建议在本文件夹下创建一个`components`文件夹，各个功能模块维护自己的`components`组件。

```powershell
- views/
   - table/
       - TableList
           + components/
           index.vue
```




## 四、和服务端进行交互

###4.1、api相关文件

```powershell
.env.development     # 开发时环境变量
.env.production      # 发布时环境变量
vue.config.js        # 项目webpack构建配置
- src
	-api               # 所有数据请求接口请务必放在这个文件中
		tablePage.js   # table页面相关数据的请求接口
	-views
		TablePage.vue  # table页面组件

```

###4.2、新增api

为了方便管理维护，统一的请求处理都放在 `src/api` 文件夹中，并且一般按照 model 纬度进行拆分文件，如： 

```powershell
- src
    -api               # 所有数据请求接口请务必放在这个文件中
        tablePage.js   # table页面相关数据的请求接口
    -views
        TablePage.vue  # table页面组件

```
**src/api/tablePage.js：**

```javascript
import request from '@/utils/request'

export function getList (params) {
  return request({
    url: '/table/list',
    method: 'get',
    params
  })
}
```

**src/views/TablePage.vue：**

```javascript
import { getList } from '@/api/table'
export default {
  data () {
    return {
      list: [],
      listLoading: true
    }
  },
  methods: {
    fetchData () {
      this.listLoading = true
      getList().then(response => {
        this.list = response.data.items
        this.listLoading = false
      })
    }
  },
  created () {
    this.fetchData()
  }
}
```



###4.3、环境变量

`.env.development`文件

```powershell
VUE_APP_BASE_API=/api
```

在代码中使用环境变量(只有以 `VUE_APP_` 开头的变量才能在代码中使用)

```javascript
const base = process.env.VUE_APP_BASE_API
```

发布后环境变量会生成一个常量

```javascript
const base = "/api"
```

###4.4、API代理

可以使用代理，接口服务器就不需要再做跨域设置

`.env.development`

```powershell
#数据服务接口的根地址
VUE_APP_BASE_API=/api
```

`vue.config.js`

```javascript
module.exports = {
  devServer: {
    port: 8080,
    proxy: {
      '/api/': {
        target: 'http://172.16.0.26:8090',
        pathRewrite: { '^/api/': '/bssp-admin/' }
      }
    }
  }
}
```



## 五、开发规范

###5.1、JavaScript 代码规范

- 项目中已经引用了ESLint检查工具
- 使用的是[standard标准](https://github.com/standard/standard/blob/master/docs/README-zhcn.md)

###5.2、vue开发的相关规范

- 请大家都阅读一下[vue官方的风格指南](https://cn.vuejs.org/v2/style-guide/)

###5.3、vue组件开发时命名与目录组织

1.所有组件都必须大写字母开 **(PascalCase)** 

```powershell
MyComponent.vue
```

2.基础组件名（松耦合）以“X”前缀开头，并放在src/components文件夹中

```powershell
XButtom.vue
```

3.紧密耦合的组件名

```powershell
components/
    - TodoList/
        - components
            Item.vue
            ItemButton.vue
        index.vue
```

4.用于归类的文件夹名称请用小写字母开头**（camelCase）** 

```powershell
views/
    - excel/
        - ExportExcel
            index.vue
        - UploadExcel
            index.vue
```
