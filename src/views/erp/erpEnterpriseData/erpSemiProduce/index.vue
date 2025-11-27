<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form v-if="!infoVisible" ref="searchForm" :model="tableQuery" class="form-box" label-width="130px"
               size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="半成品物料号" prop="gdsSeqno">
              <el-input v-model="tableQuery.halfexgNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="半成品名称" prop="gdsMtno">
              <el-input v-model="tableQuery.halfexgName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业单位" prop="gNameEnt">
              <el-input v-model="tableQuery.entUnitcd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="海关单位" prop="isDeregulation">
              <el-input v-model="tableQuery.cusUnitcd"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div style="float: right">
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
          </div>
        </el-row>
      </el-form>
      <table-card
        ref="tableCard"
        v-if="!infoVisible"
        v-loading="loading"
        class="x-table-card--normal"
        border
        stripe
        size="small"
        v-model="list"
        :extraParam="tableQuery"
        :extraBtns="btnGroup"
        labelWidth="80px"
        @extraBtnAction="handleToolBtnClick"
        @row-click="handleRowClick"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="columns"
        height="360"
        :getList="fetchData">
      </table-card>
      <el-dialog title="企业原始半成品导入" :visible.sync="dialogImport" width="600px">
        <el-form ref="importForm" :model="importForm">
          <el-row>
            <el-col :span="24">
              <el-form-item prop="attList">
                <UploadAttach
                  v-model="importForm.attList"
                  accept=".txt,.xls,.xlsx"
                  @upLoadCallback="upLoadCallback"
                  :uploadAction="uploadAction"
                  drag
                  placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
      <keep-alive>
        <div class="info-box" v-if="infoVisible">
          <el-row class="template-btn">
            <el-col :span="8" style="float: left;text-align: left;">
              <el-button v-if="docType !== 'view'" type="primary" @click="handleFormSave" size="mini">暂存</el-button>
              <el-button @click="infoVisible = false" type="primary" size="mini">返回</el-button>
            </el-col>
          </el-row>
          <semi-produce-bill v-model="formData" @formSave="handleFormSave" ref="msgBill" :oid="oid"
                             :docType="docType"></semi-produce-bill>
        </div>
      </keep-alive>
    </div>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpSemiProduceData'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
// import XDateRangePicker from '@/components/XDateRangePicker'
import SemiProduceBill from '@/views/erp/components/SemiProduceBill'
import UploadAttach from '@/components/UploadAttach'

export default {
  components: {
    ThePage,
    TableCard,
    // XDateRangePicker,
    SemiProduceBill,
    UploadAttach
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      dialogImport: false,
      tableQuery: {
        halfexgNo: '',
        halfexgName: '',
        entUnitcd: '',
        cusUnitcd: ''
      },
      importForm: {
        attList: []
      },
      oid: '',
      docType: 'view',
      list: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpPreSemiProduce/list/importExcel',
      formData: {},
      btnGroup: [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary' },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出EXCEL', type: 'primary' },
      ],
      columns: [
        { prop: 'seqNo', label: '序号' },
        { prop: 'halfexgNo', label: '半成品物料号' },
        { prop: 'halfexgName', label: '半成品名称' },
        { prop: 'entUnitcd', label: '企业单位' },
        { prop: 'cusUnitcd', label: '海关单位' },
        { prop: 'price', label: '单价' },
        { prop: 'entDclCurrcdNm', label: '币制' }
      ]
    }
  },
  watch: {
    '$route' () {
      this.infoVisible = false
      this.getData()
    },
    list: function (v) {
      if (v.length > 0) {
        this.oid = v[0].oid
      } else {
        this.oid = ''
      }
    }
  },
  computed: {
    titleText: function () {
      return '企业原始半成品'
    }
  },
  created () {
  },
  methods: {
    fetchData: api.getErpPreSemiProduce,
    handleView () {
      if (this.oid !== '') {
        this.docType = 'view'
        this.infoVisible = true
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条记录'
        })
      }
    },
    handleAdd () {
      this.oid = ''
      this.docType = 'add'
      this.infoVisible = true
    },
    handleEdit () {
      if (this.oid !== '') {
        this.docType = 'edit'
        this.infoVisible = true
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条记录'
        })
      }
    },
    handleDelete () {
      if (this.oid !== '') {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          api.deleteErpSemiProduce(this.oid).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getData()
          })
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择删除记录'
        })
      }
    },
    handleExport () {
      if (this.oid !== '') {
        api.exportChangeExcel(this.tableQuery)
      } else {
        this.$message({
          type: 'warning',
          message: '没有需输出的数据'
        })
      }
    },
    handleImport () {
      this.dialogImport = true
    },
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleRowClick (row) {
      this.oid = row.oid
    },
    handleFormSave (res) {
      this.$refs.msgBill.save()
    },
    getData () {
      this.$refs.tableCard.query()
    },
    reset () {
      this.$refs.searchForm.resetFields()
    }
  }
}
</script>
<style lang="scss" scoped>
.form-box {
  background-color: #fff;
  padding: 20px;
  border: 1px solid #ddd;
}

.info-box {
  background-color: #fff;
  padding: 15px;
  border: 1px solid #ddd;
}
</style>
