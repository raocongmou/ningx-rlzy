const path = require('path')

/**
 * 目录地址拼接
 * @param dir
 * @returns {string}
 */
function resolve (dir) {
  return path.join(__dirname, dir)
}

/**
 * 自定义webpack配置
 */
module.exports = {
  productionSourceMap: false,
  // webpack-dev-server 相关配置
  devServer: {
    disableHostCheck: true,
    port: 8523,
    proxy: {
      '/api/ccp-uaa/': {
        target: 'http://172.16.0.185:9999',
        pathRewrite: { '^/api/ccp-uaa/': '/ccp-uaa/' },
        changeOrigin: true
      },
      '/api/ccp-system/': {
        target: 'http://172.16.0.185:9023',
        pathRewrite: { '^/api/ccp-system/': '/ccp-system/' },
        changeOrigin: true
      },
      '/api/tscp-information/': {
        target: 'http://172.16.0.185:9026',
        pathRewrite: { '^/api/tscp-information/': '/tscp-information/' }
      },
      '/api/tscp-homeconfig/': {
        target: 'http://172.16.0.185:9022',
        pathRewrite: { '^/api/tscp-homeconfig/': '/tscp-homeconfig/' },
        changeOrigin: true
      },
      '/api/tscp-enterprise/': {
        target: 'http://172.16.0.185:9025',
        pathRewrite: { '^/api/tscp-enterprise/': '/tscp-enterprise/' },
        changeOrigin: true
      },
      '/api/tscp-operating/': {
        target: 'http://172.16.0.185:9020', // 通过网关
        pathRewrite: { '^/api/tscp-operating/': '/tscp-operating/' },
        changeOrigin: true
      },
      '/pbReport/': {
        target: 'http://172.16.0.121:9021',
        changeOrigin: true
      },
      '/reportApi/': {
        target: 'http://172.16.0.185:8866',
        pathRewrite: { '^/reportApi/': '/' },
        changeOrigin: true
      },
      '/api/tscp-filesystem/': {
        target: 'http://172.16.0.220:9090',
        pathRewrite: { '^/api/tscp-filesystem/': '/tscp-filesystem/' }
      },
    },
    // proxy: {
    //   '^/api/': {
    //     // target: 'http://172.16.0.79:8860', // 网关8872
    //     target: 'http://172.16.0.185:8866', // 网关8872
    //     pathRewrite: { '^/api/': '/' }
    //   }
    // }
  },
  // Webpack 相关配置
  chainWebpack: config => {
    // 原有的svg文件处理排除svg图标目录
    const svgRule = config.module.rule('svg')
    svgRule.exclude.add([resolve('src/icons')])

    // svg-icon 图标合并
    config.module.rule('svg-icon')
      .test(/\.svg$/)
      .include.add([resolve('src/icons')]).end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })

    // 加载打印的css字符串
    const scssRule = config.module.rule('scss')
    scssRule.exclude.add([resolve('src/styles/dart')])
    config.module.rule('dart-scss')
      .test(/\.scss$/)
      .include.add([resolve('src/styles/dart')]).end()
      .use('css-loader')
      .loader('css-loader').end()
      .use('postcss-loader')
      .loader('postcss-loader').end()
      .use('sass-loader')
      .loader('sass-loader')
      .options({
        implementation: require('sass')
      }).end()
  }
}
