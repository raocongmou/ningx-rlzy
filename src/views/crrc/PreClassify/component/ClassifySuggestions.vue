<template>
  <x-collapse-card title="归类建议">
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      tight
      row-class-name="text-center"
      :defaultCkFirstItem="false"
      :checkFirstAfterRefresh="false"
      :extraParam="extraParam"
      :noAutoLoad="true"
      :columns="columns"
      :getList="fetchData"
      @currentChange="currentChange">
    </table-card>
  </x-collapse-card>
</template>

<script>
import { getCodCusClassifyList } from '@/api/codCus'
import { codMerchClassifyList } from '@/api/crrc/preClassify'

export default {
  name: 'classifySuggestions',
  data () {
    return {
      extraParam: {
        gName: '',
        codeT: '',
        classSpec: ''
      },
      columns: [
        { prop: 'codeT', label: '商品编码', align: 'center', width: '80px' },
        { prop: 'codeS', label: '附加码', align: 'center', width: '100px' },
        { prop: 'gName', label: '商品名称', align: 'center', width: '240px', showOverflowTooltip: true },
        { prop: 'classSpec', label: '归类描述', showOverflowTooltip: true }
      ]
    }
  },
  methods: {
    fetchData: getCodCusClassifyList,

    currentChange (row) {
      const gdecd = row.codeT + row.codeS
      codMerchClassifyList({ codeTs: gdecd }).then(res => {
        let newArr = []
        newArr = res.data.map((e, idx) => {
          return {
            name: 'e' + idx,
            label: e.element,
            type: 'text',
            value: '',
            oid: e.oid || ''
          }
        })
        this.formFields = newArr
        this.$emit('setData', gdecd, this.formFields, row, row.gName)
      })
    },

    query (params = {}) {
      this.extraParam = Object.assign({}, this.extraParam, params)
      this.$refs.tableCard.query(this.extraParam)
    }
  }
}
</script>
