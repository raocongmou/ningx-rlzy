<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form v-if="!infoVisible" ref="searchForm" :model="tableQuery" class="form-box" :inline="true" label-width="96px" size="mini">
        <el-row>
          <el-form-item label="模板名称" prop="decDemoNo">
            <el-input v-model="tableQuery.decDemoNo"></el-input>
          </el-form-item>
          <el-form-item label="发货人代码" prop="partnerCode">
            <el-input v-model="tableQuery.partnerCode"></el-input>
          </el-form-item>
          <el-button @click="getData" size="mini" type="primary">搜索</el-button>
          <el-button @click="reset" size="mini">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-if="!infoVisible"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      showSelection
      v-model="list"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      labelWidth="80px"
      @extraBtnAction="handleToolBtnClick"
      @row-click="handleRowClick"
      btnGroup="refresh,delete"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      height="360"
      :deleteList="deleteData"
      :getList="fetchData">
    </table-card>
    <keep-alive>
      <div class="info-box" v-if="infoVisible">
        <el-row class="template-btn">
          <el-col :span="8">
            <el-form ref="decDemoNoForm" :rules="rules" :inline="true" :model="decDemoNoForm" size="mini" label-width="80px">
              <el-form-item label="模板名称" prop="decDemoNo">
                <el-input v-model="decDemoNoForm.decDemoNo" :disabled="!isAdd"></el-input>
              </el-form-item>
            </el-form>
          </el-col>
          <el-col :span="8" style="float: right;text-align: right;">
            <el-button v-if="docType !== 'view'" type="primary" @click="handleFormSave" size="mini">暂存</el-button>
            <el-button @click="infoVisible = false" type="primary" size="mini">返回</el-button>
          </el-col>
        </el-row>
        <message-bill v-model="formData" ref="templateMsgBill" :isTemplate="true" :iEFlag="iEFlag" :oid="oid" :docType="docType"></message-bill>
      </div>
    </keep-alive>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/docHeadSet'
import TableCard from '@/components/TableCard'
import ThePage from '@/components/ThePage'
import MessageBill from '@/views/sas/components/MessageBill'
export default {
  components: {
    TableCard,
    ThePage,
    MessageBill
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      isAdd: false,
      tableQuery: {
        iEType: '',
        docTypecd: '',
        decDemoNo: '',
        partnerCode: ''
      },
      decDemoNoForm: {
        decDemoNo: ''
      },
      iEFlag: '',
      oid: '',
      docType: '',
      list: [],
      formData: {},
      rules: {
        decDemoNo: [
          { required: true, message: '模板名称不能为空', trigger: 'blur' }
        ]
      },
      btnGroup: [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary' },
      ],
      columns: [
        { prop: 'decDemoNo', label: '模板名称' },
        { prop: 'partnerName', label: '发货单位名称' },
        { prop: 'impexpPortNm', label: '进出口岸' },
        { prop: 'dclPlcCusNm', label: '主管海关' }
      ],
    }
  },
  watch: {
    '$route' () {
      this.infoVisible = false
      this.getQuery()
      this.getData()
    },
    list: function (v) {
      if (v.length > 0) {
        this.oid = v[0].oid
        this.decDemoNoForm.decDemoNo = v[0].decDemoNo
      } else {
        this.oid = ''
        this.decDemoNoForm.decDemoNo = ''
      }
    }
  },
  computed: {
    titleText: function () {
      return this.iEFlag === 'I' ? '进口' : '出口' + '资料初始值设置'
    }
  },
  created () {
    this.getQuery()
  },
  methods: {
    fetchData: api.getDocHeadSetList,
    deleteData: api.deleteDocHeadSetByList,
    getQuery () {
      this.iEFlag = this.$route.meta.iEFlag
      this.tableQuery.iEType = this.$route.meta.iEFlag
      this.tableQuery.docTypecd = this.$route.meta.docTypecd
      if (this.$route.query.viewOid !== '' && this.$route.query.viewOid !== undefined) {
        this.oid = this.$route.query.viewOid
        this.decDemoNoForm.decDemoNo = this.$route.query.name
        this.docType = 'edit'
        this.infoVisible = true
      }
    },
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
      this.decDemoNoForm.decDemoNo = ''
      this.docType = 'edit'
      this.isAdd = true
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
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleRowClick (row) {
      this.oid = row.oid
      this.decDemoNoForm.decDemoNo = row.decDemoNo
    },
    handleFormSave () {
      this.$refs.decDemoNoForm.validate((valid) => {
        if (valid) {
          this.formData.iEType = this.iEFlag
          this.formData.docTypecd = this.$route.meta.docTypecd
          this.formData.inputEtpsSccd = this.$store.getters.userInfo.copGbCode
          this.formData.inputCopNo = this.$store.getters.userInfo.inputCopNo
          this.formData.inputCopName = this.$store.getters.userInfo.inputCopName
          this.formData.decDemoNo = this.decDemoNoForm.decDemoNo
          if (this.formData.oid === '') {
            api.addDocHeadSetList(this.formData).then(res => {
              this.$message({
                message: '暂存成功',
                type: 'success'
              })
              this.infoVisible = false
            })
          } else {
            api.updateDocHeadSetList(this.formData).then(res => {
              this.$message({
                message: '修改成功',
                type: 'success'
              })
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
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
  .info-box  {
    background-color: #fff;
    padding: 15px;
    border: 1px solid #ddd;
  }
</style>
