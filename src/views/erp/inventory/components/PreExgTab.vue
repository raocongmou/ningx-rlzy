<template>
  <div>
    <table-card
      ref="tableCard"
      border
      class="noBox"
      btnGroup="refresh,search,delete"
      showSelection
      actionColumnWidth="120px"
      :columns="columns"
      :form="searchForm"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :deleteList="removeData"
      :extraParam="extraParam"
      :actionColumns="actionColumns"
      @action="handleToolBtnClick"
      @extraBtnAction="handleToolBtnClick">
    </table-card>
    <el-dialog :title="infoTitle" @close="handleInfoClose" :visible.sync="dialogInfoVisible" width="1200px">
      <el-row style="padding-bottom: 15px;">
        <el-col :span="12">
          <el-button @click="dialogInfoVisible = false" size="mini">返回</el-button>
          <el-button v-if="pageType !== 'view'" @click="handleSave" type="success" size="mini">保存</el-button>
        </el-col>
        <el-col style="text-align: right;" v-if="pageType === 'edit'" :span="12">
          <el-button @click="handleInfoPrev" size="mini">上一条</el-button>
          <el-button @click="handleInfoNext" size="mini">下一条</el-button>
        </el-col>
      </el-row>
      <el-form ref="exgForm" :model="exgForm" :rules="rules" size="small" label-width="120px" :disabled="pageType === 'view'">
        <el-row :gutter="6">
          <el-col :span="6">
            <el-form-item label="成品料号" prop="gdsMtno">
              <el-input @keyup.enter.native="getDataByGdsMtno" :disabled="pageType !== 'add'" v-model="exgForm.gdsMtno" placeholder="回车获取商品信息"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="内部归并序号" prop="gNo">
              <el-input v-model="exgForm.gNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input v-model="exgForm.gdecd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业物料名称" prop="gdsNm">
              <el-input v-model="exgForm.gdsNm" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业规格型号" prop="gdsSpcfModelDesc">
              <el-input v-model="exgForm.gdsSpcfModelDesc" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业计量单位" prop="entUnitcd">
              <el-input v-model="exgForm.entUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业单位比例" prop="entSfVal">
              <el-input v-model="exgForm.entSfVal" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报单位" prop="dclUnitcd">
              <el-input v-model="exgForm.dclUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="BOM版本号" prop="ucnsVerno">
              <x-filter-select size="mini" hiddenId v-model.trim="exgForm.ucnsVerno" :list="bomUcnsVernoList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="库存数量" prop="remainQty">
              <el-input v-model="exgForm.remainQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="废品数量" prop="wasteQty">
              <el-input v-model="exgForm.wasteQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="残次品数量" prop="defectQty">
              <el-input v-model="exgForm.defectQty"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <upload-dialog-of-task
      title="企业原始成品异步导入"
      accept=".xls,.xlsx"
      name="import"
      :multiple="false"
      :show-file-list="false"
      :data="{operate: '库存管理-企业原始成品', operateInterface: 'erpInventoryPreExgImportService', importParam: JSON.stringify({parentOid: parentOid}) }"
      :visible.sync="visibleUploadDialogOfTask"
      @done="handleImportDone"
    />
    <div v-if="exportExcelloading" class="exportExcelloading"
      v-loading="exportExcelloading"
      element-loading-text="正在导出..."
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255,255,255,1)"
      ></div>
  </div>
