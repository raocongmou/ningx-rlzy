<template>
  <el-dialog class="el-dialog--table"
             width="560px"
             title="其它确认事项"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <el-form
      ref="vcForm"
      class="x-form-min x-form-min--grid"
      style="margin-top: 10px"
      :model="formD"
      :rules="formR"
      :inline-message="true"
      size="mini"
      label-width="160px">
      <el-row>
        <el-col :span="24">
          <el-form-item label="1.特殊关系确认" prop="field_1">
            <XSelect
              ref="vcFieldFirst"
              v-model="formD.field_1"
              :list="dataLocalJson.yesNoFull"
              v-x-enterindex:promiseItmesForm="10"></XSelect>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="2.价格影响确认" prop="field_2">
            <XSelect
              v-model="formD.field_2"
              :list="dataLocalJson.yesNoFull"
              v-x-enterindex:promiseItmesForm="20"></XSelect>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="3.支付特许权使用费确认" prop="field_3">
            <XSelect
              v-model="formD.field_3"
              :list="dataLocalJson.yesNoFull"
              v-x-enterindex:promiseItmesForm="{index: 30, next: cb=>{handleSave()?cb():cb(10)}}"></XSelect>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <div slot="footer" class="text-center">
      <el-button type="primary"
                 size="mini"
                 icon="el-icon-check"
                 @click="handleSave">确定
      </el-button>
    </div>
  </el-dialog>
</template>
<script>
import XEnterindex from '@/directives/x-enterindex'
import localJson from '../localJson'

export default {
  name: 'DialogSelectorPromiseItmes',
  directives: {
    XEnterindex,
  },
  props: {
    value: String,
    visible: Boolean,
  },
  data () {
    return {
      formD: {
        'field_1': '',
        'field_2': '',
        'field_3': '',
      },
      formR: {},
      dataLocalJson: localJson,
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      const valList = Object.values(this.formD)
      const isEmpty = valList.join('') === ''
      if (valList.includes('') && !isEmpty) {
        this.$message.error('只能全为空，或都不为空！')
        return false
      } else {
        this.$emit('save', isEmpty ? '' : valList.join('|'), this.done)
        return true
      }
    },
    handleOpened () {
      const valList = (this.value || '').split('|')
      const fields = Object.keys(this.formD)
      valList.forEach((el, index) => {
        this.formD[fields[index]] = el
      })
      this.$refs.vcFieldFirst.focus()
    },
  },
  mounted () {
  },
}
</script>
