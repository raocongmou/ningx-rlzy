<template>
  <div>
    <div style="margin-bottom: 10px;">
      <el-button type="primary" size="mini" :disabled="selectedRows.length === 0" @click="handleDelete">删除</el-button>
    </div>
    <el-table
      border
      stripe
      size="small"
      height="320px"
      :data="listD"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        v-for="col in tableOption.columns"
        :key="col.oid"
        :prop="col.prop"
        :type="col.type"
        :label="col.label"
        :min-width="col.minWidth"
      >
        <template v-if="col.prop === 'gqty'" #default="{row}">
          <el-input :value="row[col.prop]" @input="v=>handleInput(row, col.prop, v)" size="mini" />
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { selectZcJmsPrjbalistListByDataNo } from '@/api/crrc/zcJmsPrjbalist'
import {
  selectZcJmsPrjydlistList,
  addZcJmsPrjydlists
} from '@/api/crrc/zcJmsPrjydlist'

export default {
  props: {
    params: {
      type: Object,
      default: () => ({
        dataNo: '', // 表头dataNo
        oldDataNo: '' // 征免税证明编号 (减免税项目申请表"dataNo"字段)
      })
    }
  },
  data () {
    return {
      listD: [],
      selectedRows: [],
      tableOption: {
        columns: [
          { minWidth: '72', prop: 'oid', type: 'selection' },
          { minWidth: '72', prop: 'gno', label: '商品序号' },
          { minWidth: '72', prop: 'ino', label: '商品项号' },
          { minWidth: '96', prop: 'codeTS', label: '商品编码' },
          { minWidth: '120', prop: 'gname', label: '商品名称' },
          { minWidth: '120', prop: 'gmodel', label: '规格型号' },
          { minWidth: '120', prop: 'gqty', label: '申报数量' },
          { minWidth: '72', prop: 'gunit', label: '计量单位' },
          { minWidth: '72', prop: 'oldQty', label: '原数量' },
          { minWidth: '72', prop: 'tradeTotal', label: '申报总价' },
          { minWidth: '120', prop: 'oldTotal', label: '原总价' },
          { minWidth: '72', prop: 'tradeCurr', label: '币制' },
          { minWidth: '120', prop: 'entryId', label: '原进口报关单号' },
          { minWidth: '140', prop: 'passDate', label: '原进口放行日期' }
        ]
      }
    }
  },
  methods: {
    // 加载监管货物子表
    async fetchData (params = {}) {
      const res = await selectZcJmsPrjydlistList({
        dataNo: params.dataNo || this.params.dataNo
      })
      this.listD = res.data
    },

    // 加载减免税项目申请表货物子表
    async fetchOldData (params = {}) {
      const res = await selectZcJmsPrjbalistListByDataNo({
        cutId: params.dataNo || this.params.oldDataNo,
        checkStatus: '3'
      })
      res.data.forEach(item => {
        item.ino = item.gno
        item.oldQty = item.gqty
        item.oldTotal = item.tradeTotal
      })
      if (res.data.length === 0) {
        this.$message.warning('无货物信息！')
      }
      this.listD = res.data
    },

    resetData () {
      this.listD = []
      this.selectedRows = []
    },

    async save (data = {}) {
      const dataNo = data.dataNo || this.params.dataNo
      this.listD.forEach(item => {
        item.dataNo = dataNo
      })
      return addZcJmsPrjydlists(dataNo, this.listD)
    },

    handleSelectionChange (selection) {
      this.selectedRows = selection
    },

    handleDelete () {
      const oidList = this.selectedRows.map(item => item.oid)
      this.listD = this.listD.filter(item => !oidList.includes(item.oid))
    },

    handleInput (rowData, field, value) {
      rowData[field] = value
      rowData.tradeTotal = Math.floor((rowData.oldTotal / rowData.oldQty) * value * 100) / 100
    }
  }
}
</script>
