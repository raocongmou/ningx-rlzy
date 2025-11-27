<template>
  <x-collapse-card title="申报历史">
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      tight
      row-class-name="text-center"
      :extraParam="extraParam"
      :noAutoLoad="true"
      :defaultCkFirstItem="false"
      :checkFirstAfterRefresh="false"
      :columns="columns"
      :getList="fetchData"
      @currentChange="currentChange"
    >
    </table-card>
  </x-collapse-card>
</template>
<script>
import { codMerchClassifyList } from '@/api/crrc/preClassify'
import { selectErpDeclareElement } from '@/api/erp/erpDeclareElements'

export default {
  data () {
    return {
      gdecd: '',
      formData: {},
      formFields: [],
      rowData: {},
      extraParam: {},
      columns: [
        { prop: 'isUsefule', label: '是否有效', align: 'center', minWidth: '80px' },
        { prop: 'gdsSeqno', label: '预归类编号', align: 'center', minWidth: '100px' },
        { prop: 'gdsMtno', label: '企业原始料号', align: 'center', minWidth: '120px' },
        { prop: 'gdecd', label: '商品编码', align: 'center', minWidth: '100px' },
        { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '160', showOverflowTooltip: true },
        { prop: 'brandName', label: '品牌', align: 'center', minWidth: '80px' },
        { prop: 'gdsSpcfModelDesc', label: '规格型号', align: 'center', minWidth: '200px', showOverflowTooltip: true },
        { prop: 'normGdsSpcfModelDesc', label: '规范申报', align: 'center', minWidth: '200px', showOverflowTooltip: true },
        { prop: 'updateName', label: '归类操作人', align: 'center', minWidth: '100px' },
        { prop: 'updateTime', label: '归类日期', align: 'center', minWidth: '160px' }
      ]
    }
  },
  methods: {
    fetchData: selectErpDeclareElement,
    query (params) {
      this.extraParam = params
      this.$refs.tableCard.query(params)
    },
    currentChange (row) {
      this.rowData = row
      this.gdecd = row.gdecd
      let modelStr = this.rowData.normGdsSpcfModelDesc.split('|')
      codMerchClassifyList({ codeTs: this.rowData.gdecd }).then(res => {
        let newArr = []
        newArr = res.data.map((e, idx) => {
          return {
            name: 'e' + idx,
            label: e.element,
            type: 'text',
            value: modelStr[idx],
            oid: e.oid || ''
          }
        })
        this.formFields = newArr
        this.$emit('setData', row.gdecd, this.formFields, row, row.gdsNm)
      })
    }
  }
}
</script>
<style scoped>
.formBox-title {
  padding: 12px 15px;
  border-bottom: 1px solid #ccc;
  font-size: 15px;
}
</style>
