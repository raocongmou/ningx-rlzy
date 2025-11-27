<template>
  <el-dialog
    v-bind="$attrs"
    v-on="$listeners"
    title="校对窗口"
    width="560px"
    :visible.sync="visible"
    @opened="handleOpened"
  >
    <el-form ref="form" :model="formData" :rules="rulesData">
      <el-form-item style="margin: 0">
        <el-radio-group v-model="isBack">
          <el-radio :label="false">通过</el-radio>
          <el-radio :label="true">退单</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="isBack" style="margin: 0" label="退单原因" prop="approveNote">
        <el-input v-model="formData.approveNote" type="textarea" :rows="5"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary" @click="isBack ? saveBack() : savePass()">确定</el-button>
    </template>
  </el-dialog>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import { preClassifyPass, preClassifyBack } from '@/api/crrc/preClassify'

export default {
  name: 'DialogCheckElement',
  data () {
    return {
      visible: false,
      isBack: false,
      formData: {},
      rulesData: {
        approveNote: [{ required: true, message: '退单原因不能为空', trigger: 'blur' }]
      }
    }
  },
  methods: {
    open (params = {}) {
      this.formData = objectFill({
        oid: '',
        approveNote: '' // 货代退单原因
      }, params)
      this.visible = true
    },

    async saveBack (beforeSave = _ => _) {
      const valid = this.$refs.form.validate()
      if (valid === false) {
        return
      }

      let isNext = true
      if (this.$listeners['beforeSave']) {
        isNext = await this.$listeners['beforeSave']()
      }
      if (isNext !== false) {
        await preClassifyBack(this.formData)
        this.visible = false
        this.$message.success('校对退单成功！')
        this.$emit('saved')
      }
    },

    async savePass () {
      let isNext = true
      if (this.$listeners['beforeSave']) {
        isNext = await this.$listeners['beforeSave']()
      }
      if (isNext !== false) {
        await preClassifyPass(this.formData.oid)
        this.visible = false
        this.$message.success('校对通过成功！')
        this.$emit('saved')
      }
    },

    handleOpened () {
    }
  }
}
</script>
