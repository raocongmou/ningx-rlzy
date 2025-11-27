import EmptyPage from '@/views/EmptyPage'

export default {
  components: {
    EmptyPage,
  },
  data () {
    return {
      bookRoute: this.$route,
      currentPage: this.$options.components.EmptyPage,
    }
  },
  computed: {
    cachedPages () {
      return this.$options.components.List.name
    },
  },
  mounted () {
    this.$watch('$route', ({ name, query, meta }) => {
      // if (name === this.$options.name || meta.componentName === this.$options.name) {
      if (this.bookRoute.path === this.$route.path) {
        const comps = this.$options.components
        const nextPage = comps[query._page] || comps.List

        if (this.currentPage.name !== nextPage.name) {
          this.bookRoute = this.$route
          this.currentPage = nextPage
        } else if (this.bookRoute.fullPath !== this.$route.fullPath) {
          this.bookRoute = this.$route
        }
        this.$forceUpdate()
      }
    }, { deep: true, immediate: true })
  },
}
