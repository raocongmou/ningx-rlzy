<template>
  <el-dialog
    title="减免税预警设置参数"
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
      :rules="rulesD"
      @validate="handleValidate"
    >
      <x-enterindex-group>
        <el-row>
          <el-col :span="24">
            <el-form-item label="减免税货物的《征免税证明》有效期到期提前预警（天数）" prop="gdsLimitDateWarn">
              <el-input v-model.trim="formD.gdsLimitDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="减免税货物的监管期限到期提前预警（天数）" prop="devLimitDateWarn">
              <el-input v-model.trim="formD.devLimitDateWarn" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="每年1季度向主管海关递交《减免税货物使用状况报告书》提前预警（天数）" prop="gdsUseReport">
              <el-input v-model.trim="formD.gdsUseReport" v-x-enterindex="1"></el-input>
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
import { getZcJmsWarnparaset, addZcJmsWarnparaset, updateZcJmsWarnparaset } from '@/api/crrc/zcJmsWarnparaset'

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
        gdsLimitDateWarn: '',
        devLimitDateWarn: '',
        gdsUseReport: ''
      }
    }
  },
  methods: {
    fetchData () {
      getZcJmsWarnparaset().then(res => {
        objectFill(this.formD, res.data)
      })
    },
    async save () {
      try {
        const saveFn = this.formD.oid ? updateZcJmsWarnparaset : addZcJmsWarnparaset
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
