<template>
  <el-dialog class="el-dialog--table"
             width="760px"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <div slot="title">选择船名航次<span class="text-danger">（注：装货港为盐田(CNYTN)，船舶类型为驳船的，请先与客服联系确认再申请）</span></div>
    <el-form
      class="x-form-min"
      ref="vcSearchForm"
      :model="formD"
      :inline="true"
      size="mini"
      style="padding: 5px 0"
      @keydown.down.native="handleToggleCurrentRow">
      <el-form-item label="船名" prop="vesselEn">
        <el-input ref="vcFieldFirst"
                  v-model="formD.vesselEn"
                  v-x-enterindex:dialogGoodForm="10"></el-input>
      </el-form-item>
      <el-form-item label="航次" prop="voyageCode">
        <el-input v-model="formD.voyageCode"
                  v-x-enterindex:dialogGoodForm="20"></el-input>
      </el-form-item>
      <el-form-item label="预离港时间" prop="deadLine">
        <el-date-picker v-model="formD.deadLine" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" v-x-enterindex:dialogGoodForm="25"></el-date-picker>
      </el-form-item>
      <el-button icon="el-icon-search" size="mini" type="primary"
                 v-x-enterindex:dialogGoodForm="30"
                 @click="query()">查询
      </el-button>
    </el-form>

    <table-card
      ref="vcTableCard"
      class="x-table-card--min x-table-min"
      border
      stripe
      show-radio
      no-auto-load
      current-first-row
      size="mini"
      height="240px"
      labelWidth="80px"
      actionColumnWidth="160"
      :columns="columns"
      :extraParam="formD"
      :keyboard-change-current-row="dialogVisible"
      :getList="fetchData"
      @row-click="handleRowClick"
      @currentChange="handleCurrentChange">
    </table-card>
    <div slot="footer" class="text-center">
      <el-button size="mini" @click="dialogVisible=false" icon="el-icon-close">关闭</el-button>
      <el-button type="primary" size="mini" icon="el-icon-check" @click="handleSave">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import XEnterindex from '@/directives/x-enterindex'
import TableCard from '@/components/TableCard'
import { entryBaseQueryDecl } from '@/api/entry/ieServices'
import localJson from '../localJson'

export default {
  name: 'DialogTrafName',
  components: {
    TableCard,
  },
  directives: {
    XEnterindex,
  },
  props: {
    title: String,
    visible: Boolean,
  },
  data () {
    return {
      formD: {
        vesselEn: this.value,
        voyageCode: '',
        location: '',
        deadLine: ''
      },
      currentRow: null,
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'shipNameCn',
          'label': '船中文名',
          'minWidth': '96',
          'showOverflowTooltip': true,
          formatter: function (row, columns, cellValue, index) {
            return row.shippingBorderTransportMeans.shipNameCn
          }
        },
        {
          'prop': 'shipNameEn',
          'label': '船英文名',
          'minWidth': '96',
          'showOverflowTooltip': true,
          formatter: function (row, columns, cellValue, index) {
            return row.shippingBorderTransportMeans.shipNameEn
          }
        },
        {
          'prop': 'exportJourneyID',
          'label': '航次',
          'minWidth': '72',
          'showOverflowTooltip': true,
          formatter: function (row, columns, cellValue, index) {
            return row.shippingBorderTransportMeans.exportJourneyID
          }
        },
        {
          'prop': 'exportAgent',
          'label': '船舶代理',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'imo',
          'label': 'IMO',
          'minWidth': '96',
          'showOverflowTooltip': true,
          formatter: function (row, columns, cellValue, index) {
            return row.shippingBorderTransportMeans.id
          }
        },
        {
          'prop': 'preArrivalDate',
          'label': '预抵港时间',
          'minWidth': '120',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'preDepartureDate',
          'label': '预离港时间',
          'minWidth': '120',
          'showOverflowTooltip': true,
        }
      ],
      dataLocalJson: localJson,
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  methods: {
    fetchData: entryBaseQueryDecl,
    /* fetchData (params) {
      return new Promise((resolve, reject) => {
        entryBaseQueryDecl(params).then(res => {
          res.data = res.data.map(e => {
            if (this.convertDateFromString(e.deadLine).getTime() > (new Date().getTime())) {
              return e
            }
          })
          resolve(res)
        })
      })
    }, */
    convertDateFromString (dateString) {
      if (dateString) {
        var arr1 = dateString.split(' ')
        var sdate = arr1[0].split('-')
        var date = new Date(sdate[0], sdate[1] - 1, sdate[2])
        return date
      }
    },
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    query () {
      this.$refs.vcTableCard.query()
    },
    // 保存
    handleSave () {
      if (this.currentRow) {
        this.$emit('save', this.currentRow, this.done)
      } else {
        this.$message.warning('请选择至少选择一项')
      }
    },
    handleOpened () {
      this.currentRow = null
      this.$refs.vcSearchForm.resetFields()
      this.$refs.vcFieldFirst.focus()
      this.query()
    },
    handleCurrentChange (row) {
      this.currentRow = row
    },
    handleRowClick (row) {
      this.currentRow = row
    },
    handleToggleCurrentRow () {
    },
  },
  mounted () {
  },
}
</script>
