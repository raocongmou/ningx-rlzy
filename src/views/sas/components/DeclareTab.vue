<template>
  <div class="info-tab-item">
    <div class="bill--box">
      <table-card
        ref="tableCard"
        v-loading="loading"
        v-model="list"
        style="margin-top: 20px;"
        class="noBox"
        border
        stripe
        size="small"
        btnGroup="refresh"
        header-cell-class-name="text-center"
        actionColumnWidth="300"
        height="auto"
        :showSelection="true"
        :extraBtns="extraGroup"
        :extraParam="tableQuery"
        :getList="fetchData"
        :columns="columns"
        :actionColumns="btnGroup"
        @currentChange="handleRowClick"
        @action="handleActions"
        @extraBtnAction="handleExtraBtnAction"
        @selectionChange="selectionChange"
      ></table-card>

      <el-dialog title="上传随附单证" :visible.sync="dialogOcr" width="640px">
        <UploadAttach
          v-if="dialogOcr"
          v-model="importForm.attList"
          accept=".jpg,.jpeg,.png,.bmp,.pdf,.zip,.rar"
          drag
          :multiple="false"
          :uploadAction="uploadAction"
          :data="uploadParams"
          @upLoadCallback="upLoadCallback"
        ></UploadAttach>
      </el-dialog>
      <el-dialog
        title="详细信息"
        width="80%"
        append-to-body
        :visible.sync="visibleDetail"
      >
        <detail-info-doc
          ref="detailInfoDoc"
          :params="params"
          :rowData="rowData"
          :dataSource="dataSource"
          @refreshTable="visibleDetail = false; getData()"
        ></detail-info-doc>
        <template #footer>
          <el-button @click="visibleDetail=false">取消</el-button>
          <el-button type="primary" icon="el-icon-save" @click="handSave">保存</el-button>
        </template>
      </el-dialog>
      <el-dialog
        :title="`PDF预览（${viewTitle}）`"
        :visible.sync="viewVisible"
        width="96%"
        top="5vh"
        center
      >
        <declare-tab-view
          v-if="viewVisible"
          ref="declareTabView"
          :headId="headId"
          :docType="docType"
          :iEFlag="iEFlag"
        ></declare-tab-view>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import * as api from '@/api/sas/docPackage'
import DetailInfoDoc from './UploadAttachDocView/DetailInfoDoc'
import { selectCopDecDclBscBySeqNo } from '@/api/crrc/copDecDclBsc'
import oriData from './data.js'
import UploadAttach from '@/components/UploadAttach'
import DeclareTabView from './DeclareTabView'
import { downloadFile } from '@/utils/download'
import { objectFill } from '@/utils/commonFn'
import * as common from '@/api/common'

