<template>
  <div>
    <h6 style="margin: 0">商品料号情况</h6>
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      no-auto-load
      height="260"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extraBtns="btnGroup"
      :columns="oriData.tableDataPaneFourth.columns"
      :getList="fetchData"
      :extraParam="extraParam"
      @row-click="handleRowClick"
      @extraBtnAction="handleToolBtnClick"
      @load="handleTableCardLoad">
    </table-card>

    <h6 style="margin: 20px 0 0">成品对应情况</h6>
    <table-card
      v-show="currentRow"
      ref="tableCardDetail"
      class="x-table-card--inside"
      border
      no-auto-load
      height="260"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableDataPaneSecond.columns"
      :getList="fetchData2"
      :extraParam="extraParam">
    </table-card>
  </div>
</template>
<script>
import * as api from '@/api/rep/invImgDto'
import * as api2 from '@/api/rep/repPreUcnsDt'
import TableCard from '@/components/TableCard'
import oriData from './data'

export default {
  components: {
    TableCard
  },
  props: {
    extraParam: Object
  },
  data () {
    return {
      oriData,
      btnGroup: [
        // { key: 'get', label: '试算', type: 'primary' },
        { key: 'Push', label: '推送试算单损耗', type: 'primary' },
      ],
      currentRow: null
    }
  },
  methods: {
    fetchData (v) {
      return api.selectInvImgDtoList(v)
    },
    fetchData2 (v) {
      v = { ...v, mtpckGdsMtno: this.currentRow.gdsMtno }
      return api2.repPreUcnsDtList(v)
    },
    _validEmsNo (callback) {
      if (this.extraParam.emsNo) {
        callback()
      } else {
        this.$message.warning('请选择账册编号')
      }
    },
    handleTableCardLoad (rows) {
      if (rows.length > 0) {
        this.handleRowClick(rows[0])
      } else {
        this.currentRow = null
      }
    },
    handleRowClick (row, event, column) {
      this.currentRow = row
      this.$refs.tableCardDetail.query()
    },
    query () {
      return this.$refs['tableCard'].query()
    },
    handlePush () {
      this._validEmsNo(() => {
        api2.repPreUcnsDtList(this.extraParam).then(res => {
          if (+res.total) {
            api2.pushUcnsDt({ emsNo: this.extraParam.emsNo })
          } else {
            this.$message.warning('没有单损耗数据！')
          }
        })
      })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>
