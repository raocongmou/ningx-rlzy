<template>
  <div class="warn-box">
    <div class="warn-box__title">{{ title }}</div>
    <table-card
      ref="tableCard"
      stripe
      tight
      noPagination
      size="mini"
      height="auto"
      :visualHeight="0"
      :columns="columns"
      :getList="fetchData"
      :actionColumns="btnGroup"
      @action="handleAction"
    >
    </table-card>
  </div>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import warnList from '../mixins/warnList'
import { selectZcJmsPrjbalistWarning, zcJmsPrjbalistCloseWarning } from '@/api/crrc/zcJmsPrjbalist'

export default {
  mixins: [listMixin(), warnList],
  props: {
    title: {
      type: String,
      default: '下列减免税货物的监管期限将于近期到期，请及时处理：'
    }
  },
  data () {
    return {
      columns: [
        { minWidth: '120', prop: 'cutId', label: '征免税证明编号' },
        { minWidth: '120', prop: 'gno', label: '商品序号' },
        { minWidth: '120', prop: 'goodsNo', label: '物资编码' },
        { minWidth: '120', prop: 'codeTS', label: '商品编码' },
        { minWidth: '120', prop: 'gname', label: '商品名称' },
        { minWidth: '120', prop: 'entryId', label: '进口报关单号' },
        { minWidth: '120', prop: 'passDate', label: '进口放行日期' },
        { minWidth: '120', prop: 'gdsYear', label: '货物监管年限' }
      ]
    }
  },
  methods: {
    fetchData: selectZcJmsPrjbalistWarning,
    closeWarn (oid) {
      return zcJmsPrjbalistCloseWarning(oid)
    }
  }
}
</script>

<style lang="scss" scoped>
@import "../style.scss";
</style>
