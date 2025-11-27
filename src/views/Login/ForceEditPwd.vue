<template>
  <el-dialog
    width="540px"
    title="修改密码"
    :show-close="false"
    :append-to-body="true"
    :close-on-press-escape="false"
    :close-on-click-modal="false"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
  >
    <el-link v-if="remainDays > 0" style="font-size: 16px; margin-bottom: 15px" :underline="false">
      您的密码即将在<span class="DayTip">{{ remainDays }}</span>天后过期，是否修改密码？
    </el-link>
    <el-link v-else style="font-size: 16px; line-height: 1.5; margin-bottom: 15px" type="danger" :underline="false">
      <span v-if="isWeakPassword">您的密码太容易被猜到！请修改密码。</span>
      <span v-else>您的密码已经过期！请修改密码。</span>
    </el-link>

    <edit-pwd-form
      v-if="showEditForm"
      ref="vcForm"
    />

    <template #footer>
      <div v-if="remainDays > 0 && !showEditForm">
        <el-button @click="dialogVisible = false" size="small">否</el-button>
        <el-button @click="showEditForm = true" size="small" type="primary">是</el-button>
      </div>

      <div v-else>
        <el-button v-if="remainDays > 0" @click="done">取消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import { createDate } from '@/utils'
import * as api from '@/api/cop/systemConfig'
import EditPwdForm from './components/EditPwdForm'
import { getWeakPasswordFlag, removeWeakPasswordFlag } from './utils/weakPasswordFlag'

export default {
  name: 'ForceEditPwd',
  components: {
    EditPwdForm,
  },
  data () {
    return {
      dialogVisible: false,
      showEditForm: false,
      remainDays: null,
      isWeakPassword: false,
    }
  },
  methods: {
    done () {
      this.handleBeforeClose(() => {
        this.dialogVisible = false
      })
    },
    checkWeakPassword () {
      if (getWeakPasswordFlag()) {
        this.dialogVisible = true
        this.remainDays = 0
        this.showEditForm = true
        this.isWeakPassword = true
        return true
      } else {
        return false
      }
    },
    getSsoPwConfigView () {
      api.getSsoUser(this.$store.getters.userId).then(res => {
        if (!res.data) return

        const startTime = createDate(res.data.updpwdTime || res.data.opTime).getTime()
        const todayTime = new Date().getTime()
        const sDays = (todayTime - startTime) / (24 * 60 * 60 * 1000)

        api.ssoPwConfigView().then(res => {
          if (res.data) {
            this.remainDays = Math.floor(res.data.validDay - sDays)
            if (this.remainDays <= 5) {
              this.dialogVisible = true
            }
            if (this.remainDays <= 0) {
              this.showEditForm = true
            }
          }
        })
      })
    },
    getWarningWeeting () {
      api.getWarningSetting().then(res => {
        if (res.data === '1') {
          this.$router.push({ path: '/entry/EntryHeadCusTaxWarning' })
        }
      })
    },
    handleBeforeClose (done) {
      this.$refs.vcForm.reset()
      done()
    },
    handleSave () {
      this.$refs.vcForm.save().then(res => {
        removeWeakPasswordFlag()
        this.done()
      }).catch(_ => _)
    },
  },
  mounted () {
    // if (!this.checkWeakPassword()) {
    //   this.getSsoPwConfigView()
    // }
    // this.getWarningWeeting()
  },
}
</script>
