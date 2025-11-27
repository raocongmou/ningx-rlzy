<template>
  <div>
    <el-form ref="formData" :model="formData" :rules="rules" label-width="110px" size="mini">
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="业务单据编号" prop="seqNo">
            <el-input :maxlength="30" v-model="formData.seqNo" :disabled="isReadonlyAuto"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据类型" prop="blsType">
            <x-filter-select
              v-model="formData.blsType"
              :disabled="isReadonlyAuto"
              :list="localDataSource.blsType"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单证类型" prop="edocCode">
            <x-filter-select v-model="formData.edocCode" :disabled="isReadonlyAuto" :list="localDataSource.edocCode" />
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
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              :disabled="readonly"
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
          <el-button type='primary' size="mini" @click="doUpload" :disabled="isReadonlyAuto">上传</el-button>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="是否保密" prop="isSecret">
            <x-filter-select size="mini" v-model="formData.isSecret" :list="optionDictionary.is_secret"
                             :disabled="readonly"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="备注" prop="rmk">
            <el-input :maxlength="2000" v-model="formData.rmk" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="上传日期" label-width="112px" prop="createTime">
            <el-date-picker v-model="formData.createTime" format="yyyy-MM-dd" type="datetime" disabled />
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
              >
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
                accept=".bmp,.jpg,.png,.jpeg,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.pdf"
                :uploadAction="uploadAction"
                :data="uploadParams"
                drag
                placeholder="只能上传[.bmp,.jpg,.png,.jpeg,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.pdf]文件，且不超过20M"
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
import { getDictionary } from '@/api/redis'
import UploadAttach from '@/components/UploadAttach'
import { objectFill } from '@/utils/commonFn'
import localDataSource from '../localDataSource'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: {
    XFilterSelect,
    UploadAttach
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        seqNo: ''
      })
    },
    readonly: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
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
        isSecret: '',
        contrNo: ''
      },
      importForm: {
        attList: []
      },
      personArr: [],
      infoItem: {},
      rules: {
        seqNo: [{ required: true, message: '不能为空', trigger: 'blur' }]
      },
      dialogOcr: false,
      uploadParams: {
        seqNo: this.seqNo,
        oid: '',
        blsType: '',
        entFile: 'entFile'
      },
      optionDictionary: {
        is_secret: []
      },
      localDataSource: localDataSource
    }
  },
  computed: {
    uploadAction () {
      return process.env.VUE_APP_BASE_API + '/zc/message/filesUpload/ent?seqNo=' + this.formData.seqNo
    },
    // 手动上传
    isReadonlyAuto () {
      return this.readonly || (this.formData.oid !== '' && this.formData.dataFrom === '1')
    }
  },
  watch: {
    formData () {
      this.$forceUpdate()
    }
  },
  methods: {
    fetchData () {
      if (this.params.oid) {
        api.selectSasDocManagementById(this.params.oid).then(res => {
          objectFill(this.formData, res.data)
        })
      } else {
        this.handleAdd()
      }
    },
    async handleSave () {
      await this.$refs.formData.validate()
      const saveFn = this.params.oid ? api.updateSasDocManagement : api.addSasDocManagement

      const res = await saveFn(this.formData)
      this.$message.success('保存成功')
      this.$emit('refreshTable', res.data)

      return res
    },
    handleAdd () {
      for (const key in this.formData) {
        this.formData[key] = ''
      }
      this.formData.dataFrom = '1'
      this.formData.seqNo = this.params.seqNo
    },
    doUpload () {
      this.uploadParams.seqNo = this.formData.seqNo
      this.uploadParams.oid = this.formData.oid
      this.uploadParams.blsType = this.formData.blsType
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
  mounted () {
    getDictionary(Object.keys(this.optionDictionary).join(',')).then(res => {
      this.optionDictionary = res.data
    })

    this.fetchData()

    this.$nextTick(function () {
      getPushDownReviewr({
        inputCopNo: this.inputCopNo
      }).then(res => {
        this.personArr = res.data
      })
    })
  }
}
</script>
