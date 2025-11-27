<template>
  <el-dialog
    title="上传"
    width="600px"
    append-to-body
    destroy-on-close
    :visible.sync="dialogVisible"
  >
    <el-form
      ref="vcForm"
      :model="formD"
      label-width="72px"
    >
      <el-form-item label="附件类型" prop="edocCode">
        <x-filter-select
          v-model="formD.edocCode"
          :list="localDataSource.edocType"
        />
      </el-form-item>
      <el-form-item label="附件说明" prop="edocNote">
        <el-input v-model="formD.edocNote"></el-input>
      </el-form-item>
      <el-form-item label="附件名称" prop="edocName">
        <el-input v-model="formD.edocName" disabled></el-input>
        <UploadAttach
          style="margin-top: 10px"
          v-model="formD.attList"
          drag
          :multiple="false"
          :accept="accept"
          :placeholder="placeholder"
          :show-file-list="false"
          :data="formD"
          :uploadAction="uploadAction"
          @upLoadCallback="upLoadCallback"
        />
      </el-form-item>
      <el-form-item label="附件大小" prop="edocSize">
        <el-input v-model="formD.edocSize" disabled></el-input>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script>
import dialogMixin from '@/mixins/dialogMixin'
import formMixin from '@/mixins/formMixin'
import UploadAttach from '@/components/UploadAttach'
import { getFileUploadUrl } from '@/api/crrc/zcJmsPrjbaedoc'
import localDataSource from './localDataSource'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: {
    XFilterSelect,
    UploadAttach
  },
  mixins: [
    dialogMixin,
    formMixin
  ],
  props: {
    accept: {
      type: String,
      default: '.jpg,.jpeg,.png,.bmp,.pdf'
    }
  },
  data () {
    return {
      uploadAction: getFileUploadUrl(),
      formD: {
        oid: '',
        dataNo: '',
        bizType: '', // 数据类型
        edocName: '', // 附件名称
        edocCode: '', // 附件类型
        edocNote: '', // 附件说明
        edocSize: '', // 附件大小
        attList: []
      },
      localDataSource
    }
  },
  computed: {
    placeholder () {
      const type = this.accept.replace(/\./g, '').replace(/,/g, '、')
      return `只能上传${type}文件，且不超过20M`
    }
  },
  methods: {
    upLoadCallback () {
      this.$emit('success')
    }
  }
}
</script>
