<template>
  <div>
    <ListPage
        key="AeoStockList"
        v-show="!isDetail"
        ref="vcTable"
        @pushDetail="handlePushDetail"/>
    <DetailPage
        key="AeoStockDetail"
        v-if="isDetail"
        :params="currentRow"
        :isView="isView"
        @backList="handleBackList"/>
  </div>
</template>
<script>
import ListPage from './PurchaseRequisitionsList'
import DetailPage from './PurchaseRequisitionsDetail'

export default {
  name: 'PurchaseRequisitions',
  components: {
    ListPage,
    DetailPage,
  },
  data () {
    return {
      currentRow: {
        oid: '',
        ieflag: '',
      },
      isDetail: false,
      isView: false,
    }
  },
  computed: {
    params () {
      return Object.assign({
        id: '',
        ieflag: 'E',
        isView: true,
      }, this.$route.query)
    }
  },
  watch: {
    $route () {
      this.openPage()
    }
  },
  methods: {
    openPage () {
      if (this.params.id) {
        this.isDetail = true
        this.isView = this.params.isView
        this.currentRow = {
          oid: this.params.id,
          ieflag: this.params.ieflag,
        }
      }
    },
    handlePushDetail (row = null, isView = false) {
      this.currentRow = { oid: row ? row.oid : '', ieflag: row ? row.ieflag : 'E' }
      this.isDetail = true
      this.isView = isView
    },
    handleBackList () {
      // this.$refs.vcTable.getData()
      this.isDetail = false
    }
  },
  created () {
    this.openPage()
  }
}
</script>
