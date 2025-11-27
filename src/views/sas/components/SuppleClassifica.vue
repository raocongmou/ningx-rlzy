<template>
  <table-card
    ref="tableCard"
    border
    stripe
    tight
    size="small"
    btnGroup="refresh"
    labelWidth="96px"
    :extraParam="params"
    :columns="tableOption.columns"
    :getList="fetchData"
  >
  </table-card>
</template>

<script>
import { selectErpdeclareElements, confirmUpdateSasDocPackageList } from '@/api/sas/docPackage'

export default {
  props: {
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        mtpckEndprdMarkcd: '',
        inputCopNo: '',
        iEFlag: '',
        gdsNm: '',
        gdsSpcfModelDesc: '',
        gdsMtno: '',
        gNo: '',
        normGdsSpcfModelDesc: '',
        itemNo: '',
        oid: ''
      })
    }
  },
  data () {
    return {
      tableOption: {
        columns: [
          { minWidth: '100', prop: 'gdsSeqno', label: '预归类编号', hidden: true },
          { minWidth: '100', prop: 'gdsMtno', label: '物质编码' },
          { minWidth: '100', prop: 'gdecd', label: '商品编码' },
          { minWidth: '120', prop: 'gdsNm', label: '商品名称' },
          { minWidth: '110', prop: 'gdsSpcfModelDesc', label: '规格型号' },
          { minWidth: '150', prop: 'normGdsSpcfModelDesc', label: '规范申报要素' },
          { minWidth: '80', prop: 'brand', label: '品牌1' },
          { minWidth: '80', prop: 'brandTwo', label: '品牌2' },
          { minWidth: '140', prop: 'originCountry', label: '原产地' }
        ]
      }
    }
  },
  methods: {
    fetchData: selectErpdeclareElements,
    save () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        confirmUpdateSasDocPackageList(Object.assign({}, row, {
          oid: this.params.oid,
          seqNo: this.params.seqNo,
          iEFlag: this.params.iEFlag,
          itemNo: this.params.itemNo
        })).then(res => {
          this.$emit('success', res)
        })
      } else {
        this.$message.warning('请选择一条数据！')
      }
    }
  }
}
</script>
