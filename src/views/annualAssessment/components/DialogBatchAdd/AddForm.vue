<template>
  <el-form
    ref="vcForm"
    size="mini"
    label-width="120px"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <el-row>
      <el-col :span="12">
        <el-form-item label="文件名称" prop="fileName">
          <el-input
            v-model="formD.fileName"
          />
          <!-- @blur="onChangeBlsType(formD.fileName)"
          @keypress.enter.native="onChangeBlsType(formD.fileName)" -->
        </el-form-item>
      </el-col>
      <!-- <el-col :span="12">
        <el-form-item label="单据类型" prop="blsType">
          <x-filter-select
            v-model="formD.blsType"
            :list="localDataSource.blsType"
          />
        </el-form-item>
      </el-col> -->
    </el-row>

    <el-form-item label-width="0">
      <UploadAttachMultiple
        ref="uploadAttach"
        drag
        accept=""
        :auto-upload="false"
        :data="uploadParams"
        :uploadAction="uploadAction"
        :httpRequestDataFilter="httpRequestDataFilter"
        @change="handleChange"
        @success="handleSuccess"
        @progress="handleProgress"
        @done="handleUploadDone"
      >
        <template #fileList="{fileList, removeFile}">
          <AddTable
            ref="fileTable"
            :form="formD"
            :list="fileList"
            @deleteRow="removeFile"
          ></AddTable>
        </template>
      </UploadAttachMultiple>
    </el-form-item>
  </el-form>
</template>

<script>
import formMixin from '@/mixins/formMixin'
import validateRules from '@/utils/validateRules'
import localDataSource from '@/views/crrc/EntBillManager/localDataSource'
import UploadAttachMultiple from '@/components/UploadAttach/UploadMultiple'
import AddTable from './AddTable'
import * as api_hr from '@/api/hr/hrAnnualAssessmentController';
// import { addSasDocManagement } from '@/api/crrc/entBillManager'
import * as api from '@/api/hr/userFile.js'

export default {
  name: 'AddForm',
  components: {
    UploadAttachMultiple,
    AddTable,
  },
  mixins: [formMixin],
  props: {
    infoForm: {
      type: Object,
      default: () => ({
        // fileName: "",
        // docName: "",
        // fileUuid: "",
        // fileUrl: "",
      })
    },
    optypeSun: {
      type: String,
      default: 'add'
    },
    fileName: {
      type: String,
      default: '',
    },
  },
  data () {
    return {
      uploadAction: '/api/tscp-filesystem/file/upload/',
      formD: {
        fileName: "", // 文件名称
      },
      rulesD: {
      }
    }
  },
  computed: {
    uploadParams () {
      return {
        fileName: this.formD.fileName !== "" ? this.formD.fileName : this.infoForm.fileName,
      }
    },
  },
  methods: {
    save () {
      this.validate().then(bool => {
        this.$refs.uploadAttach.submit()
      }).catch(e => {
      })
    },

    addSave (data) {
      this.infoForm.fileName = data[0].fileName;
      this.infoForm.docName = data[0].fileName;
      // this.infoForm.fileId = item.fileId;
      this.infoForm.fileUrl = data[0].fileUrl;
      this.infoForm.fileUuid = data[0].fileId;
      if(this.optypeSun === "Add") {
        return api_hr.addAnnualAssessment(this.infoForm)
      } else if(this.optypeSun === "Update" || this.optypeSun === "View") {
        return api_hr.updateAnnualAssessment(this.infoForm)
      } else {
        this.$alert("查阅模式下无法上传文件, 请联系管理员！");
        return;
      }
    },

    async httpRequestDataFilter (res, option) {
      console.log('res', res);
      await this.addSave(res.data)
      return res
    },

    handleChange (file, fileList, total) {
      this.$emit('progress', total)
    },

    handleProgress (event, file, fileList, total) {
      this.$emit('progress', total)
    },

    handleSuccess (response, file, fileList) {
      console.log('response', response);
      console.log('file', file);
      console.log('fileList', fileList);
      // 保存该文件
      // this.saveFile();
      if (fileList.length && fileList.find(item => item.status !== 'success')) {
        // this.$emit('done', fileList)
        this.$emit('handleCancel', false)
      } else {
        this.$emit('handleCancel', true)
      }
      this.$message.success(`【${file.name}】上传成功！`)
    },
    // saveFile() {
    //   api.addFile(this.infoForm).then(res => {})
    // },
    handleUploadDone (fileList) {
      setTimeout(() => {
        this.$message.success(`总共有【${fileList.length}】个文件上传成功！`)
        this.$emit('success', fileList)
      }, 600)
    },
  },

  mounted () {
    console.log('optypeSun', this.optypeSun);
  },
}
</script>
