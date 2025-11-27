<template>
  <el-dialog
    title="ATA单证册管理预警设置"
    width="720px"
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
            <el-form-item label="出境单证册有效期到期提前预警（天数）" prop="atalimitDateWarn">
              <el-input v-model.trim="formD.atalimitDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="进境单证册有效期到期提前预警（天数）" prop="comelimitDateWarn">
              <el-input v-model.trim="formD.comelimitDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="出境单证册货物6个月内需复运进境提前预警（天数）" prop="gdsuseDateWarn">
              <el-input v-model.trim="formD.gdsuseDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="进境单证册货物6个月内需复运出境提前预警（天数）" prop="comeuseDateWarn">
              <el-input v-model.trim="formD.comeuseDateWarn" v-x-enterindex="1"></el-input>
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
import { getZcAtaWarnParaSet, addZcAtaWarnParaSet, updateZcAtaWarnParaSet } from '@/api/crrc/zcAtaWarnParaSet'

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
        atalimitDateWarn: '',
        comelimitDateWarn: '',
        gdsuseDateWarn: '',
        comeuseDateWarn: ''
      }
    }
  },
  methods: {
    fetchData () {
      getZcAtaWarnParaSet({}).then(res => {
        objectFill(this.formD, res.data[0])
      })
    },
    async save () {
      try {
        const saveFn = this.formD.oid ? updateZcAtaWarnParaSet : addZcAtaWarnParaSet
        await this.$refs.vcForm.validate()
        const res = await saveFn(this.formD)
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
