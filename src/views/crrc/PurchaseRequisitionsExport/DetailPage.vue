<template>
  <div>
    <DetailPage
        key="AeoStockDetail"
        :params="{ oid: params.id, ieflag: params.ieflag }"
        :isView="params.isView"/>
  </div>
</template>
<script>
import DetailPage from '../PurchaseRequisitions/PurchaseRequisitionsDetail'

export default {
  components: {
    DetailPage,
  },
  data () {
    return {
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
}
</script>
