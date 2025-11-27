<template>
  <div>
    <dialog-review
      :visible.sync="visibleDialogReview"
      :title="{'1':'复核信息','2':'退复核原因'}[dialogReviewTitle]"
      :type="dialogReviewTitle"
      :reviewrType="currentRow.reviewrType"
      :parentoid="currentRow.parentoid"
      :reviewrLevel="currentRow.reviewrLevel === 0 ? 2 : currentRow.reviewrLevel + 1"
      @save="handleReviewSave"
    />
    <el-dialog :visible.sync="nodeDialogReview" title="退审到节点">
      <el-table
        :data="nodeList"
        highlight-current-row
        height="250px"
        stripe
        border
        @current-change="handleCurrentChange"
        size="mini"
      >
        <el-table-column property="queueName" label="节点名称"></el-table-column>
        <el-table-column property="reviewrName" label="复核人员"></el-table-column>
      </el-table>
      <div class="contr-btn" style="text-align: center">
        <el-button @click="retreatNode" type="primary" size="small">确定</el-button>
        <el-button @click="nodeDone()" size="small">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import {
  selectReviewrLevelNode, selectMaxReviewrLevel, documentReview,
  retreatDocumentReview, getSasReviewFlowByBillOid,
} from '@/api/sas/reviewFlow'
import DialogReview from '../ReviewFlow/DialogReview'

export default {
  components: {
    DialogReview,
  },
  props: {
    billOid: {
      type: String,
      default: '',
    },
  },
  data () {
    return {
      visibleDialogReview: false,
      nodeDialogReview: false,
      nodeCurrentRow: [],
      nodeList: [],
      currentRow: {},
      dialogReviewTitle: '1', // '1':'复核信息','2':'退复核原因'
    }
  },
  computed: {
    ...mapGetters({
      'userName': 'name',
      'userRealName': 'realName',
    }),
  },
  methods: {
    /**
     * 打开窗口
     * @param {String} type '1':'复核信息','2':'退复核原因'
     */
    openDialogReview (type = '1') {
      this.dialogReviewTitle = type
      getSasReviewFlowByBillOid(this.billOid).then(res => {
        if (res.data) {
          this.currentRow = res.data
          const { reviewrId, parentoid, oid } = this.currentRow
          let params = {
            parentOid: parentoid,
            oid: oid,
          }
          if (type === '2') {
            if (reviewrId === this.userName) {
              selectReviewrLevelNode(params).then(res => {
                if (res.data && res.data.length > 0) {
                  this.nodeDialogReview = true
                  this.nodeList = res.data
                } else {
                  this.nodeCurrentRow = []
                  this.dialogReviewTitle = type
                  this.visibleDialogReview = true
                }
              })
            } else {
              selectMaxReviewrLevel(parentoid).then(res => {
                const { reviewrLevel, reviewrId } = (res.data || {})
                if (reviewrId === this.userName && reviewrLevel === 9 && this.currentRow.oid === oid) {
                  selectReviewrLevelNode(params).then(res => {
                    if (res.data.length > 0) {
                      this.nodeDialogReview = true
                      this.nodeList = res.data
                    } else {
                      this.dialogReviewTitle = type
                      this.visibleDialogReview = true
                    }
                  })
                } else {
                  this.$message.warning(this.currentRow.oid !== oid ? '请不要切换当前行的选择！' : '没有复核权限!')
                }
              }).finally(() => {
              })
            }
          } else {
            this.visibleDialogReview = true
          }
        } else {
          this.$message.error('没有复核流程')
        }
      })
    },
    retreatNode () {
      if (this.nodeCurrentRow === null || this.nodeCurrentRow === '') {
        this.$message.warning('请选择退审到的节点!')
      } else {
        this.dialogReviewTitle = '2'
        this.nodeDialogReview = false
        this.visibleDialogReview = true
      }
    },
    nodeDone () {
      this.nodeDialogReview = false
    },
    handleReviewSave (data, done) {
      const saveFn = { '1': documentReview, '2': retreatDocumentReview }[this.dialogReviewTitle]
      saveFn({
        oid: this.currentRow.oid,
        nodeOid: this.nodeCurrentRow ? this.nodeCurrentRow.oid : '',
        ...data,
      }).then(res => {
        this.$message.success({ '1': '复核成功!', '2': '退单成功！' }[this.dialogReviewTitle])
        this.$emit('getData')
        done()
      }).catch(_ => {
        done(true)
      })
    },
    handleCurrentChange (val) {
      this.nodeCurrentRow = val
      this.reviewrLevel = val.reviewrLevel
    },
  },
}
</script>
