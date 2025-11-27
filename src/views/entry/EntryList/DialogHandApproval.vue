<template>
  <el-dialog
    title="手工审批"
    width="800px"
    :visible.sync="dialogVisible"
    :append-to-body="true"
  >
    <el-form ref="vcForm" :model="formD" :rules="formR" label-width="80px">
      <el-form-item label="统一编号" prop="realSeqNo">
        <el-input v-model="formD.realSeqNo"></el-input>
      </el-form-item>
      <el-form-item label="海关编号" prop="entryId">
        <el-input v-model="formD.entryId"></el-input>
      </el-form-item>
      <el-form-item label="申报时间" prop="dclTime">
        <el-date-picker v-model="formD.dclTime" type="date" value-format="yyyy-MM-dd"></el-date-picker>
      </el-form-item>
    </el-form>
    <div slot="footer" class="text-right">
      <el-button @click="dialogVisible=false">取消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handSave">完成审批</el-button>
    </div>
  </el-dialog>
</template>

<script>
import {
  entryExamine,
} from '@/api/entry'
import { objectFill } from '@/utils/commonFn'
import validator from '@/utils/validateFn'

export default {
  name: 'DialogHandApproval',
  props: {
    visible: Boolean,
  },
  data () {
    return {
      btnLoading: false,
      formD: {
        seqNo: '',
        realSeqNo: '',
        entryId: '',
        dclTime: '',
      },
      formR: {
        realSeqNo: [
          { required: true, message: '请输入统一编号' }, // 32
          { validator: validator('realSeqNo') },
        ],
        entryId: [
          { required: true, message: '请输入海关编号' }, // 18
          { validator: validator('entryId') },
        ],
        dclTime: [
          { required: true, message: '请选择申报时间' },
        ],
      },
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  methods: {
    open (data = {}) {
      this.dialogVisible = true
      this.formD = objectFill(this.formD, data)
      this.$nextTick(() => {
        this.$refs.vcForm.clearValidate()
      })
    },
    handSave () {
      this.$refs.vcForm.validate(valid => {
        if (valid) {
          this.btnLoading = true
          entryExamine(this.formD).then(res => {
            this.$message.success('手工审批完成！')
            this.dialogVisible = false
            this.btnLoading = false
            this.$emit('done', res)
          }).catch(e => {
            this.btnLoading = false
          })
        } else {
          setTimeout(() => {
            this.$refs.vcForm.clearValidate()
          }, 3000)
        }
      })
    },
  },
}
</script>
