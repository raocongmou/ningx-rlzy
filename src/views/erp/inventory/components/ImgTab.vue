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
      <el-form ref="cusImgForm" :model="cusImgForm" :rules="rules" size="small" label-width="120px" :disabled="pageType === 'view'">
        <el-row :gutter="6">
          <el-col :span="6">
            <el-form-item label="备案料号" prop="gdsMtno">
              <el-input @keyup.enter.native="getDataByGdsMtno" v-model="cusImgForm.gdsMtno" :disabled="pageType === 'edit'" placeholder="回车获取商品信息"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案序号" prop="putrecSeqno">
              <el-input @keyup.enter.native="getDataByGdsSeqno" v-model="cusImgForm.putrecSeqno" :disabled="pageType === 'edit'" placeholder="回车获取商品信息"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="内部归并序号" prop="gNo">
              <el-input v-model="cusImgForm.gNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input v-model="cusImgForm.gdecd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品名称" prop="gdsNm">
              <el-input v-model="cusImgForm.gdsNm" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
              <el-input v-model="cusImgForm.gdsSpcfModelDesc" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报单位" prop="dclUnitcd">
              <el-input v-model="cusImgForm.dclUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="库存数量" prop="stockQty">
              <el-input v-model="cusImgForm.stockQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="废料数量" prop="wasteQty">
              <el-input v-model="cusImgForm.wasteQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成品折料数量" prop="finfoldQty">
              <el-input v-model="cusImgForm.finfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="废品折料数量" prop="wastefinfoldQty">
              <el-input v-model="cusImgForm.wastefinfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="残次品折料数量" prop="defectfinfoldQty">
              <el-input v-model="cusImgForm.defectfinfoldQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="边角料数量" prop="offcutQty">
              <el-input v-model="cusImgForm.offcutQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="其他调整数量" prop="adjustQty">
              <el-input v-model="cusImgForm.adjustQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="实际剩余数量" prop="realstockQty">
              <el-input v-model="cusImgForm.realstockQty"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <upload-dialog-of-task
      title="企业备案料件异步导入"
      accept=".xls,.xlsx"
      name="import"
      :multiple="false"
      :show-file-list="false"
      :data="{operate: '库存管理-企业备案料件', operateInterface: 'erpInventoryImgImportService', importParam: JSON.stringify({parentOid: parentOid, emsNo: putrecNo}) }"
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
import { selectByEmsNoAndGdsMtno, selectByEmsNoAndGdsSeqno } from '@/api/ems/emsImg'
import UploadDialogOfTask from '@/components/UploadDialogOfTask'
export default {
  name: 'ImgTab',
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
      uploadAction: api.importCusImg(),
      extraParam: {
        parentOid: ''
      },
      cusImgForm: { // 企业原始成品
        oid: '',
        gdsMtno: '', // 备案料号
        putrecSeqno: '', // 备案序号
        gNo: '', // 内部归并序号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        gdsSpcfModelDesc: '', // 规格型号
        DclUnitcd: '', // 申报单位
        stockQty: '', // 库存数量
        wasteQty: '', // 废料数量
        finfoldQty: '', // 成品折料数量
        wastefinfoldQty: '', // 废品折料数量
        defectfinfoldQty: '', // 残次品折料数量
        offcutQty: '', // 边角料数量
        adjustQty: '', // 其他调整数量
        realstockQty: '', // 实际剩余数量
      },
      searchForm: [
        {
          name: 'gdsMtno',
          label: '备案料号',
          type: 'text'
        },
        {
          name: 'putrecSeqno',
          label: '备案序号',
          type: 'text'
        },
        {
          name: 'gNo',
          label: '内部归并序号',
          type: 'text'
        },
        {
          name: 'gdsNm',
          label: '商品名称',
          type: 'text'
        },
        {
          name: 'gdsSpcfModelDesc',
          label: '规格型号',
          type: 'text'
        },
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload' },
        { key: 'Export', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
      ],
      // 操作列按钮
      actionColumns: [
        { key: 'Edit', label: '修改' },
        { key: 'View', label: '查阅' }
      ],
      columns: [
        { prop: 'gdsMtno', label: '备案料号', align: 'center' },
        { prop: 'putrecSeqno', label: '备案序号', align: 'center' },
        { prop: 'gNo', label: '内部归并序号', align: 'center', width: 100 },
        { prop: 'gdecd', label: '商品编码', align: 'center', width: 100 },
        { prop: 'gdsNm', label: '商品名称', width: 120, showOverflowTooltip: true },
        { prop: 'gdsSpcfModelDesc', label: '规格型号', width: 120, showOverflowTooltip: true },
        { prop: 'dclUnitcdNm', label: '申报单位', align: 'center' },
        { prop: 'stockQty', label: '库存数量', align: 'center' },
        { prop: 'wasteQty', label: '废料数量', align: 'center' },
        { prop: 'finfoldQty', label: '成品折料数量', align: 'center', width: 120 },
        { prop: 'wastefinfoldQty', label: '废品折料数量', align: 'center', width: 120 },
        { prop: 'defectfinfoldQty', label: '残次品折料数量', align: 'center', width: 120 },
        { prop: 'offcutQty', label: '边角料数量', align: 'center', width: 100 },
        { prop: 'adjustQty', label: '其他调整数量', align: 'center', width: 100 },
        { prop: 'realstockQty', label: '实际剩余数量', align: 'center', width: 100 }
      ],
      rules: {
        gdsMtno: [noEmpty],
        putrecSeqno: [noEmpty],
        gdsNm: [noEmpty],
        stockQty: [noEmpty, ckDec19N5],
        wasteQty: [noEmpty, ckDec19N5],
        finfoldQty: [noEmpty, ckDec19N5],
        wastefinfoldQty: [noEmpty, ckDec19N5],
        defectfinfoldQty: [noEmpty, ckDec19N5],
        offcutQty: [noEmpty, ckDec19N5],
        adjustQty: [noEmpty, ckDec19N5],
        realstockQty: [noEmpty, ckDec19N5],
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
      return `企业备案料件-${obj[this.pageType]}`
    },
  },
  methods: {
    fetchData: api.getCusImgList,
    removeData: api.deleteCusImgItem,
    getData () {
      this.$refs.tableCard.query()
    },
    // 根据成品料号获取相关商品信息
    getDataByGdsMtno () {
      if (!this.cusImgForm.gdsMtno) {
        return
      }
      selectByEmsNoAndGdsMtno(this.cusImgForm.gdsMtno, this.putrecNo).then(res => {
        if (res.data) {
          this.cusImgForm.gNo = res.data.gNo
          this.cusImgForm.putrecSeqno = res.data.gdsSeqno
          this.cusImgForm.gdecd = res.data.gdecd
          this.cusImgForm.gdsNm = res.data.gdsNm
          this.cusImgForm.gdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.cusImgForm.dclUnitcd = res.data.dclUnitcd
        }
      })
    },
    getDataByGdsSeqno () {
      if (!this.cusImgForm.putrecSeqno) {
        return
      }
      selectByEmsNoAndGdsSeqno(this.cusImgForm.putrecSeqno, this.putrecNo).then(res => {
        if (res.data) {
          this.cusImgForm.gNo = res.data.gNo
          this.cusImgForm.gdecd = res.data.gdecd
          this.cusImgForm.gdsMtno = res.data.gdsMtno
          this.cusImgForm.gdsNm = res.data.gdsNm
          this.cusImgForm.gdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.cusImgForm.dclUnitcd = res.data.dclUnitcd
        }
      })
    },
    // 保存事件
    handleSave () {
      this.$refs.cusImgForm.validate((valid, errorFiled) => {
        if (valid) {
          let params = {
            ...this.cusImgForm,
            ...this.extraParam
          }
          if (!this.cusImgForm.oid) { // 新增保存
            api.addCusImgItem(params).then(res => {
              if (res.data) {
                for (let key in this.cusImgForm) {
                  this.cusImgForm[key] = res.data[key]
                }
                this.pageType = 'edit'
                this.getData()
                this.$message.success('保存成功')
                this.dialogInfoVisible = false
              }
            })
          } else { // 修改保存
            api.updateCusImgItem(params).then(res => {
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
        api.getCusImgInfo(id).then(res => {
          if (res.data) {
            for (let key in this.cusImgForm) {
              this.cusImgForm[key] = res.data[key]
            }
          }
        })
      }
    },
    // 导出
    handleExport () {
      this.exportExcelloading = true
      const data = {
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.exportCusImg(data).then(res => {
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
      for (let key in this.cusImgForm) {
        this.cusImgForm[key] = ''
      }
      this.cusImgForm.parentOid = this.parentOid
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
      this.$refs.cusImgForm.resetFields()
      this.infoIndex--
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.cusImgForm) {
            this.cusImgForm[key] = res.data[0][key]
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
      this.$refs.cusImgForm.resetFields()
      this.infoIndex++
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.extraParam,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getPreExgList(params).then(res => {
        if (res.data) {
          for (let key in this.cusImgForm) {
            this.cusImgForm[key] = res.data[0][key]
          }
        } else {
          this.infoIndex--
        }
      }).catch(e => {
        this.infoIndex--
      })
    },
    handleInfoClose () {
      this.$refs.cusImgForm.resetFields()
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
