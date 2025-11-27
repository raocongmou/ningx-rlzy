<template>
  <el-dialog
    title="原产地证管理预警设置"
    width="560px"
    destroy-on-close
    :visible.sync="dialogVisible"
    @opened="handleOpened"
  >
    <el-form
      ref="vcForm"
      size="mini"
      label-width="80%"
      :disabled="readonly"
      :model="formD"
      @validate="handleValidate"
    >
      <x-enterindex-group>
        <el-row>
          <el-col :span="24">
            <el-form-item label="原产地证有效期到期提前预警（天数）" prop="oriLimitDateWarn">
              <el-input v-model.trim="formD.oriLimitDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </x-enterindex-group>
    </el-form>
    <template #footer>
      <el-button type="default" @click="dialogVisible=false">取消设置</el-button>
      <el-button type="primary" @click="handleSave" :loading="loadingSave">保存设置</el-button>
    </template>
  </el-dialog>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import dialogMixin from '@/mixins/dialogMixin'
import formMixin from '@/mixins/formMixin'
import XEnterindex from '@/directives/x-enterindex'
import { selectZcOriWarnParaSet, updateZcOriWarnParaSet } from '@/api/crrc/zcOriWarnParaSet'

export default {
  mixins: [dialogMixin, formMixin],
  directives: {
    XEnterindex
  },
  data () {
    return {
      loadingSave: false,
      formD: {
        oid: '',
        oriLimitDateWarn: '',
      }
    }
  },
  methods: {
    fetchData () {
      selectZcOriWarnParaSet().then(res => {
        objectFill(this.formD, res.data)
      })
    },
    async save () {
      try {
        await this.$refs.vcForm.validate()
        const res = await updateZcOriWarnParaSet(this.formD)
        objectFill(this.formD, res.data)
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },
    handleSave () {
      this.loadingSave = true
      this.save().then(res => {
        this.$message.success('保存成功！')
        this.$emit('success')
        this.dialogVisible = false
      }).finally(() => {
        this.loadingSave = false
      })
    },
    handleOpened () {
      this.fetchData()
    }
  }
}
</script>
