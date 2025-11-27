<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>四位商品编码</span></div>
      <el-form ref="infoForm" :model="infoForm" :rules="rules" label-width="100px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="物料标志" prop="gMark">
              <el-select v-model="infoForm.gMark" :disabled="onlyEdit">
                <el-option v-for="item in gMarkOptions" :label="item.text" :value="item.id"
                           :key="'info_gMark_'+item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input v-model.trim="infoForm.gdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称">
              <el-input v-model.trim="infoForm.gdsNm"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="归并后序号" prop="gdsSeqno">
              <el-input v-model.trim="infoForm.gdsSeqno" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="规格型号">
              <el-input v-model.trim="infoForm.gdsSpcfModelDesc"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="16">
            <el-form-item label="备注">
              <el-input v-model.trim="infoForm.rmk"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="录入日期">
              <el-input v-model="infoForm.inputDate" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      showSelection
      size="small"
      v-model="list"
      :extraBtns="btnGroup"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      :deleteList="deleteData"
      btnGroup="refresh,delete,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="360"
      :getList="fetchData">
    </table-card>
    <el-dialog title="四位商品编码导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm" class="upLoad-form">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                @upLoadCallback="upLoadCallback"
                accept=".txt,.xls,.xlsx"
                :uploadAction="uploadAction"
                drag
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpMerger'
import * as commonApi from '@/api/common.js'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'erpGoodsFour',
  components: {
    ThePage,
    TableCard,
    UploadAttach
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImport: false,
      infoStatus: 'edit',
      infoItem: {},
      list: [],
      ckList: [],
      gMarkOptions: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpGoodsFour/list/import',
      importForm: {
        attList: []
      },
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
      infoForm: {
        oid: '',
        gMark: 'I',
        gdecd: '',
        gdsNm: '',
        gdsSpcfModelDesc: '',
        gdsSeqno: '',
        inputDate: '',
        rmk: ''
      },
      btnGroup: [
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'primary' },
      ],
      columns: [
        { prop: 'gdsSeqno', label: '归并后序号', align: 'center', width: '100' },
        { prop: 'gdecd', label: '商品编码', width: '200' },
        { prop: 'gdsNm', label: '商品名称' },
        { prop: 'gdsSpcfModelDesc', label: '规格型号' },
        { prop: 'inputDate', label: '录入日期', align: 'center', width: '160' },
      ],
      rules: {
        gMark: [
          { required: true, message: '物料标志不能为空', trigger: 'blur' }
        ],
        gdecd: [
          { required: true, message: '商品编码不能为空', trigger: 'blur' },
          { max: 4, min: 4, message: '只能为4位', trigger: 'blur' }
        ]
      }
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        // this.getInfo(v[0].oid)
      } else {
        this.oid = ''
        for (let key in this.infoForm) {
          this.infoForm[key] = ''
        }
        this.infoForm.gMark = 'I'
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
      }
    },
    infoHasChange: function (v) {
      this.$refs.tableCard.toolBtnDisabled = v
    }
  },
  computed: {
    onlyEdit: function () {
      return this.infoStatus === 'edit'
    },
    onlyAdd: function () {
      return this.infoStatus === 'add'
    },
    infoHasChange: function () {
      for (let key in this.infoForm) {
        if (this.infoForm[key] !== this.infoItem[key]) {
          return true
        }
      }
      return false
    }
  },
  created () {
    this.initDropDown()
  },
  methods: {
    initDropDown () {
      const query = 'G_MARK'
      commonApi.getDictionary(query).then(res => {
        if (res.data) {
          this.gMarkOptions = res.data['G_MARK']
        }
      })
    },
    fetchData: api.getErpGoodsFourList,
    deleteData: api.deleteErpGoodsFourByList,
    getData () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    getInfo (id) {
      if (id) {
        api.viewErpGoodsFour(id).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              if (res.data[key] === null || res.data[key] === undefined) {
                this.infoForm[key] = ''
              } else {
                this.infoForm[key] = res.data[key]
              }
            }
            this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
          }
        })
      }
    },
    handleRowClick (row, event, column) {
      if (row.oid !== this.infoForm.oid) {
        this.getInfo(row.oid)
      }
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.infoHasChange && oldRow) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            next()
          })
      } else {
        next()
      }
    },
    upLoadCallback () {
      this.dialogImport = false
      this.getData()
    },
    handleImport () {
      this.dialogImport = true
    },
    handleAdd () {
      this.infoStatus = 'add'
      for (let key in this.infoForm) {
        this.infoForm[key] = ''
      }
      this.infoForm.gMark = 'I'
    },
    updateErpGoodsFour () {
      api.updateErpGoodsFour({ ...this.infoForm }).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
        this.getData()
      })
    },
    addErpGoodsFour () {
      api.addErpGoodsFour(this.infoForm).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
        this.getData()
      })
    },
    handleSave () {
      if (this.infoHasChange) {
        this.$refs.infoForm.validate((valid) => {
          if (valid) {
            if (this.infoForm.oid && this.infoForm.oid !== '') {
              this.updateErpGoodsFour()
            } else {
              this.addErpGoodsFour()
            }
          } else {
            return false
          }
        })
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.infoForm.clearValidate()
        }, 3000)
      }
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>
