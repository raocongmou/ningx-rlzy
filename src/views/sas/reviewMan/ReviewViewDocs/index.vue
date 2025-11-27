<template>
  <div>
    <div class="action-bar">
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="handleBack"
      >返回
      </el-button>
      <el-button size="mini" type="primary" icon="el-icon-s-check" @click="handleReview">复核</el-button>
      <el-button size="mini" type="primary" icon="el-icon-refresh-left" @click="handleRetreatReview">退复核</el-button>
    </div>

    <x-iframe
      v-if="url"
      :src="url"
      :key="url"
      :height="height + 'px'"
    />

    <component
      v-else
      :is="currentComponent"
    />

    <!-- 复核、退复核-->
    <review-operation
      ref="reviewOperation"
      :billOid="this.billOid"
      :dialogReviewTitle="dialogReviewTitle"
      @getData="handleBack"
    />
  </div>
</template>

<script>
import authPages from '@/router/authPages'
import store from '@/store'
import { flatRoutes } from '@/utils/auth'
import { getIframeUrlByRoute } from '@/utils/routerMenu'
import { getSasReviewFlowByBillOid } from '@/api/sas/reviewFlow'
import ReviewOperation from '@/views/sas/reviewMan/components/ReviewOperation'

export default {
  name: 'ReviewViewDocs',
  components: {
    ReviewOperation,
  },
  data () {
    return {
      dialogReviewTitle: '1',
      currentComponent: authPages.EmptyPage,
      url: '',
      infoD: {},
    }
  },
  computed: {
    billOid () {
      return this.$route.query._billOid
    },
    height () {
      return document.body.offsetHeight - 212
    },
  },
  methods: {
    fetchData () {
      getSasReviewFlowByBillOid(this.billOid).then(res => {
        this.infoD = res.data
      })
    },
    handleBack () {
      this.$store.dispatch('tagsView/delView', this.$route).then(({ visitedViews }) => {
        this.$router.push('/sas/reviewMan/reviewFlow', route => {
          route.meta.isUseCache = true
        })
      })
    },
    handleReview () {
      this.dialogReviewTitle = '1'
      this.$refs.reviewOperation.openDialogReview(this.dialogReviewTitle)
    },
    handleRetreatReview (btn) {
      const row = this.infoD
      if (['10', '11'].includes(row.reviewrType + '') && ['2'].includes(row.reviewrStatus + '')) {
        this.$message.warning('已提交关务不能退审！')
      } else {
        this.$refs.reviewOperation.openDialogReview('2')
      }
    },
  },
  mounted () {
    this.fetchData()
  },
  beforeRouteEnter (to, from, next) {
    store.dispatch('tagsView/delView', to).then(() => {
      const routes = flatRoutes(store.getters.permission_routes)
      const currentRoute = Object.assign({}, routes.find(route => route.path === to.query._path))
      to.meta.componentName = currentRoute.name
      to.meta.title = `单证资料（${(currentRoute.meta || {}).title || ''}）`
      currentRoute.query = to.query

      next(vm => {
        if (currentRoute.name && currentRoute.name.indexOf('IFRAME-') === 0) {
          vm.url = getIframeUrlByRoute(currentRoute)
          vm.currentComponent = authPages.EmptyPage
        } else {
          vm.url = ''
          vm.currentComponent = authPages[currentRoute.component] || authPages.page404
        }
        vm.$forceUpdate()
      })
    })
  },
}
</script>

<style scoped>
.action-bar {
  padding: 20px 20px 0
}
</style>