const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  components: {
    UploadAttach,
    DetailInfoDoc,
    DeclareTabView,
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        iEFlag: 'I',
      }),
    },
    docType: {
      type: String,
    },
    iEFlag: {
      type: String,
      default: '',
    },
    supvModecd: {
      type: String,
      default: '',
    },
    seqNo: {
      type: String,
      default: '',
    },
    edocCode: {
      type: String,
      default: '',
    },
    headId: {
      type: String,
      default: '',
    },
    // 是否一般贸易
    isGernalTrade: {
      type: Boolean,
      default: false,
    },
    editablePart: Boolean,
    inputCopNo: String,
  },
  data () {
    const h = this.$createElement
    const self = this
    return {
      visibleDetail: false,
      detailVisible: false,
      infoItem: {},
      rowData: {},
      dataSource: {},
      ocrForm: {
        oid: '',
        acmpFormSeqno: '',
        blsType: '',
        ecoCertNo: '',
        seqNo: this.seqNo,
        decType: '',
        acmpFormFileNm: '',
        rmk: '',
        poNo: '',
        acmpFormTypecd: 'FILE',
        fileName: '',
        acmpFormFilePath: '',
        chgTmsCnt: 0,
        edocCode: '',
        isSecret: '',
      },
      formData: {
        oid: '',
        blsType: '',
        fileName: '',
        acmpFormFileNm: '',
        usefullDate: '',
        decType: '',
        seqNo: '',
        transferTradeCode: '',
        acmpFormFilePath: '',
        rmk: '',
        dataFrom: '',
        createTime: '',
        createBy: '',
        isSecret: '0',
        contrNo: '',
      },
      infoDataLoading: false,
      oriData,
      columns: [
        { prop: 'acmpFormSeqno', label: '单证序号', width: '140px', align: 'center' },
        {
          prop: 'edocCodeNm',
          label: '单据类别',
          align: 'center',
          formatter: (row, column, cellValue, index) => {
            const requiredList = ['00000004']

            if (this.iEFlag === 'I') {
              Array.prototype.push.apply(requiredList, ['00000001', '00000002'])
              // 当运输方式为公路时提运单为非必填
              if (self.copDecDclBscHeadInfo.transportModel !== '4') {
                requiredList.push('00000003')
              }
              // 是否办理合同外运输申请单为Y时，运输申请单为必填
              if (self.copDecDclBscHeadInfo.isTradeReq === 'Y') {
                requiredList.push('80000002')
              }
            }

            return h('span', {
              'class': {
                requiredAfter: requiredList.includes(row.edocCode),
              },
            }, cellValue)
          },
        },
        { prop: 'fileName', label: '单证名称' },
      ],
      optionDataSource: {},
      blsTypeOptions: [
        {
          value: '6',
          label: '进口资料',
        },
        {
          value: '7',
          label: '出口资料',
        },
      ],
      decTypeOptions: [
        {
          value: '1',
          label: '是',
        }, {
          value: '0',
          label: '否',
        },
      ],
      edocCodeOptions: [
        {
          value: '00000001',
          label: '发票',
        },
        {
          value: '00000002',
          label: '装箱单',
        },
        {
          value: '00000003',
          label: '提运单',
        },
        {
          value: '00000004',
          label: '合同',
        },
        {
          value: '00000005',
          label: '其他',
        },
        {
          value: '00000009',
          label: '原产地证',
        },
        {
          value: '80000001',
          label: '质保文件',
        },
        {
          value: '80000002',
          label: '运输申请单',
        },
      ],
      rules: {
        blsType: [noEmpty],
        ecoCertNo: [noEmpty],
        poNo: [noEmpty],
        decType: [noEmpty],
        acmpFormFileNm: [noEmpty],
        edocCode: [noEmpty],
      },
      loading: false,
      list: [],
      tableQuery: {
        seqNo: this.seqNo,
        bizopEtpsno: this.inputCopNo,
        blsType: this.iEFlag === 'I' ? '9' : '10',
      },
      infoStatus: 'view',
      infoHasChange: false,
      importForm: {
        attList: [],
      },
      dialogOcr: false,
      dialogOcrDoc: false,
      uploadParams: {
        seqNo: this.seqNo,
        oid: '',
        bizopEtpsno: this.inputCopNo,
      },
      // PDF预览
      viewTitle: '',
      viewVisible: false,
      src: null,
      // 报关申请单表头信息
      copDecDclBscHeadInfo: {
        oid: '',
        transportModel: '', // 运输方式（”4“：公路运输）
        isTradeReq: '', // 是否办理合同外运输申请单
      },
      selectionRows: [],
    }
  },
  computed: {
    disabledField () {
      return this.editablePart
    },
    isEdit: function () {
      return this.infoStatus === 'edit'
    },
    isAdd: function () {
      return this.infoStatus === 'add'
    },
    btnGroup: function () {
      let flag = this.docType === 'view'
      return [
        { key: 'Upload', label: '上传', type: 'primary', icon: 'el-icon-plus', disabled: flag },
        // { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: flag },
        { key: 'Delete', label: '删除', type: 'primary', icon: 'el-icon-delete', disabled: flag },
        { key: 'ViewPdf', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Download', label: '下载', type: 'primary', icon: 'el-icon-download' },
      ]
    },
    uploadAction: function () {
      return process.env.VUE_APP_BASE_API + '/sas/sasDocManagement/fileUpload'
    },
    extraGroup () {
      return [
        { key: 'BatchDownload', label: '批量下载', type: 'primary', icon: 'el-icon-download' },
        { key: 'UploadOtherDoc', label: '上传其他单证', type: 'primary', icon: 'el-icon-upload' },
      ]
    },
  },
  methods: {
    fetchData: api.selectSasDocManagementListDocTab,
    deleteData: api.deleteSasDocManagementDeclare,
    // 获取申请单表头信息
    fetchHeadData () {
      selectCopDecDclBscBySeqNo(this.seqNo).then(res => {
        this.copDecDclBscHeadInfo = objectFill(this.copDecDclBscHeadInfo, res.data)
      })
    },
    // 设置默认值
    setDefalutData () {
      // 一般贸易情况进口默认料件、出口默认成品
      if (this.isGernalTrade) {
        this.ocrForm.blsType = this.iEFlag === 'I' ? '6' : '7'
        this.ocrForm.decType = '1'
      } else {
        this.ocrForm.blsType = this.iEFlag === 'I' ? '6' : '7'
      }
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.ocrForm.clearValidate()
        }, 3000)
      }
    },
    // 列表行点击查阅
    handleRowClick (row) {
      this.getInfo(row.oid)
    },
    // 获取详细
    getInfo (id) {
      if (id) {
        this.infoStatus = 'view'
        this.infoDataLoading = true
        api.viewSasDocManagement(id).then(res => {
          if (res.data) {
            for (let key in this.ocrForm) {
              if (res.data[key] === null || res.data[key] === undefined) {
                this.ocrForm[key] = ''
              } else {
                this.ocrForm[key] = res.data[key]
              }
            }
            let _this = this
            setTimeout(function () {
              _this.infoItem = Object.assign({}, _this.ocrForm)
              // _this.getSelectWorkOrderNoList()
            }, 100)
            this.$refs.ocrForm.clearValidate()
            this.infoHasChange = false
            this.$nextTick(() => {
              this.infoDataLoading = false
            })
          }
        }).catch(() => {
          this.infoDataLoading = false
        })
      }
    },
    // 统一按钮点击
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    handleExtraBtnAction (key) {
      this['handle' + key]()
    },
    // 新增
    handleAdd () {
      if (this.infoHasChange) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
        }).then(() => {
          this.handleSave()
        }).catch(() => {
          this.infoStatus = 'add'
          this.getSetInitData()
        })
      } else {
        this.infoStatus = 'add'
        this.getSetInitData()
      }
    },
    // 保存
    // handleSave () {
    //   this.ocrForm.seqNo = this.seqNo
    //   this.$refs.ocrForm.validate((valid, errorFiled) => {
    //     if (valid) {
    //       this.saveForm()
    //     }
    //   })
    // },
    initDataSource () {
      common.getDictionary(this.dictionaryFields).then(res => {
        this.dataSource = res.data
      })
    },
    saveForm () {
      if (this.ocrForm.oid) { // 修改保存
        api.updateSasDocManagement(this.ocrForm).then(res => {
          this.$message({
            type: 'success',
            message: '保存成功',
          })
          this.infoStatus = 'view'
          this.infoItem = Object.assign({}, this.ocrForm)
          this.getData()
        })
      } else { // 新增保存
        api.addSasDocManagement(this.ocrForm).then(res => {
          this.$message({
            type: 'success',
            message: '新增成功',
          })
          this.infoStatus = 'view'
          this.infoItem = Object.assign({}, this.ocrForm)
          this.getData()
        })
      }
    },
    // 下载
    handleDownload (row) {
      if ([null, ''].includes(row.acmpFormFileNm)) {
        this.$message.warning('单证文件未上传！')
      } else {
        let options = {
          url: `/api/sas/sasDocManagement/${row.oid}/preview`,
          params: {},
        }
        downloadFile(options)
      }
    },
    // 批量下载
    handleBatchDownload () {
      if (this.selectionRows.length === 0) {
        this.$message.error('请勾选至少一条数据')
        return
      }
      // console.log('this.seelctioinRows=',JSON.stringify(this.selectionRows))
      let idList = this.selectionRows.map(e => {
        return e.oid
      }).join(',')
      this.loading = true
      api.docPdfBatchDownloadEnt({ idList }).then(res => {
        this.loading = false
        this.$message.success(res.message)
      }).catch(_ => {
        this.loading = false
      })
    },
    // 上传其他单证
    handleUploadOtherDoc () {
      this.visibleDetail = true
      this.params.seqNo = this.seqNo
      this.params.iEFlag = this.iEFlag
      this.formData.blsType = this.iEFlag === 'I' ? '9' : '10'
      this.params.edocCode = this.edocCode
      this.$nextTick(() => {
        this.$refs.detailInfoDoc.handleAdd()
      })
    },
    getData (res) {
      if (res) {
        this.$refs.tableCard.$el.querySelector('[title="刷新"]').id = res.data
      }
      this.$refs.tableCard.query()
    },
    // 新增获取默认初始值
    getSetInitData () {
      for (let key in this.ocrForm) {
        this.ocrForm[key] = ''
      }
      this.infoItem = Object.assign({}, this.ocrForm)
      this.setDefalutData()
    },
    // 删除
    handleDelete (row) {
      if (row.oid !== '') {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          api.deleteSasDocManagementByIdDeclare(row.oid).then(res => {
            this.$message({
              type: 'success',
              message: res.message,
            })
            this.getData()
          })
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择删除记录',
        })
      }
    },
    handSave () {
      this.$refs.detailInfoDoc.handleSave()
      this.getData()
    },
    // 导入成功回调
    upLoadCallback (res) {
      this.dialogOcr = false
      if (res.data) {
        this.ocrForm.acmpFormFileNm = res.data.newFileName
        this.ocrForm.fileName = res.data.originalFilename
        this.ocrForm.acmpFormFilePath = res.data.filePath
        this.$refs.tableCard.query()
      }
    },
    handleUpload (row) {
      this.uploadParams.seqNo = this.seqNo
      this.uploadParams.oid = row.oid
      this.uploadParams.bizopEtpsno = this.inputCopNo
      this.dialogOcr = true
    },
    uploadFile () {
      this.dialogOcr = true
    },
    handleViewPdf (row) {
      /* if (this.copDecDclBscHeadInfo.oid && this.iEFlag === 'E' && [null, ''].includes(row.acmpFormFileNm) && ['00000001', '00000002'].includes(row.edocCode)) {
        // 出口资料单证管理“发票”，“装箱单”没有附件的时候打开“报关申请单报表”页面
        const rpx = {
          '00000001': 'dclinvno', // 发票
          '00000002': 'dclcontainer' // 装箱单
        }[row.edocCode]
        const params = {
          oid: this.copDecDclBscHeadInfo.oid
        }
        if (rpx === 'dclcontainer') {
          params.seqNo = this.seqNo
        }
        window.open(getReportUrl(rpx, params), '_blank')
      } else */
      // 以上出口资料-单证管理-发票、装箱单的查阅功能，搬移到出口资料table列表头部的按钮上
      if ([null, ''].includes(row.acmpFormFileNm)) {
        this.$message.warning('单证文件未上传！')
      } else {
        this.viewTitle = row.edocCodeNm
        this.viewVisible = true
        this.$nextTick(() => {
          this.$refs.declareTabView.open(row)
        })
      }
    },
    selectionChange (rows) {
      this.selectionRows = rows
    },
  },
  created () {
    this.initDataSource()
  },
  mounted () {
    this.$nextTick(function () {
      this.setDefalutData()
      this.fetchHeadData()
    })
    this.$refs.tableCard.query()
  },
}
</script>
<style lang="scss" scoped>
::v-deep {
  .with-btn-box {
    position: relative;
  }

  .with-btn-box button {
    position: absolute;
    z-index: 2;
    top: 50%;
    transform: translateY(-50%);
    right: 2px;
  }

  .with-2-btn-box input.el-input__inner {
    padding-right: 30px;
  }

  span.requiredAfter::after {
    content: "*";
    margin-right: 4px;
    padding-left: 5px;
    line-height: 1;
    color: red;
    font-size: 16px;
  }
}
</style>
