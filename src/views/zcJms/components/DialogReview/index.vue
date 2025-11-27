<template>
  <!-- 提转复核 -->
  <DialogReviewSettingNodeList
    :visible.sync="dialogVisible"
    :reviewrType="reviewrType"
    @save="handleSave"
  />
</template>

<script>
import DialogReviewSettingNodeList from '@/views/entry/EntryList/DialogReviewSettingNodeList'
import { referralReview } from '@/api/sas/reviewFlow'
import dialogMixin from '@/mixins/dialogMixin'

export default {
  name: 'DialogReviewZcJms',
  components: {
    DialogReviewSettingNodeList
  },
  mixins: [dialogMixin],
  props: {
    // 复核数据类型
    reviewrType: {
      type: String,
      default: '13'
    },
    // 复核数据
    params: {
      type: Object,
      default: () => ({})
    },
    // 字段字典
    dict: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    fieldDict () {
      return Object.assign({
        billNo: 'dataNo', // 业务单编号
        billOid: 'oid', // 业务单OID
        decDate: 'createTime', // 录入日期
        decName: 'createBy', // 申请人名称
        decUserid: 'createBy' // 申请人ID
      }, this.dict)
    }
  },
  methods: {
    handleSave (row, done) {
      const currentRow = this.params
      const dict = this.fieldDict
      referralReview({
        billNo: currentRow[dict.billNo], // 业务单编号
        billOid: currentRow[dict.billOid], // 业务单OID
        decDate: currentRow[dict.decDate], // 录入日期
        decName: currentRow[dict.decName], // 申请人名称
        decUserid: currentRow[dict.decUserid], // 申请人ID
        parentoid: row.parentoid, // 流程oid
        reviewrType: this.reviewrType, // 复核类型
        nodeOid: row.nodeOid,
        reviewrId: row.reviewrId,
        reviewrLevel: row.reviewrLevel
      }).then(() => {
        done()
        this.$message.success('提转复核成功!')
        this.$emit('success')
      }).catch(() => {
        done(true)
      })
    }
  }
}
</script>
