<template>
  <div style="height:100%">
    <div class="formBox topForm tiny-formBox">
      <div class="formBox-title">
        <span>核注清单表头模板设定</span>
        <el-button @click="goBack" type="primary" size="mini" style="float:right;top: -5px;position:relative">返回</el-button>
      </div>
      <el-form ref="form" :model="form" label-width="100px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="清单编号" prop="bondInvtNo">
              <el-input :maxlength="20" v-model="form.bondInvtNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报日期" prop="dclTime">
              <el-date-picker
                v-model="form.dclTime"
                type="daterange"
                range-separator="-"
                value-format="yyyy-MM-dd"
                start-placeholder="开始日期"
                end-placeholder="结束日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8" style="text-align: right">
            <el-button @click="getData" type="primary" size="small">搜索</el-button>
            <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      :extraParam="extraFormParam"
      :extraBtns="pageData.extraAnnotationGroup"
      :showSelection="false"
      :noAutoLoad="true"
      :paginationParam="paginationParam"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="80"
      :columns="pageData.annotationColumns"
      height="560"
      :getList="fetchData">
    </table-card>
    <el-dialog
      title="保存模板"
      width="500px"
      :visible.sync="saveTemplateFlag">
      <saveTemplate ref="saveTemplate" v-if="saveTemplateFlag" @closeDia="() => saveTemplateFlag=false"></saveTemplate>
    </el-dialog>
  </div>
</template>
<script>
import pageData from './data'
import saveTemplate from './saveTemplate'
import * as api from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      pageData: pageData,
      form: {
        bondInvtNo: '',
        dclTime: []
      },
      tableData: [],
      rowData: {},
      saveTemplateFlag: false,
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100]
      }
    }
  },
  components: { saveTemplate },
  computed: {
    extraFormParam () {
      let temForm = Object.assign({}, this.form)
      if (temForm.dclTime.length > 0) {
        temForm.dclTimeStart = temForm.dclTime[0]
        temForm.dclTimeEnd = temForm.dclTime[1]
      } else {
        temForm.dclTimeStart = ''
        temForm.dclTimeEnd = ''
      }
      delete temForm.dclTime
      return temForm
    }
  },
  watch: {
    'form.dclTime': function (val) {
      if (val === '' || !val) {
        this.form.dclTime = []
      }
    }
  },
  mounted () {
    this.initFormValue()
    this.$nextTick(_ => {
      this.getData()
    })
  },
  methods: {
    fetchData: api.getInvCusBsc,
    getData () {
      this.$refs.tableCard.query()
    },
    resetForm () {
      this.$refs.form.resetFields()
      this.initFormValue()
    },
    handleToolBtnClick (key) {
      this['hand' + key]()
    },
    handleCurrentChange (row) {
      this.rowData = row
    },
    handCreateHeadTemplate () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      this.saveTemplateFlag = true
      this.$nextTick(_ => {
        this.$refs.saveTemplate.echoData(this.rowData)
      })
    },
    initFormValue () {
      let now = new Date()
      let preZero = function (monthCount) {
        if (monthCount < 10) return '0' + '' + monthCount
        else return monthCount
      }
      let firstDay = now.getFullYear() + '-' + preZero(now.getMonth() + 1) + '-' + '01'
      let today = now.getFullYear() + '-' + preZero(now.getMonth() + 1) + '-' + now.getDate()
      this.form.dclTime = [firstDay, today]
    },
    goBack () {
      this.$emit('back')
    }
  }
}
</script>
<style lang="scss" scoped>
.extraBtn-span {
  display: inline-block;
}
.extraBtn-span + .extraBtn-span {
  margin-left: 10px;
}
.tight-box-card .el-card__body {
  padding: 0;
}
.total-title {
  font-size: 14px;
  margin-bottom: 5px;
}
.total-item {
  font-size: 14px;
  & >div {
    padding-left: 20px;
    span {
      margin-right: 20px;
    }
  }
}
.total-top {
  i {
    font-style: normal;
    font-weight: 600;
    color: #cb4450;
  }
}
.total-bottom {
  margin-bottom: 10px;
  i {
    font-style: normal;
    font-weight: 550;
    color: #2573a7;
  }
}
</style>
