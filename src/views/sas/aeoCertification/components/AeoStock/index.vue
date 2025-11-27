<template>
  <div>
    <AeoStockList
      key="AeoStockList"
      v-show="!isDetail"
      ref="vcTable"
      @pushDetail="handlePushDetail"/>
    <AeoStockDetail
      key="AeoStockDetail"
      v-if="isDetail"
      :params="currentRow"
      :isView="isView"
      @backList="handleBackList"/>
  </div>
</template>
<script>
import AeoStockList from './AeoStockList'
import AeoStockDetail from './AeoStockDetail'

export default {
  name: 'AeoStock',
  components: {
    AeoStockList,
    AeoStockDetail
  },
  data () {
    return {
      currentRow: {
        oid: ''
      },
      isDetail: false,
      isView: false,
    }
  },
  methods: {
    handlePushDetail (row = null, isView = false) {
      this.currentRow = { oid: row ? row.oid : '' }
      this.isDetail = true
      this.isView = isView
    },
    handleBackList () {
      this.$refs.vcTable.getData()
      this.isDetail = false
    }
  }
}
</script>
