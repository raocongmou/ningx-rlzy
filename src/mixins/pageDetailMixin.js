export default {
  props: {
    bookRoute: Object,
  },
  computed: {
    // :key="pageDetailKey" 用于强制更新组件
    pageDetailKey () {
      return (this.bookRoute || this.$route).query._t || Math.random().toString().replace('.', '')
    },
  },
  methods: {
    /**
     * 返回列表
     * @param {boolean} [isUseCache] - 是否刷新页面
     */
    back (isUseCache = false) {
      this.$router.replace((this.bookRoute || this.$route).path, route => {
        route.meta.isUseCache = isUseCache
      })
    },

    /**
     * 刷新页面
     * @param {String|Object} [query] - 为字符串时为ID
     * @param query
     */
    refresh (query) {
      const searchParams = Object.assign(
        {
          id: this.$route.query.id,
          action: this.$route.query.action === 'view' ? 'view' : 'edit',
        },
        typeof query === 'string' ? { id: query } : (query || {}),
      )

      this.$nextTick(() => {
        this.$router.replace({
          path: this.$route.path,
          params: this.$route.params,
          hash: this.$route.hash,
          query: {
            ...this.$route.query,
            ...searchParams,
            _t: Math.random().toString().replace('.', ''),
          },
        })
      })
    },

    handleBack (isUseCache) {
      this.back(isUseCache)
    },
  },
}
