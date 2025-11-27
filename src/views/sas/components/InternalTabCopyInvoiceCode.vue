<template>
  <el-dialog
    title="选择项号"
    :visible.sync="dialogVisible"
  >
    <el-form label-width="60px">
      <el-form-item label="项号">
        <el-input v-model="itemNos" placeholder="格式：1,3,5或7-9或1,4,6,8-10"></el-input>
      </el-form-item>
      <el-alert type="warning" :closable="false">
        <div style="font-size: 14px"><b>注：</b>
        请录入需要复制发票号的项号，项号录入可为以下格式：1,3,5或7-9或1,4,6,8-10，若未录入项号，则默认将当前选择行的发票号复制到其它所有行。
        </div>
      </el-alert>
    </el-form>

    <template #footer>
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="handleSave">确 定</el-button>
    </template>
  </el-dialog>
</template>
<script>
import dialogMixin from '@/mixins/dialogMixin'
import { batchUpdateOverseasCode } from '@/api/sas/docPackage'

export default {
  name: 'InternalTabCopyInvoiceCode',
  mixins: [dialogMixin],
  props: {
    params: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      itemNos: ''
    }
  },
  methods: {
    handleSave () {
      batchUpdateOverseasCode({
        itemNos: this.itemNos,
        overseasCode: this.params.overseasCode,
        seqNo: this.params.seqNo
      }).then(res => {
        this.$message.success('发票号复制成功！')
        this.$emit('success', res)
      })
    }
  }
}
</script>
