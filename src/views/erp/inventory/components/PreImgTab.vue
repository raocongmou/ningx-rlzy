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
      <el-form class="defalut-form" ref="imgForm" :model="imgForm" :rules="rules" size="small" label-width="120px" :disabled="pageType === 'view'">
        <el-row :gutter="6">
          <el-col :span="6">
            <el-form-item label="料件料号" prop="gdsMtno">
              <el-input @keyup.enter.native="getDataByGdsMtno" :disabled="pageType !== 'add'" v-model="imgForm.gdsMtno" placeholder="回车获取商品信息"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="内部归并序号" prop="gNo">
              <el-input v-model="imgForm.gNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input v-model="imgForm.gdecd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业物料名称" prop="gdsNm">
              <el-input v-model="imgForm.gdsNm" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业规格型号" prop="gdsSpcfModelDesc">
              <el-input v-model="imgForm.gdsSpcfModelDesc" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业计量单位" prop="entUnitcd">
              <el-input v-model="imgForm.entUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业单位比例" prop="entSfVal">
              <el-input v-model="imgForm.entSfVal" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报单位" prop="dclUnitcd">
              <el-input v-model="imgForm.dclUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="原料库存数量" prop="stockQty">
              <el-input v-model="imgForm.stockQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="废料数量" prop="wasteQty">
              <el-input v-model="imgForm.wasteQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成品折料数量" prop="finfoldQty">
              <el-input v-model="imgForm.finfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="废品折料数量" prop="wastefinfoldQty">
              <el-input v-model="imgForm.wastefinfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="残次品折料数量" prop="defectfinfoldQty">
              <el-input v-model="imgForm.defectfinfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="边角料数量" prop="offcutQty">
              <el-input v-model="imgForm.offcutQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="其他调整数量" prop="adjustQty">
              <el-input v-model="imgForm.adjustQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="总库存数量" prop="totstockQty">
              <el-input :value="totstockQty" v-model="imgForm.totstockQty" disabled></el-input>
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
      :data="{operate: '库存管理-企业原始料件', operateInterface: 'erpInventoryPreImgImportService', importParam: JSON.stringify({parentOid: parentOid, emsNo: putrecNo}) }"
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
import UploadDialogOfTask from '@/components/UploadDialogOfTask'
import { verificatRet } from '@/utils/validate'
export default {
  name: 'PreImgTab',
  components: {
    UploadDialogOfTask
  },
  props: {
    parentOid: String,
    parentType: String,
    putrecNo: String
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
      uploadAction: api.importPreImg(),
      extraParam: {
        parentOid: ''
      },
      imgForm: { // 企业原始料件
        oid: '',
        gdsMtno: '', // 料件料号
        gNo: '', // 内部归并序号
        gdecd: '', // 商品编码
        gdsNm: '', // 企业物料名称
        gdsSpcfModelDesc: '', // 企业规格型号
        entUnitcd: '', // 企业计量单位
        entSfVal: '', // 企业单位比例
        DclUnitcd: '', // 申报单位
        stockQty: '', // 原料库存数量
        wasteQty: '', // 废料数量
        finfoldQty: '', // 成品折料数量
        wastefinfoldQty: '', // 废品折料数量
        defectfinfoldQty: '', // 残次品折料数量
        offcutQty: '', // 边角料数量
        adjustQty: '', // 其他调整数量
        totstockQty: '', // 总库存数量
      },
      searchForm: [
        {
          name: 'gdsMtno',
          label: '料件料号',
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
        { key: 'Finfold', label: '生成备案数量', type: 'primary' },
        { key: 'Export', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
      ],
      // 操作列按钮
      actionColumns: [
        { key: 'Edit', label: '修改' },
        { key: 'View', label: '查阅' }
      ],
      columns: [
        { prop: 'gdsMtno', label: '料件料号', align: 'center' },
        { prop: 'gNo', label: '内部归并序号', align: 'center', width: 100 },
        { prop: 'gdecd', label: '商品编码', align: 'center', width: 100 },
        { prop: 'gdsNm', label: '企业物料名称', width: 120, showOverflowTooltip: true },
        { prop: 'gdsSpcfModelDesc', label: '企业规格型号', width: 120, showOverflowTooltip: true },
        { prop: 'entUnitcd', label: '企业计量单位', align: 'center', width: 100 },
        { prop: 'entSfVal', label: '企业单位比例', align: 'center', width: 100 },
        { prop: 'dclUnitcdNm', label: '申报单位', align: 'center' },
        { prop: 'stockQty', label: '原料库存数量', align: 'center', width: 100 },
        { prop: 'wasteQty', label: '废料数量', align: 'center' },
        { prop: 'finfoldQty', label: '成品折料数量', align: 'center', width: 100 },
        { prop: 'wastefinfoldQty', label: '废品折料数量', align: 'center', width: 100 },
        { prop: 'defectfinfoldQty', label: '残次品折料数量', align: 'center', width: 120 },
        { prop: 'offcutQty', label: '边角料数量', align: 'center', width: 100 },
        { prop: 'adjustQty', label: '其他调整数量', align: 'center', width: 100 },
        { prop: 'totstockQty', label: '总库存数量', align: 'center', width: 100 },
      ],
      rules: {
        gdsMtno: [noEmpty],
        gdsNm: [noEmpty],
        entUnitcd: [noEmpty],
        stockQty: [noEmpty, ckDec19N5],
        wasteQty: [noEmpty, ckDec19N5],
        finfoldQty: [noEmpty, ckDec19N5],
        wastefinfoldQty: [noEmpty, ckDec19N5],
        defectfinfoldQty: [noEmpty, ckDec19N5],
        offcutQty: [noEmpty, ckDec19N5],
        adjustQty: [noEmpty, ckDec19N5],
        totstockQty: [noEmpty, ckDec19N5]
      }
    }
  },
  watch: {
    totstockQty: function (v) {
      this.imgForm.totstockQty = v
    }
  },
  computed: {
    infoTitle: function () {
      let obj = {
        'add': '新增',
        'view': '查阅',
        'edit': '修改'
      }
      return `企业原始料件-${obj[this.pageType]}`
    },
    totstockQty: function () {
      let sumFields = ['stockQty', 'wasteQty', 'finfoldQty',
        'wastefinfoldQty', 'defectfinfoldQty', 'offcutQty', 'adjustQty']
      let total = 0
      sumFields.map(item => {
        if (verificatRet.doubleNumber.test(this.imgForm[item])) {
          total += (this.imgForm[item] - 0)
        }
      })
      return total
    }
  },
  methods: {
    fetchData: api.getPreImgList,
    removeData: api.deletePreImgItem,
    getData () {
      this.$refs.tableCard.query()
    },
    // 根据成品料号获取相关商品信息
    getDataByGdsMtno () {
      if (!this.imgForm.gdsMtno) {
        return
      }
      let params = {
        gdsMtno: this.imgForm.gdsMtno,
        docTypecd: '1' // 账册标识
      }
      getDataErpDictImgExg('I', params).then(res => {
        if (res.data) {
          this.imgForm.gNo = res.data.gNo
          this.imgForm.gdecd = res.data.gdecd
          this.imgForm.gdsNm = res.data.gdsNm
          this.imgForm.gdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.imgForm.entUnitcd = res.data.entUnitcd
          this.imgForm.dclUnitcd = res.data.dclUnitcd
          this.imgForm.entSfVal = res.data.entSfVal
        }
      })
    },
    // 保存事件
    handleSave () {
      this.$refs.imgForm.validate((valid, errorFiled) => {
        if (valid) {
          let params = {
            ...this.imgForm,
            ...this.extraParam
          }
          if (!this.imgForm.oid) { // 新增保存
            api.addPreImgItem(params).then(res => {
              if (res.data) {
                for (let key in this.imgForm) {
                  this.imgForm[key] = res.data[key]
                }
                this.pageType = 'edit'
                this.getData()
                this.$message.success('保存成功')
                this.dialogInfoVisible = false
              }
            })
          } else { // 修改保存
            api.updatePreImgItem(params).then(res => {
              this.getData()
              this.$message.success('保存成功')
            })
          }
        }
      })
    },
    // 获取成品料件详细
    getInfoData (id) {
      if (id) {
        api.getPreImgInfo(id).then(res => {
          if (res.data) {
            for (let key in this.imgForm) {
              this.imgForm[key] = res.data[key]
            }
          }
        })
      }
    },
    // 成品折料
    handleFinfold () {
      this.$confirm('此操作将覆盖备案料件中相应料件的数量，是否继续？').then(() => {
        api.imgFinfold(this.extraParam).then(res => {
          this.$message.success('生成备案料件成功！')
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
      api.exportPreImg(data).then(res => {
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
      for (let key in this.imgForm) {
        this.imgForm[key] = ''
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
      this.getInfoData(row.oid)
      this.dialogInfoVisible = true
    },
    // 上一条
    handleInfoPrev () {
      if (this.infoIndex === 0) {
        this.$message.warning('已经是第一条')
        return
      }
      this.$refs.imgForm.resetFields()
      this.infoIndex--
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.imgForm) {
            this.imgForm[key] = res.data[0][key]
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
      this.$refs.imgForm.resetFields()
      this.infoIndex++
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.imgForm) {
            this.imgForm[key] = res.data[0][key]
          }
        } else {
          this.infoIndex--
        }
      }).catch(e => {
        this.infoIndex--
      })
    },
    handleInfoClose () {
      this.$refs.imgForm.resetFields()
    },
    handleToolBtnClick (key, row) {
      this[`handle${key}`](row)
    }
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
