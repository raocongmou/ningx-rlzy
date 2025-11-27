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
import { selectZcJmsPrjbaheadWarning, zcJmsPrjbaheadCloseWarning } from '@/api/crrc/zcJmsPrjbahead'

export default {
  mixins: [listMixin(), warnList],
  props: {
    title: {
      type: String,
      default: '下列减免税货物的《征免税证明》将于近期到期，请及时办理延期或其他处理：'
    }
  },
  data () {
    return {
      btnGroup: [
        { key: 'CloseWarn', label: '不再提醒', type: 'warning' }
      ],
      columns: [
        { minWidth: '120', prop: 'cutId', label: '征免税证明编号' },
        { minWidth: '120', prop: 'limitDate', label: '有效时间' }
      ]
    }
  },
  methods: {
    fetchData: selectZcJmsPrjbaheadWarning,
    closeWarn (oid) {
      return zcJmsPrjbaheadCloseWarning(oid)
    }
  }
}
</script>

<style lang="scss" scoped>
@import "../style.scss";
</style>
