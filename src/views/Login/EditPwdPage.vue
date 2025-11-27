<template>
  <el-dialog
    width="440px"
    title="修改密码"
    :append-to-body="true"
    :close-on-click-modal="false"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
  >
    <edit-pwd-form
      v-if="dialogVisible"
      ref="vcForm"
    />
    <div slot="footer">
      <el-button @click="done">取 消</el-button>
      <el-button type="primary" @click="handleSave">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import EditPwdForm from './components/EditPwdForm'

export default {
  name: 'EditPwdPage',
  components: {
    EditPwdForm
  },
  props: {
    visible: Boolean
  },
  data () {
    return {}
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      }
    }
  },
  methods: {
    handleBeforeClose (done) {
      this.$refs.vcForm.reset()
      done()
    },
    done () {
      this.handleBeforeClose(() => {
        this.dialogVisible = false
      })
    },
    handleSave () {
      this.$refs.vcForm.save().then(res => {
        this.done()
      })
    }
  },
  mounted () {
  }
}
</script>
