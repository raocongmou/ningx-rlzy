<template>
  <div>
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      stripe
      searchBtnVisible
      show-selection
      size="small"
      labelWidth="80px"
      height="360"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extraBtns="btnGroup"
      :columns="columnsDetail"
      :getList="isByObj ? fetchDataByObj : fetchData"
      :extraParam="isByObj ? formDataByObj : queryForm"
      @extraBtnAction="handleToolBtnClick"
    ></table-card>
    <el-dialog title="申报要素明细导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <div style="margin-top: -20px; ">
                导入模板下载:
                <el-link style="font-size: 10px;color: #2d8ac7" type="primary" @click.native="handleDownloadTemplate()">
                  申报要素库导入格式.rar
                </el-link>
              </div>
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

    <el-dialog title="有效状态设置" :visible.sync="dialogEdit" width="480px">
      <div>
        是否有效：
        <el-switch
          v-model="formEditData.isUsefule"
          active-value="Y"
          inactive-value="N"
          active-text="有效"
          inactive-text="无效"
        ></el-switch>
      </div>
      <template #footer>
        <el-button type="default" @click="dialogEdit = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEdit()">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog title="维护品牌" :visible.sync="dialogEditBrand" width="480px">
      <el-form :model="formBrand" label-width="80px">
        <el-form-item label="品牌1" prop="brandName">
          <el-input v-model="formBrand.brandName"></el-input>
        </el-form-item>
        <el-form-item label="品牌2" prop="brandNameTwo">
          <el-input v-model="formBrand.brandNameTwo"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="default" @click="dialogEditBrand = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEditBrand()">保存</el-button>
      </template>
    </el-dialog>

    <dialog-upload-set ref="dialogUploadSet"></dialog-upload-set>
  </div>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import api, {
  selectErpDeclareDetail,
  getImportUrl,
  selectErpDeclareByObj
} from '@/api/erp/erpDeclareElements'
import UploadAttach from '@/components/UploadAttach'
import DialogUploadSet from './DialogUploadSet'
import { downloadTemplate } from '@/api/rep/importTemplate'

export default {
  components: {
    UploadAttach,
    DialogUploadSet,
  },
  props: {
    queryForm: {
      type: Object,
      default: () => ({}),
    },
  },
  data () {
    return {
      dialogImport: false,
      dialogEdit: false,
      dialogEditBrand: false,
      uploadAction: getImportUrl(),
      currentRows: [],
      formEditData: {
        isUsefule: 'N',
      },
      formBrand: {
        oid: '',
        brandName: '',
        brandNameTwo: '',
      },
      importForm: {
        attList: [],
      },
      btnGroup: [
        { key: 'Edit', label: '有效状态设置', type: 'primary', icon: 'el-icon-edit' },
        {
          key: 'EditBrand',
          label: '维护品牌',
          type: 'primary',
          icon: 'el-icon-edit',
          disabled: ({ selectedRows }) => {
            return selectedRows.length !== 1
          }
        },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download' },
        { key: 'View', label: '上传', type: 'primary', icon: 'el-icon-document-add' },
      ],
      columnsDetail: [
        // { minWidth: '100', showOverflowTooltip: true, prop: 'oid', label: '主键编号' },
        {
          minWidth: '70',
          prop: 'isUsefule',
          label: '是否有效',
          formatter: (row) => {
            return { 'N': '否', 'Y': '是' }[row.isUsefule] || ''
          },
        },
        { minWidth: '100', showOverflowTooltip: true, prop: 'gdsSeqno', label: '预归类编号' },
        { minWidth: '120', showOverflowTooltip: true, prop: 'gdsMtno', label: '物资编码' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'gdecd', label: '商品编码' },
        { minWidth: '140', showOverflowTooltip: true, prop: 'gdsNm', label: '商品名称' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'brandName', label: '品牌1' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'brandNameTwo', label: '品牌2' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'gdsSpcfModelDesc', label: '规格型号' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'gmodel', label: '规范申报' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'normGdsSpcfModelDesc', label: '规范申报要素' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'dictPer', label: '归类操作人' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'dictDate', label: '归类日期' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'dclUnitcd', label: '申报计量单位' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'entUnitcd', label: '企业计量单位' },
        { minWidth: '120', showOverflowTooltip: true, prop: 'entSfVal', label: '企业单位比例因子' },
        { minWidth: '100', showOverflowTooltip: true, prop: 'wtSfVal', label: '重量比例因子' },
      ],
      isByObj: false,
      formDataByObj: {},
    }
  },
  methods: {
    fetchData: selectErpDeclareDetail,
    fetchDataByObj: selectErpDeclareByObj,
    query () {
      this.isByObj = false
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    queryByObj (row) {
      this.isByObj = true
      this.formDataByObj = row
      this.$nextTick(() => {
        this.$refs.tableCard.query(row)
      })
    },
    getSelectedRows () {
      const rows = this.$refs.tableCard.getSelectedRows()
      this.currentRows = rows
      return new Promise((resolve) => {
        if (rows.length) {
          resolve(rows)
        } else {
          this.$message.warning('请选择数据')
        }
      })
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleEdit () {
      this.getSelectedRows().then(rows => {
        this.dialogEdit = true
      })
    },
    handleEditBrand () {
      this.getSelectedRows().then(rows => {
        objectFill(this.formBrand, rows[0])
        this.dialogEditBrand = true
      })
    },
    handleView () {
      this.getSelectedRows().then(rows => {
        if (rows.length === 1) {
          this.$refs.dialogUploadSet.open(rows[0])
        } else {
          this.$message.warning('请选择一行数据!')
        }
      })
    },
    handleSaveEdit () {
      api.update(this.currentRows, this.formEditData.isUsefule).then(res => {
        this.query()
      }).finally(() => {
        this.dialogEdit = false
      })
    },
    handleSaveEditBrand () {
      api.updateBrand(this.formBrand).then(res => {
        this.query()
      }).finally(() => {
        this.dialogEditBrand = false
      })
    },
    handleDelete () {
      this.getSelectedRows().then(rows => {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          api.delete(rows).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.query()
          })
        })
      })
    },
    handleImport () {
      this.dialogImport = true
    },
    handleExport () {
      api.export(this.queryForm)
    },
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.query()
    },
    handleDownloadTemplate () {
      let params = {
        fileName: '申报要素库导入格式.rar',
        emsType: 'jm'
      }
      downloadTemplate(params)
    }
  },
}
</script>
