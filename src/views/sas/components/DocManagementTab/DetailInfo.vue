<template>
  <div>
    <el-form ref="formData" :model="formData" :rules="rules" label-width="110px" size="mini">
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="业务单据编号" prop="seqNo">
            <el-input :maxlength="30" v-model="formData.seqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据类型" prop="blsType">
            <el-select
              v-model="formData.blsType"
              ref="blsType"
              disabled
            >
              <el-option label="进口资料" value="6"></el-option>
              <el-option label="出口资料" value="7"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单证类型" prop="edocCode">
            <x-filter-select v-model="formData.edocCode" :list="localDataSource.edocCode" :disabled="isEdit"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="单证有效期" label-width="112px" prop="usefullDate">
            <el-date-picker
              v-model="formData.usefullDate"
              ref="usefullDate"
              autocomplete
              format="yyyy-MM-dd"
              type="datetime"
              :disabled="isAuto"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="13">
          <el-form-item label="文件名称" prop="fileName">
            <el-input :maxlength="250" v-model="formData.fileName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2">
          <el-button type='primary' size="mini" @click="doUpload" :disabled="isEdit">上传</el-button>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="是否保密" prop="isSecret">
            <x-filter-select
              v-model="formData.isSecret"
              size="mini"
              :disabled="isAuto || isCargo"
              :list="dataSource.is_secret"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="备注" prop="rmk">
            <el-input :maxlength="2000" v-model="formData.rmk" :disabled="isAuto"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="上传日期" label-width="112px" prop="createTime">
            <el-date-picker
              v-model="formData.createTime"
              format="yyyy-MM-dd"
              type="datetime"
              disabled
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="上传人" prop="createBy">
            <x-filter-select size="mini" v-model="formData.createBy" :list="personArr" disabled></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据来源" prop="dataFrom">
            <el-select v-model="formData.dataFrom" disabled>
              <el-option label="自动录入" value="0"></el-option>
              <el-option label="人工录入" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-dialog title="上传随附单证" :visible.sync="dialogOcr" append-to-body width="50%">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                @upLoadCallback="upLoadCallback"
                accept=".pdf,.jpg,.jpeg,.png,.bmp,.docx,.doc,.xlsx,.xls,.pptx"
                :uploadAction="uploadAction"
                :data="uploadParams"
                drag
              ></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { getPushDownReviewr } from '@/api/sas/reviews'
import * as api from '@/api/crrc/entBillManager'
import UploadAttach from '@/components/UploadAttach'
import localDataSource from './localDataSource'

export default {
  components: {
    UploadAttach
  },
  props: {
    params: {
      type: Object,
      default: _ => {
        return {
          seqNo: '',
          iEFlag: '',
        }
      }
    },
    rowData: {
      type: Object,
      default: _ => {
        return {}
      }
    },
    dataSource: {
      type: Object,
      default: _ => {
        return {}
      }
    },
    isEdit: {
      type: Boolean,
      default: true
    },
    isSecret: {
      type: Object,
      default: _ => {
        return {}
      }
    },
    isAuto: {
      type: Boolean,
      default: true
    },
    isCargo: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      localDataSource,
      formData: {
        oid: '',
        blsType: '',
        fileName: '',
        acmpFormFileNm: '',
        usefullDate: '',
        decType: '',
        seqNo: '',
        edocCode: '',
        transferTradeCode: '',
        acmpFormFilePath: '',
        rmk: '',
        dataFrom: '',
        createTime: '',
        createBy: '',
        isSecret: '',
        contrNo: '',
        dataClassification: '1'
      },
      importForm: {
        attList: []
      },
      personArr: [],
      infoItem: {},
      rules: {
        seqNo: [{ required: true, message: '不能为空', trigger: 'blur' }],
        edocCode: [{ required: true, message: '不能为空', trigger: 'blur' }]
      },
      dialogOcr: false,
      uploadParams: {
        seqNo: this.seqNo,
        oid: '',
        blsType: '',
        edocCode: ''
      },

    }
  },
  created () {
    this.$nextTick(function () {
      let params = {
        inputCopNo: this.inputCopNo
      }
      getPushDownReviewr(params).then(res => {
        this.personArr = res.data
      })
    })
  },
  watch: {
    formData () {
      this.$forceUpdate()
    },
    // rowData (val) {
    //   this.echoData(val)
    // }
  },
  methods: {
    initAdd () {
      this.$refs.formData.resetFields()
    },
    edit () {
      this.$nextTick(() => {
        this.$refs.usefullDate.focus()
      })
    },
    echoData (rowData) {
      api.selectSasDocManagementById(rowData.oid).then(res => {
        if (res.data) {
          for (const prop in this.formData) {
            this.formData[prop] = res.data[prop]
          }
        }
      })
    },
    async handleSave () {
      await this.$refs.formData.validate()
      const saveFn = this.formData.oid === '' ? api.addSasDocManagementDeclare : api.updateSasDocManagement
      const res = await saveFn(this.formData)
      this.$message.success('保存成功')
      this.$emit('refreshTable', res.data)
      return res.data
    },
    handleAdd () {
      for (const key in this.formData) {
        this.formData[key] = ''
      }
      this.formData.dataFrom = '1'
      this.formData.blsType = { I: '6', E: '7' }[this.params.iEFlag] || '6'
      this.formData.seqNo = this.params.seqNo
      this.$nextTick(() => {
        this.$refs.blsType.focus()
      })
    },
    handleDelete (oidList) {
      if (oidList) {
        api.deleteSasDocManagementTab(oidList).then(res => {
          this.$message.success('删除成功')
          this.$emit('refreshTable', res.data)
        })
      } else {
        this.$message.warning('请至少选择一条数据')
      }
    },
    doUpload () {
      this.uploadParams.seqNo = this.formData.seqNo
      this.uploadParams.oid = this.formData.oid
      this.uploadParams.blsType = this.formData.blsType
      this.uploadParams.edocCode = this.formData.edocCode
      this.dialogOcr = true
    },
    // 导入成功回调
    upLoadCallback (res) {
      this.dialogOcr = false
      if (res.data) {
        this.formData.acmpFormFileNm = res.data.newFileName
        this.formData.fileName = res.data.originalFilename
        this.formData.acmpFormFilePath = res.data.filePath
      }
    }
  },
  computed: {
    uploadAction: function () {
      return process.env.VUE_APP_BASE_API + '/zc/message/filesUpload/ent/other?seqNo=' + this.formData.seqNo + '&edocCode=' + this.formData.edocCode
    },
  }
}
</script>
