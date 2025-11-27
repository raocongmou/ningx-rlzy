<template>
  <div class="iframePage">
    <div
      v-for="item in iframeVisitedViews"
      v-show="item.visible"
      :key="item.name"
      :class="item.url.indexOf('entry') === 0?'':'paddingBox'"
      :style="{width: '100%', height: height+'px'}"
    >
      <x-iframe
        :src="item.url"
        height="100%"></x-iframe>
    </div>
  </div>
</template>
<script>
import { getIframeUrlByRoute } from '@/utils/routerMenu'

export default {
  name: 'iframePage',
  data () {
    return {}
  },
  computed: {
    iframeVisitedViews () {
      const iframeRoutes = this.$store.state.tagsView.visitedViews.filter(function (el, index, arr) {
        return (el.name.indexOf('IFRAME-') === 0 || el.name === 'main')
      })
      iframeRoutes.forEach(route => {
        route.visible = this.$route.name === route.name
        if (route.meta) {
          route.url = this.iframeUrl(route)
        }
      })
      return iframeRoutes
    },
    height () {
      return document.body.offsetHeight - 164
    },
  },
  methods: {
    iframeUrl (route) {
      return getIframeUrlByRoute(route)
    },
  },
}
</script>
<style lang="scss" scoped>
.iframePage {
  width: 100%;

  iframe {
    border: none;
  }

  .paddingBox {
    padding: 0
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: all .5s;
}

.slide-enter,
.slide-leave-active {
  opacity: 0;
  transform: translate3d(20px, 0, 0);
}
</style>