</template>
<script>
import * as api from '@/api/erp/inventory'
import { getDataErpDictImgExg } from '@/api/sas/docPackage'
import { getPullDown } from '@/api/erp/erpPreUcnsDt'
import UploadDialogOfTask from '@/components/UploadDialogOfTask'
export default {
  name: 'PreExgTab',
  components: {
    UploadDialogOfTask
  },
  props: {
    parentOid: String,
    parentType: String
  },
  data () {
    const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
    const ckDec19N5 = { validator: this.$utils.ckDec19N5, trigger: 'blur' }
    return {
      pageType: 'add',
      dialogInfoVisible: false,
      exportExcelloading: false,
      visibleUploadDialogOfTask: false,
      infoIndex: 0, // 列表数据排序-for-修改切换上一条、下一条
      uploadAction: api.importPreExg(),
      bomUcnsVernoList: [],
      extraParam: {
        parentOid: ''
      },
      exgForm: { // 企业原始成品
        oid: '',
        gdsMtno: '', // 成品料号
        gNo: '', // 内部归并序号
        gdecd: '', // 商品编码
        gdsNm: '', // 企业物料名称
        gdsSpcfModelDesc: '', // 企业规格型号
        entUnitcd: '', // 企业计量单位
        entSfVal: '', // 企业单位比例
        DclUnitcd: '', // 申报单位
        ucnsVerno: '', // BOM版本号
        remainQty: '', // 库存数量
        wasteQty: '', // 废品数量
        defectQty: '', // 残次品数量
      },
      searchForm: [
        {
          name: 'gdsMtno',
          label: '成品料号',
          type: 'text'
        },
        {
          name: 'gNo',
          label: '内部归并序号',
          type: 'text'
        },
        {
          name: 'gdsNm',
          label: '企业物料名称',
          type: 'text'
        },
        {
          name: 'gdsSpcfModelDesc',
          label: '企业规格型号',
          type: 'text'
        },
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload' },
        { key: 'Finfold', label: '成品折料', type: 'primary' },
        { key: 'Export', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
      ],
      // 操作列按钮
      actionColumns: [
        { key: 'Edit', label: '修改' },
        { key: 'View', label: '查阅' }
      ],
      columns: [
        { prop: 'gdsMtno', label: '成品料号', align: 'center' },
        { prop: 'gNo', label: '内部归并序号', align: 'center' },
        { prop: 'gdecd', label: '商品编码', align: 'center', width: 100 },
        { prop: 'gdsNm', label: '企业物料名称', width: 120, showOverflowTooltip: true },
        { prop: 'gdsSpcfModelDesc', label: '企业规格型号', width: 120, showOverflowTooltip: true },
        { prop: 'entUnitcd', label: '企业计量单位', align: 'center' },
        { prop: 'entSfVal', label: '企业单位比例', align: 'center' },
        { prop: 'dclUnitcdNm', label: '申报单位', align: 'center' },
        { prop: 'ucnsVerno', label: 'BOM版本号', align: 'center' },
        { prop: 'remainQty', label: '库存数量', align: 'center' },
        { prop: 'wasteQty', label: '废品数量', align: 'center' },
        { prop: 'defectQty', label: '残次品数量', align: 'center' }
      ],
      rules: {
        gdsMtno: [noEmpty],
        gdsNm: [noEmpty],
        entUnitcd: [noEmpty],
        ucnsVerno: [noEmpty],
        remainQty: [noEmpty, ckDec19N5],
        wasteQty: [noEmpty, ckDec19N5],
        defectQty: [noEmpty, ckDec19N5]
      }
    }
  },
  computed: {
    infoTitle: function () {
      let obj = {
        'add': '新增',
        'view': '查阅',
        'edit': '修改'
      }
      return `企业原始成品-${obj[this.pageType]}`
    },
  },
  watch: {
    'exgForm.gdsMtno': function (v) {
      this.bomUcnsVernoList = []
    }
  },
  methods: {
    fetchData: api.getPreExgList,
    removeData: api.deletePreExgItem,
    getData () {
      this.$refs.tableCard.query()
    },
    // 根据成品料号获取相关商品信息
    getDataByGdsMtno () {
      if (!this.exgForm.gdsMtno) {
        return
      }
      let params = {
        gdsMtno: this.exgForm.gdsMtno,
        docTypecd: '1' // 账册标识
      }
      getDataErpDictImgExg('E', params).then(res => {
        if (res.data) {
          this.exgForm.gNo = res.data.gNo
          this.exgForm.gdecd = res.data.gdecd
          this.exgForm.gdsNm = res.data.gdsNm
          this.exgForm.gdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.exgForm.entUnitcd = res.data.entUnitcd
          this.exgForm.dclUnitcd = res.data.dclUnitcd
          this.exgForm.entSfVal = res.data.entSfVal
        }
      })
      this.getBomList()
    },
    getBomList () {
      // 获取bom版本号下拉
      if (this.exgForm.gdsMtno) {
        let params = {
          exgDdsMtno: this.exgForm.gdsMtno,
          docTypecd: '1'
        }
        getPullDown(params).then(res => {
          this.bomUcnsVernoList = res.data || []
        })
      }
    },
    // 保存事件
    handleSave () {
      this.$refs.exgForm.validate((valid, errorFiled) => {
        if (valid) {
          let params = {
            ...this.exgForm,
            ...this.extraParam
          }
          if (!this.exgForm.oid) { // 新增保存
            api.addPreExgItem(params).then(res => {
              if (res.data) {
                for (let key in this.exgForm) {
                  this.exgForm[key] = res.data[key]
                }
                this.pageType = 'edit'
                this.getData()
                this.$message.success('保存成功')
                this.dialogInfoVisible = false
              }
            })
          } else { // 修改保存
            api.updatePreExgItem(params).then(res => {
              this.getData()
              this.$message.success('保存成功')
            })
          }
        }
      })
    },
    // 获取成品料件详细
    getInfoData (id, type) {
      if (id) {
        api.getPreExgInfo(id).then(res => {
          if (res.data) {
            for (let key in this.exgForm) {
              this.exgForm[key] = res.data[key]
            }
            if (type === 'edit') {
              this.getBomList()
            }
          }
        })
      }
    },
    // 成品折料
    handleFinfold () {
      this.$confirm('此操作将覆盖企业原始料件中相应料件的折料数量，是否继续？').then(() => {
        api.finfold(this.extraParam).then(res => {
          this.$message.success('折料成功')
          this.getData()
        })
      })
    },
    // 导出
    handleExport () {
      this.exportExcelloading = true
      const data = {
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.exportPreExg(data).then(res => {
        this.exportExcelloading = false
        this.$message.success('导出成功')
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    // 导入
    handleImport () {
      this.visibleUploadDialogOfTask = true
    },
    handleImportDone () {
      this.$alert('操作已加入后台处理队列中...请在右侧后台任务列表中查看处理结果!')
    },
    handleAdd () {
      this.pageType = 'add'
      for (let key in this.exgForm) {
        this.exgForm[key] = ''
      }
      this.dialogInfoVisible = true
    },
    handleView (row) {
      this.pageType = 'view'
      this.getInfoData(row.oid)
      this.dialogInfoVisible = true
    },
    handleEdit (row) {
      this.pageType = 'edit'
      this.getInfoData(row.oid, 'edit')
      this.dialogInfoVisible = true
    },
    handleInfoClose () {
      this.$refs.exgForm.resetFields()
    },
    handleToolBtnClick (key, row) {
      this[`handle${key}`](row)
    },
    // 上一条
    handleInfoPrev () {
      if (this.infoIndex === 0) {
        this.$message.warning('已经是第一条')
        return
      }
      this.$refs.exgForm.resetFields()
      this.infoIndex--
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.exgForm) {
            this.exgForm[key] = res.data[0][key]
          }
        } else {
          this.infoIndex++
        }
      }).catch(e => {
        this.infoIndex++
      })
    },
    // 下一条
    handleInfoNext () {
      let pagination = this.$refs.tableCard.pagination
      if (this.infoIndex === (pagination.total - 1)) {
        this.$message.warning('已经是最后一条')
        return
      }
      this.$refs.exgForm.resetFields()
      this.infoIndex++
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.exgForm) {
            this.exgForm[key] = res.data[0][key]
          }
        } else {
          this.infoIndex--
        }
      }).catch(e => {
        this.infoIndex--
      })
    },
  },
  created () {
    this.extraParam.parentOid = this.parentOid
    if (this.parentType === 'view') {
      this.btnGroup = this.btnGroup.filter(item => {
        return (item.key === 'Export')
      })
    }
  }
}
</script>
