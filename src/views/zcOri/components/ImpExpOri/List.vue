<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      btnGroup="refresh,search"
      labelWidth="96px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="tableOption.columns"
      :form="tableOption.form"
      :extraParam="extraParam"
      :extraBtns="tableOption.btnGroup"
      :getList="fetchData"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <dialog-erp-goods-ten
      ref="dialogErpGoodsTen"
      :gMark="gMark"
      @ok="handleAddSave"
    >
    </dialog-erp-goods-ten>
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import api from '@/api/crrc/impExpOri'
import DialogErpGoodsTen from './components/DialogErpGoodsTen'
import tableOption from './data'

export default {
  name: 'ImpExpOriList',
  components: {
    DialogErpGoodsTen,
  },
  mixins: [
    listMixin({
      api: {
        delete: api.delete,
        deleteById: api.deleteById,
      },
    }),
  ],
  props: {
    // 货物标志
    gMark: {
      type: String,
      default: 'I', // I-进口物料，E-出口产品
    },
  },
  data () {
    return {
      tableOption: tableOption.call(this),
      currentRow: null,
    }
  },
  computed: {
    extraParam () {
      return {
        gmark: { I: '1', E: '2' }[this.gMark],
      }
    },
  },
  methods: {
    fetchData: api.query,

    handleCurrentChange (row) {
      this.currentRow = row
    },

    handleAdd () {
      this.$refs.dialogErpGoodsTen.open()
    },

    handleAddSave (row) {
      api.insert({
        gdsmtNo: row.gdsMtno, // 物质编码
        gmark: this.extraParam.gmark, // 货物标志
        goodsName: row.gdsNm, // 货物中文名称
        goodsNamee: '', // 货物英文名称
        goodsUnit: row.dclUnitcd, // 中文计量单位
        goodsUnite: '', // 英文计量单位
        hsCode: row.gdecd, // 商品编码
        oriCountry: row.originCountry, // 原产地
      }).then(res => {
        this.$message.success('新增成功！')
        this.toDetail({
          id: res.data.oid,
          action: 'edit',
        })
      })
    },
  },
}
</script>
