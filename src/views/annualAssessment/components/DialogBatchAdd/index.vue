<template>
  <el-dialog
    title="批量上传"
    append-to-body
    width="960px"
    center
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
  >
    <el-row type="flex" style="padding-bottom: 20px;">
      <el-col :span="6">
        <el-button
          size="small"
          icon="el-icon-back"
          @click="handleClose"
        >返回
        </el-button>
        <el-button
          type="primary"
          size="small"
          icon="el-icon-save"
          :disabled="total.uploading > 0"
          @click="handleSave"
        >保存
        </el-button>
      </el-col>
      <el-col :span="12" v-if="total.total">
        <div>{{ `已完成文件数量【${total.success} / ${total.total}】` }}</div>
        <el-progress
          type="line"
          :status="total.percentage === 100 ?'success'  : undefined"
          :format="format"
          :percentage="total.percentage"
        />
      </el-col>
    </el-row>
    <add-form
      ref="addForm"
      v-if="dialogVisible"
      :fileName="params.fileName"
      @progress="handleProgress"
      @success="handleClose"
      :optype-sun="optypeSon"
      :infoForm="params"
    />
    <!-- @handle-update-info-form="handleUpdateInfoForm" -->
    <!-- <add-form
      ref="addForm"
      v-if="dialogVisible"
      :seqNo="params.seqNo"
      @progress="handleProgress"
      @success="handleClose"
    /> -->
  </el-dialog>
</template>

<script>
import dialogMixin from '@/mixins/dialogMixin'
import AddForm from './AddForm'

export default {
  name: 'DialogBatchAdd',
  components: {
    AddForm,
  },
  mixins: [dialogMixin],
  props: {
    params: {
      type: Object,
      default: () => ({}),
    },
    optypeSon: {
      type: String,
      default: 'add'
    }
  },
  data () {
    return {
      loading: false,
      total: {},
      src: '',
    }
  },
  methods: {
    // handleUpdateInfoForm(res) {
    //   this.$emit("handleUpdateInfoFormParent", res);
    // },
    resetTotal () {
      this.total = {
        percentage: 0,
        total: 0,
        ready: 0,
        uploading: 0,
        success: 0,
        fail: 0,
      }
    },
    format (percentage) {
      return percentage === 100 ? '完成' : `${percentage} %`
    },
    handleSave () {
      this.$refs.addForm.save()
    },

    handleClose () {
      this.handleBeforeClose(() => {
        this.dialogVisible = false
      })
    },

    handleProgress (total) {
      this.total = total
    },

    handleBeforeClose (done) {
      const resetForm = () => {
        if (this.total.success) {
          this.$emit('success')
        }
        this.resetTotal()
      }
      if (this.total.ready || this.total.uploading) {
        this.$confirm('有未上传的文件，要放弃吗？', '提示', { type: 'warning' }).then(() => {
          resetForm()
          done()
        }).catch(_ => _)
      } else {
        resetForm()
        done()
      }
    },
  },
}
</script>
