<template>
  <div>
    <table-card
      ref="tableCard"
      class="noBox"
      showSelection
      border
      height="360"
      size="small"
      btnGroup="refresh"
      noAutoLoad
      :columns="columns"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :extraParam="extraParam"
      @extraBtnAction="handleToolBtnClick">
      <template v-slot:toolbarBtn v-if="tabType === 'Bsc'">
          <el-button size="mini" title="删除" style="color: red;" @click="handleDelete" icon="el-icon-delete"></el-button>
      </template>
    </table-card>
    <el-dialog @open="handleOpen" title="随附单证" :append-to-body="true" width="1000px" :visible.sync="fileFormVisisble">
      <div class="bill--box">
        <el-row class="btns-div" style="margin-bottom: 15px;">
          <el-button type="primary" @click="handleSave" size="mini" v-if="infoType !=='view'">暂存</el-button>
          <el-button size="mini" @click="fileFormVisisble = false">返回</el-button>
        </el-row>
        <el-form ref="fileForm" size="mini" :model="fileForm" label-width="120px" :rules="rules" :disabled="infoType === 'view'">
          <el-row>
            <el-col :span="8">
              <el-form-item label="业务单证类型" prop="blsType">
                <x-filter-select size="mini" v-model="fileForm.blsType" :list="dataSource.BLS_TYPE" disabled></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="业务单证统一编码" prop="seqNoReal">
                <el-input v-model="fileForm.seqNoReal" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="上传人IC卡号" prop="icCardno">
                <el-input v-model="fileForm.icCardno" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="变更/修改次数" prop="chgTmsCnt">
                <el-input v-model="fileForm.chgTmsCnt" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="随附单证格式" prop="acmpFormFmt">
                <x-filter-select size="mini" v-model="fileForm.acmpFormFmt" :list="dataSource.ACMP_FORM_FMT" disabled></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="随附单证类型" prop="acmpFormTypecd">
                <x-filter-select size="mini" v-model="fileForm.acmpFormTypecd" :list="dataSource.ACMP_FORM_TYPECD"></x-filter-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="随附单证编号" prop="acmpFormNo">
                <el-input v-model="fileForm.acmpFormNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="修改标记" prop="modfMarkcd">
                <x-filter-select size="mini" v-model="fileForm.modfMarkcd" :list="dataSource.MODF_MARK" disabled></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="所属单位编码" prop="transferTradeCode">
                <el-input :maxlength="10" @blur="handleCopNoBlur('transferTradeCode')" v-model="fileForm.transferTradeCode"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="所属单位名称" prop="transferTradeName">
                <el-input v-model="fileForm.transferTradeName" :maxlength="512" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="文件名称" prop="acmpFormFileNm">
                <el-input v-model.trim="fileForm.acmpFormFileNm" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="清单商品序号" prop="invtGdsSeqno">
                <el-input v-model="fileForm.invtGdsSeqno" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="rmk">
                <el-input v-model.trim="fileForm.rmk"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <UploadAttach
        v-if="infoType !== 'view'"
        style="margin-top: 15px;"
        @upLoadCallback="handleUploaded"
        accept=".pdf"
        :auto-upload="true"
        :singleSize="3*1024*1024"
        :uploadAction="uploadAction"
        :data="uploadParams"
        drag
        placeholder="只能上传pdf文件，且不超过3M"></UploadAttach>
    </el-dialog>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在下载..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </div>
