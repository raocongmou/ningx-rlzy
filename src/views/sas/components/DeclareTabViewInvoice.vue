<template>
  <div class="bill--box">
    <div class="edit-box" v-if="editableColumns.length > 0 && isEdit">
      <div style="margin-bottom: 10px">
        <el-button
          type="primary"
          size="mini"
          icon="el-icon-document-add"
          :loading="loadingSaveBtn"
          :disabled="isChecked === 0"
          @click="handleSave()"
        >保存
        </el-button>
        <el-button :loading="loading" type="primary" size="mini" @click="handleOCR">OCR识别</el-button>
      </div>
      <!-- 装箱单可编辑表头 -->
      <DeclareTabViewInvoiceHeadForm
        ref="declareTabViewInvoiceHeadForm"
        style="margin-bottom: 10px"
        :headId="headId"
        :params="params"
        v-if="params.edocCode === '00000002'"
      />
      <!-- 可编辑表格 -->
      <table-card
        ref="formTableCard"
        border
        stripe
        tight
        no-pagination
        size="small"
        height="auto"
        :defaultCkFirstItem="false"
        :extraParam="tableQueryNoPage"
        :columns="[]"
        :getList="isHead ? fetchHeadData : fetchData"
      >
        <el-table-column
          v-for="col in editableColumns"
          :key="col.prop"
          :type="col.type"
          :prop="col.prop"
          :label="col.label"
        >
          <template #default="{row, column}" v-if="col.prop">
            <span v-if="col.disabled">{{ col.formatter ? col.formatter(row) : row[column.property] }}</span>
            <x-filter-select
              v-else-if="optionDataSource[column.property]"
              v-model="row[column.property]"
              size="mini"
              :list="optionDataSource[column.property]"
            />
            <el-input
              v-else
              v-model="row[column.property]"
              size="mini"
              @input="v => { handleFormTableChange(column.property, v) }"
            />
          </template>
        </el-table-column>
      </table-card>
    </div>

    <table-card
      ref="tableCard"
      style="margin-top: 20px;"
      border
      stripe
      tight
      size="small"
      btnGroup="refresh"
      :height="isEdit ? 'auto' : '540px'"
      :extraParam="tableQuery"
      :columns="columns"
      :getList="fetchData"
      :showSelection="true"
      :defaultCkAll="true"
      @load="handleLoad"
      @selectionChange="selectionChange"
    >
      <div slot="footer" style="float: left;margin-top: -25px">
        <span v-if="this.params.edocCode === '00000004' || this.params.edocCode === '00000001'">
          本次数量合计：{{ totalQtySum }} &emsp;总金额合计：{{ totalAmountSum }}
        </span>
        <span v-else>
          本次数量合计：{{ totalQtySum }}
        </span>
      </div>
    </table-card>

    <p v-if="isEdit && params.edocCode !== '00000004'">
      <el-checkbox
        v-model="isChecked"
        :true-label="1"
        :false-label="0"
      >已核对以上信息
      </el-checkbox>
      <span style="color: red"> (注：只有勾选这个后才允许暂存单证)</span>
    </p>

  </div>
</template>

<script>
import { debounce } from '@/utils'
import { objectFill } from '@/utils/commonFn'
import * as api from '@/api/sas/docPackage'
import { loadDataSource } from '@/api/redis'
import { updateSasDocHead, getSasDocHeadList } from '@/api/sas/docHead'
import DeclareTabViewInvoiceHeadForm from './DeclareTabViewInvoiceHeadForm'
import { ocr } from '@/api/crrc/entBillManager'

