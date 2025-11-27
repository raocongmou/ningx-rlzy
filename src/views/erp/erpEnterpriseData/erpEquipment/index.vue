<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form v-if="!infoVisible" ref="searchForm" :model="tableQuery" label-width="130px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="设备序号" prop="gdsSeqno">
              <el-input v-model="tableQuery.gdsSeqno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="设备料号" prop="gdsMtno">
              <el-input v-model="tableQuery.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="设备名称" prop="gNameEnt">
              <el-input v-model="tableQuery.gNameEnt"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否已解除监管" prop="isDeregulation">
              <el-select v-model="tableQuery.isDeregulation">
                <el-option v-for="item in deregulationOptions" :label="item.text" :value="item.value"
                           :key="'info_deregulation_'+item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="进口日期" prop="importTime">
              <x-date-range-picker :start.sync="tableQuery.importTimeStart" :end.sync="tableQuery.importTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="操作日期" prop="createTime">
              <x-date-range-picker :start.sync="tableQuery.createTimeStart" :end.sync="tableQuery.createTimeEnd"></x-date-range-picker>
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
    </div>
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
    <el-dialog title="企业原始设备导入" :visible.sync="dialogImport" width="600px">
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
        <equipment-bill v-model="formData" @formSave="handleFormSave" ref="msgBill" :oid="oid" :docType="docType"></equipment-bill>
      </div>
    </keep-alive>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpEnterpriseData'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import XDateRangePicker from '@/components/XDateRangePicker'
import EquipmentBill from '@/views/erp/components/EquipmentBill'
import UploadAttach from '@/components/UploadAttach'

export default {
  components: {
    ThePage,
    TableCard,
    XDateRangePicker,
    EquipmentBill,
    UploadAttach
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      dialogImport: false,
      tableQuery: {
        gdsSeqno: '',
        gdsMtno: '',
        gNameEnt: '',
        importTimeStart: '',
        importTimeEnd: '',
        isDeregulation: '',
        createTimeStart: '',
        createTimeEnd: ''
      },
      importForm: {
        attList: []
      },
      deregulationOptions: [
        { value: 'Y', text: '是' },
        { value: 'N', text: '否' }
      ],
      oid: '',
      docType: 'view',
      list: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpPreEquipment/list/importExcel',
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
        { prop: 'gdsSeqno', label: '设备序号' },
        { prop: 'gdsMtno', label: '设备料号' },
        { prop: 'gNameEnt', label: '设备名称' },
        { prop: 'gModelEnt', label: '设备规格' },
        { prop: 'entUnitNm', label: '单位' },
        { prop: 'isDeregulation',
          label: '是否解除监管',
          formatter: (row, column, cellValue, index) => {
            if (cellValue === 'Y') {
              return '是'
            } else if (cellValue === 'N') {
              return '否'
            }
          }
        },
        { prop: 'importTime', label: '进口日期', width: '138px' },
        { prop: 'createTime', label: '操作时间', width: '138px' },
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
      return '企业原始设备'
    }
  },
  created () {
  },
  methods: {
    fetchData: api.getErpPreEquipment,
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
          api.deleteErpEquipment(this.oid).then(res => {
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
      this.tableQuery.importTimeStart = ''
      this.tableQuery.importTimeEnd = ''
      this.tableQuery.createTimeStart = ''
      this.tableQuery.createTimeEnd = ''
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