</template>
<script>
import * as api from '@/api/sas/sasApplyAcmpRl'
import * as common from '@/api/common'
import UploadAttach from '@/components/UploadAttach'
export default {
  components: {
    UploadAttach
  },
  data () {
    const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
    return {
      fileFormVisisble: false,
      exportExcelloading: false,
      dictionaryFields: 'BLS_TYPE,MODF_MARK,ACMP_FORM_TYPECD,ACMP_FORM_FMT',
      dataSource: {},
      infoType: 'add',
      fileForm: {
        oid: '',
        seqNo: '',
        blsType: '',
        seqNoReal: '',
        icCardno: '',
        chgTmsCnt: '',
        acmpFormFmt: '',
        acmpFormTypecd: '',
        acmpFormNo: '',
        modfMarkcd: '',
        transferTradeCode: '',
        transferTradeName: '',
        acmpFormFileNm: '',
        invtGdsSeqno: '',
        rmk: ''
      },
      columns: [
        { label: '序号', type: 'index', align: 'center' },
        { label: '随附单证类型', prop: 'acmpFormTypenm', align: 'center' },
        { label: '随附单证文件名称', prop: 'acmpFormFileNm', minWidth: 200, showOverflowTooltip: true },
        { label: '所属海关编码', prop: 'transferTradeCode', align: 'center' },
        { label: '所属单位名称', prop: 'transferTradeName', minWidth: 200, showOverflowTooltip: true },
        { label: '上传人IC卡', prop: 'icCardno', align: 'center' },
        { label: '清单商品序号', prop: 'invtGdsSeqno', align: 'center' },
        { label: '随附单证单据状态', prop: 'ampTypenm', align: 'center' },
        { label: '修改标志', prop: 'modfMarknm', align: 'left' }
      ],
      rules: {
        blsType: [noEmpty],
        seqNoReal: [noEmpty],
        icCardno: [noEmpty],
        acmpFormFmt: [noEmpty],
        transferTradeCode: [noEmpty],
        transferTradeName: [noEmpty],
        acmpFormFileNm: [noEmpty]
      }
    }
  },
  props: {
    tabType: String,
    optype: String,
    seqNo: {
      type: String,
      default: ''
    },
    chgTmsCnt: {
      type: String,
      default: '0'
    }
  },
  computed: {
    btnGroup: function () {
      let arr = [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit' },
        { key: 'Download', label: '下载', type: 'primary', icon: 'el-icon-download' }
      ]
      if (this.tabType !== 'Bsc') {
        arr = arr.filter(item => {
          return item.key !== 'Add' && item.key !== 'Edit'
        })
      }
      if (this.optype === 'view') {
        arr = arr.filter(item => {
          return item.key !== 'Add' && item.key !== 'Edit'
        })
      }
      return arr
    },
    extraParam: function () {
      let params = {
        chgTmsCnt: this.chgTmsCnt,
        seqNo: this.seqNo,
        tabKey: this.tabType
      }
      return params
    },
    uploadParams: function () {
      let params = {
        seqNo: this.seqNo,
      }
      return params
    },
    uploadAction: function () {
      return process.env.VUE_APP_BASE_API + '/message/filesUpload?seqNo=' + this.seqNo
    },
  },
  methods: {
    fetchData: api.getList,
    handleUploaded (res) {
      if (res.data) {
        this.fileForm.acmpFormFileNm = res.data.newFileName
      }
    },
    // 企业编码字段失去焦点事件
    handleCopNoBlur (field) {
      if (this.fileForm[field]) {
        let params = {
          tradeCode: this.fileForm[field]
        }
        common.getEntInfo(params).then(res => {
          if (res.data) {
            const data = res.data
            if (field === 'transferTradeCode') { // 承揽方海关编码
              this.fileForm.transferTradeName = data.entName
            }
          }
        })
      }
    },
    handleOpen () {
      common.getDictionary(this.dictionaryFields).then(res => {
        this.dataSource = res.data
      })
    },
    handleAdd () {
      this.infoType = 'add'
      for (let key in this.fileForm) {
        this.fileForm[key] = ''
      }
      this.fileForm.blsType = 'B'
      this.fileForm.seqNo = this.seqNo
      this.fileForm.seqNoReal = this.seqNo
      this.fileForm.chgTmsCnt = this.chgTmsCnt
      this.fileForm.modfMarkcd = '3'
      this.fileForm.acmpFormFmt = '2'
      this.fileForm.icCardno = this.$store.getters.userInfo.icCode
      this.fileFormVisisble = true
    },
    handleDelete () {
      const rows = this.$refs.tableCard.getSelectedRows() || []
      if (rows.length > 0) {
        let idList = []
        rows.map(item => {
          idList.push(item.oid)
        })
        api.deleteByList(idList.join(',')).then(res => {
          this.$message.success('删除成功！')
          this.getData()
        })
      } else {
        this.$message.warning('请至少选择一条数据！')
      }
    },
    handleDownload () {
      const rows = this.$refs.tableCard.getSelectedRows() || []
      if (rows.length > 0) {
        this.exportExcelloading = true
        let idList = []
        rows.map(item => {
          idList.push(item.oid)
        })
        api.downloadFile(idList.join(',')).then(res => {
          this.exportExcelloading = false
          this.$message.success('下载完成！')
        }).catch(e => {
          this.exportExcelloading = false
        })
      } else {
        this.$message.warning('请至少选择一条数据！')
      }
    },
    handleView () {
      const currRow = this.$refs.tableCard.getCurrentRow()
      if (currRow) {
        this.infoType = 'view'
        this.getInfo(currRow.oid)
      } else {
        this.$message.warning('请选择一条数据！')
      }
    },
    handleEdit () {
      const currRow = this.$refs.tableCard.getCurrentRow()
      if (currRow) {
        this.infoType = 'edit'
        this.getInfo(currRow.oid)
      } else {
        this.$message.warning('请选择一条数据！')
      }
    },
    getInfo (id) {
      if (id) {
        api.getInfo(this.tabType, id).then(res => {
          if (res.data) {
            for (let key in this.fileForm) {
              this.fileForm[key] = res.data[key]
            }
            this.fileFormVisisble = true
          }
        })
      }
    },
    handleSave () {
      this.$refs.fileForm.validate((valid, errorFiled) => {
        if (valid) {
          if (!this.fileForm.oid) { // 新增保存
            api.addFlie(this.fileForm).then(res => {
              this.fileFormVisisble = false
              this.$message.success('保存成功！')
              this.getData()
            })
          } else { // 修改保存
            api.updateItem(this.fileForm).then(res => {
              this.$message.success('保存成功！')
              this.getData()
            })
          }
        }
      })
    },
    handleToolBtnClick (key) {
      if (this[`handle${key}`]) {
        this[`handle${key}`]()
      }
    },
    getData () {
      this.$refs.tableCard.query()
      this.$refs.tableCard.doLayout()
    }
  }
}
</script>
<style lang="scss">
.upload-attach-item {
  float: left;
  margin: 10px 20px 0 0;

  .pic {
    width: 120px;
    height: 120px;
  }
}
.upload-demo {
  margin-top: 10px;
  .el-upload {
    width: 100%;
    .el-upload-dragger {
      width: 100%;
    }
  }
}
.el-upload__tip {
  margin-left: 1em;
  display: inline-block;
  color: #999;
}
.el-upload--attach-readonly {
  .el-upload {
    display: none;
  }
  .el-upload-list__item-status-label,
  .el-icon-close {
    display: none !important;
  }

  .el-upload-list__item {
    border: none;
  }
}
</style>
