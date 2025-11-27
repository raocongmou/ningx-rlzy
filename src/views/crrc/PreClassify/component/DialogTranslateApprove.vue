<template>
  <el-dialog
    v-bind="$attrs"
    v-on="$listeners"
    title="提交货代选择窗口"
    width="560px"
    :visible.sync="visible"
    @opened="handleOpened"
  >
    <el-form refs="vcform" :model="formData">
      <el-form-item label="企业名称" prop="approveEtpsNo" required>
        <x-filter-select
          v-model="formData.approveEtpsNo"
          ref="vcFilterSelect"
          value-key="id"
          label-key="text"
          changeOnInit
          :list="optionList"
          @change="(id,text)=>{formData.approveEtpsName=text}"
        ></x-filter-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary" @click="save" :loading="loadingSave">确定</el-button>
    </template>
  </el-dialog>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import { preClassifyTranslate } from '@/api/crrc/preClassify'
import XFilterSelect from '@/components/XFilterSelect/index'
import { getCopEntInfoList } from '@/api/sas/docHead'

export default {
  name: 'DialogTranslateApprove',
  components: { XFilterSelect },
  data () {
    return {
      visible: false,
      loadingSave: false,
      formData: {},
      optionList: []
    }
  },
  methods: {
    open (params = {}) {
      this.formData = objectFill({
        oid: '',
        approveEtpsName: '', // 货代企业名称
        approveEtpsNo: '' // 货代企业代码
      }, params)
      this.visible = true
    },

    async save () {
      try {
        this.loadingSave = true
        let isNext = true
        if (this.$listeners['beforeSave']) {
          isNext = await this.$listeners['beforeSave']()
        }
        if (isNext !== false) {
          await preClassifyTranslate(this.formData)
          console.log('1.提交货代成功')
          this.visible = false
          this.$message.success('提交货代成功！')
          this.$emit('saved')
        }
        this.loadingSave = false
      } catch (e) {
        this.loadingSave = false
      }
    },

    handleOpened () {
      getCopEntInfoList().then(res => {
        this.optionList = res.data
      })
    }
  }
}
</script>
