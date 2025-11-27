<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="120px"
      :disabled="readonly"
      :model="formD"
      @validate="handleValidate"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="总毛重" label-width="72px" prop="totalGrossWt">
            <el-input v-model.trim="formD.totalGrossWt"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总箱数" label-width="72px">
            <el-input v-model.trim="formD.totalBoxNum"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总体积" label-width="72px">
            <el-input v-model.trim="formD.totalVolume"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </x-enterindex-group>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import { viewSasDocHead, updateSasDocHead } from '@/api/sas/docHead'

export default {
  name: 'DeclareTabViewInvoiceHeadForm',
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  props: {
    headId: String,
    params: {
      type: Object,
      default: () => ({
        seqNo: ''
      })
    }
  },
  data () {
    return {
      formD: {
        oid: '',
        decDocNo: '',
        totalGrossWt: '', // 总毛重
        totalBoxNum: '', // 总箱数
        totalVolume: '' // 总体积
      }
    }
  },
  methods: {
    fetchData () {
      viewSasDocHead(this.headId).then(res => {
        this.formD = objectFill(this.formD, res.data)
      })
    },
    async save () {
      const res = await updateSasDocHead(this.formD)
      console.log('表头保存成功！')
      return res
    },
    setFieldValue (field, value) {
      this.formD[field] = value
    }
  },
  mounted () {
    this.fetchData()
  }
}
</script>
