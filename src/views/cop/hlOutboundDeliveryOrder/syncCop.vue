<template>
<div style="height:100%">
  <div class="formBox topForm">
    <div class="formBox-title" style="padding:10px">
      <span>同步企业数据</span>
      <el-button @click="goBack" type="primary" size="mini" style="float:right;top: -5px;position:relative">返回</el-button>
    </div>
    <el-form ref="form" :model="form" label-width="100px" size="small" style="padding:10px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="出库单编号" prop="copListNo" style="margin-bottom:0">
            <el-input :maxlength="20" v-model="form.copListNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16" style="text-align: right">
          <el-button @click="getData" type="primary" size="mini">搜索</el-button>
          <el-button @click="resetForm" type="defalut" size="mini">清除</el-button>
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
    :extraBtns="pageData.extraSyncCopGroup"
    :showSelection="true"
    :noAutoLoad="true"
    :paginationParam="paginationParam"
    @extraBtnAction="handleToolBtnClick"
    @currentChange="handleCurrentChange"
    @selectionChange="selectionChange"
    btnGroup="refresh"
    row-class-name="text-center"
    header-cell-class-name="text-center"
    actionColumnWidth="80"
    :columns="pageData.columns"
    :getList="fetchData">
  </table-card>
  </div>
</template>
<script>
import pageData from './data'
import { syncSelectList, syncClose, syncData } from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      pageData: pageData,
      form: {
        copListNo: ''
      },
      tableData: [],
      rowData: {},
      selectionRows: [],
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100]
      }
    }
  },
  computed: {
    extraFormParam () {
      let temForm = Object.assign({}, this.form)
      return temForm
    }
  },
  watch: {
    'form.docDate': function (val) {
      if (val === '' || !val) {
        this.form.docDate = []
      }
    },
    'form.updateTime': function (val) {
      if (val === '' || !val) {
        this.form.updateTime = []
      }
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    fetchData: syncSelectList,
    getData () {
      this.$refs.tableCard.query()
    },
    resetForm () {
      this.$refs.form.resetFields()
    },
    handleToolBtnClick (key) {
      this['hand' + key]()
    },
    handleCurrentChange (row) {
      this.rowData = row
    },
    selectionChange (rows) {
      this.selectionRows = rows
    },
    handSync () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message.warning('没有可进行操作的资料')
        return
      } else if (this.selectionRows.length === 0) {
        this.$message.warning('请勾选至少一条数据')
        return
      }
      this.$confirm('确定同步所选数据？', { type: 'warning' }).then(_ => {
        let oidList = this.selectionRows.map(e => {
          return e.oid
        }).join(',')
        syncData({ oidList: oidList }).then(res => {
          this.$message.success(res.message)
        })
      })
    },
    goBack (flag) {
      syncClose()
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