export default {
  name: 'DeclareTabViewInvoice',
  components: {
    DeclareTabViewInvoiceHeadForm,
  },
  inject: ['internalTabRefresh', 'refreshDetail'],
  props: {
    docType: String,
    headId: String,
    iEFlag: String,
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        edocCode: '', // 单据类型
      }),
    },
  },
  data () {
    return {
      isChecked: 0,
      loadingSaveBtn: false,
      optionDataSourceKey: {
        wrapType: 'codCusPackingtype',
      },
      optionDataSource: {
        wrapType: [],
      },
      totalQtySum: 0,
      totalAmountSum: 0,
      loading: false,
    }
  },
  computed: {
    isEdit () {
      return this.docType !== 'view'
    },
    // 是否查询表头列表（提运单）
    isHead () {
      return this.params.edocCode === '00000003'
    },
    tableQueryNoPage () {
      const data = objectFill({
        seqNo: '',
        pageSize: 10000,
      }, this.params)
      if (this.isHead) {
        data.isFilter = 1
      } else {
        data.isSelectHead = true
      }
      return data
    },
    tableQuery () {
      const data = objectFill({
        seqNo: '',
      }, this.params)
      if (this.isHead) {
        data.isFilter = 1
      } else {
        data.isSelectHead = true
      }
      return data
    },
    editableColumns () {
      const indexColumn = { type: 'index', label: '序号', fixed: 'left', width: '60px' }
      const columnList = {
        // 发票
        '00000001': [
          indexColumn,
          { prop: 'overseasCode', label: '发票号', width: '160px' },
        ],
        // 装箱单
        '00000002': [
          indexColumn,
          { prop: 'wrapType', label: '包装种类', width: '120px' },
          { prop: 'boxNum', label: '单位数量', width: '120px' },
          { prop: 'netWt', label: '商品净重', width: '120px' },
          { prop: 'grossWt', label: '毛重', width: '120px' },
          {
            prop: 'unitNetWt',
            label: '单位净重',
            width: '120px',
            disabled: true,
            formatter: (row) => {
              row.unitNetWt = row.netWt / row.boxNum
              if (row.unitNetWt) {
                return row.unitNetWt.toFixed(3)
              } else {
                return ''
              }
            },
          },
        ],

        // 提运单
        '00000003': [
          indexColumn,
          { prop: 'billNo', label: '提单号' },
        ],

        // 合同
        '00000004': [],
      }
      return columnList[this.params.edocCode] || [indexColumn]
    },
    columns () {
      const indexColumn = { type: 'index', label: '序号', fixed: 'left', width: '60px' }
      const columnList = {
        // 发票
        '00000001': [
          indexColumn,
          { prop: 'overseasCEname', label: '境外收发货人名称', width: '160px' },
          // { prop: 'f2', label: '境外收发货人电话', width: '160px' },
          { prop: 'overseasDr', label: '境外收发货人地址', width: '160px' },
          { prop: 'contrNo', label: '合同号', width: '110px' },
          { prop: 'tradeScpe', label: '贸易条款', width: '70px' },
          { prop: 'gdsMtno', label: '物资编码', width: '100px' },
          { prop: 'gdsNm', label: '商品名称', width: '100px' },
          { prop: 'gdsSpcfModelDesc', label: '规格型号', width: '160px' },
          { prop: 'entQty', label: '企业单位数量', width: '100px' },
          { prop: 'entUnitcd', label: '企业计量单位', width: '120px' },
          { prop: 'dclUprcAmt', label: '企业单价', width: '120px' },
          { prop: 'dclTotalAmt', label: '企业总价', width: '120px' },
          { prop: 'originCountryNm', label: '原产国', width: '120px' },
        ],
        // 装箱单
        '00000002': [
          indexColumn,
          { prop: 'gdsMtno', label: '物资编码', width: '100px' },
          { prop: 'gdsNm', label: '商品名称', minWidth: '100px' },
          { prop: 'gdsSpcfModelDesc', label: '规格型号', width: '160px' },
          { prop: 'entQty', label: '企业单位数量', width: '100px' },
        ],

        // 提运单
        '00000003': [
          indexColumn,
          // { prop: 'tradeCountry', label: '启运国', width: '120px' },
          { prop: 'distinatePort', label: '运抵国内港口', width: '120px' },
          { prop: 'gdsMtno', label: '物资编码', width: '100px' },
          { prop: 'gdsNm', label: '商品名称', minWidth: '160px' },
          { prop: 'gdsSpcfModelDesc', label: '规格型号', minWidth: '160px' },
          { prop: 'entQty', label: '企业单位数量', width: '100px' },
        ],

        // 合同
        '00000004': [
          indexColumn,
          { prop: 'contrNo', label: '合同号', width: '110px' },
          { prop: 'tradeScpe', label: '贸易条款', width: '70px' },
          { prop: 'gdsMtno', label: '物资编码', width: '100px' },
          { prop: 'gdsNm', label: '商品名称', minWidth: '160px' },
          { prop: 'gdsSpcfModelDesc', label: '规格型号', width: '160px' },
          { prop: 'entQty', label: '企业单位数量', width: '100px' },
          { prop: 'entUnitcd', label: '企业计量单位', width: '120px' },
          { prop: 'dclUprcAmt', label: '企业单价', width: '120px' },
          { prop: 'dclTotalAmt', label: '企业总价', width: '120px' },
        ],
      }

      return columnList[this.params.edocCode] || []
    },
  },
  mounted () {
    loadDataSource(this.optionDataSourceKey).then(res => {
      this.optionDataSource = res
    })
  },
  methods: {
    fetchData: api.getPackageList,
    fetchHeadData: getSasDocHeadList,
    handleOCR () {
      this.loading = true
      ocr(this.params.oid, this.params.seqNo, this.params.edocCode).then(data => {
        this.$message.success(data.message)
        this.$refs.formTableCard.refresh()
      }).catch((data) => {
        this.$message({ type: 'error', message: data.message })
      }).finally(() => {
        this.loading = false
      })
    },
    // 保存
    async handleSave () {
      this.loadingSaveBtn = true
      try {
        await this.saveForm()
        if (this.$refs.declareTabViewInvoiceHeadForm) {
          await this.$refs.declareTabViewInvoiceHeadForm.save()
          this.refreshDetail()
        } else if (this.isHead) {
          this.refreshDetail()
        } else {
          this.internalTabRefresh()
        }
        this.$message.success('保存成功！')
      } finally {
        this.loadingSaveBtn = false
      }
    },
    // table获取后台数据后的回调函数,resData为后台数据res.data。默认全部选中复选框，计算所有记录的总数量+总金额
    handleLoad (resData) {
      this.selectionChange(resData)
    },
    saveForm () {
      const tableData = this.$refs.formTableCard.getAllRows()

      const rowFields = {
        oid: '',
        seqNo: '',
      }

      this.editableColumns.forEach(col => {
        if (col.prop) {
          rowFields[col.prop] = ''
        }
      })

      const formData = tableData.map(row => {
        return objectFill({
          ...rowFields,
          decDocNo: '',
          preEntryId: '',
        }, row)
      })

      if (this.isHead) {
        formData[0].updateType = '1'
        return updateSasDocHead(formData[0])
      } else {
        return api.updatePackageListBatch(formData, this.params.edocCode)
      }
    },
    selectionChange (rows) {
      // console.log('selectionChange.rows=', rows.length)
      // 计算总数量
      if (rows && rows.length > 0) {
        this.totalQtySum = rows.reduce((pre, curr) => {
          let preQty = pre.entQty ? parseInt(pre.entQty) : 0
          let currQty = curr.entQty ? parseInt(curr.entQty) : 0
          return { entQty: preQty + currQty }
        }).entQty
      } else {
        this.totalQtySum = 0
      }
      // 只有'合同'和'发票'要计算总金额
      if (this.params.edocCode === '00000004' || this.params.edocCode === '00000001') {
        if (rows && rows.length > 0) {
          this.totalAmountSum = rows.reduce((pre, curr) => {
            let preAmt = pre.dclTotalAmt ? parseFloat(pre.dclTotalAmt) : 0
            let currAmt = curr.dclTotalAmt ? parseFloat(curr.dclTotalAmt) : 0
            return { dclTotalAmt: preAmt + currAmt }
          }).dclTotalAmt
          this.totalAmountSum = Number(this.totalAmountSum).toFixed(4)
        } else {
          this.totalAmountSum = 0
        }
      }
    },
    handleFormTableChange: debounce(function (field, value) {
      // 计算总毛重
      if (this.iEFlag === 'I' && field === 'grossWt' && this.$refs.declareTabViewInvoiceHeadForm) {
        const tableData = this.$refs.formTableCard.getAllRows()
        const totalGrossWt = tableData.reduce((v, i) => v + (+i.grossWt), 0)
        this.$refs.declareTabViewInvoiceHeadForm.setFieldValue('totalGrossWt', totalGrossWt)
      }
    }),
  },
  created () {
  },
}
</script>
<style>
.with-btn-box {
  position: relative;
}

.with-btn-box button {
  position: absolute;
  z-index: 2;
  top: 50%;
  transform: translateY(-50%);
  right: 2px;
}

.with-2-btn-box input.el-input__inner {
  padding-right: 30px;
}
</style>
