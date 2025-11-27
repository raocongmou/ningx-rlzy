<template>
  <div>
    <el-form ref="formData" :model="formData" label-width="110px" size="mini">
      <!--<el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="预警周期" prop="warningCycleCompare">
            <x-filter-select v-model="formData.warningCycleCompare" :list="localDataSource.warningCycleCompare"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="warningCycleDate">
            <x-filter-select v-model="formData.warningCycleDate" :list="localDataSource.warningCycleDate"/>
          </el-form-item>
        </el-col>
      </el-row>-->
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="系统弹窗" label-width="112px" prop="systemOpoUp">
            <el-checkbox :maxlength="20" v-model="formData.systemOpoUp" true-label="1" false-label="0"></el-checkbox>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="邮件提醒" prop="emailOpoUp">
            <el-checkbox size="mini" v-model="formData.emailOpoUp" true-label="1" false-label="0"></el-checkbox>
          </el-form-item>
        </el-col>
        <el-col :span="15">
          <el-form-item label="邮件地址" prop="email">
            <el-input :maxlength="2000" v-model="formData.email"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="12">
          <el-form-item label="提醒周期" label-width="112px">
            <el-radio size="mini" v-model="formData.reminderPeriod" label="day">每天</el-radio>
            <el-radio size="mini" v-model="formData.reminderPeriod" label="week">每周</el-radio>
            <el-radio size="mini" v-model="formData.reminderPeriod" label="month">每月</el-radio>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="提醒时间" label-width="112px" prop="reminderTime">
            <el-time-select
              v-model="formData.reminderTime"
              autocomplete
              :picker-options="{
                start: '00:01',
                step: '00:15',
                end: '23:59'
              }"
              placeholder="选择时间"
            >
            </el-time-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import localDataSource from './localDataSource'
import * as api from '@/api/entry/entryHeadCusTax'
import { objectFill } from '@/utils/commonFn'

export default {
  components: {},
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        seqNo: '',
      }),
    },
    readonly: {
      type: Boolean,
      default: true,
    },
  },
  data () {
    return {
      formData: {
        oid: '',
        warningCycleCompare: '',
        warningCycleDate: '',
        systemOpoUp: '0',
        reminderPeriod: '1',
        reminderTime: '',
        seqNo: '',
        emailOpoUp: '0',
        email: '',
      },
      importForm: {
        attList: [],
      },
      personArr: [],
      infoItem: {},
      dialogOcr: false,
      uploadParams: {
        seqNo: this.seqNo,
        oid: '',
        blsType: '',
        entFile: 'entFile',
      },
      optionDictionary: {},
      localDataSource: localDataSource,
    }
  },
  computed: {},
  watch: {
    formData () {
      this.$forceUpdate()
    },
  },
  methods: {
    fetchData () {
      api.sasSplWarningSetting().then(res => {
        if (res.data) {
          objectFill(this.formData, res.data)
        } else {
          this.handleAdd()
        }
      })
    },
    async handleSave () {
      console.log('oid:', this.formData.oid)
      await this.$refs.formData.validate()
      const saveFn = this.formData.oid ? api.updateSetting : api.insertSetting
      const res = await saveFn(this.formData)
      this.$message.success('保存成功')
      this.$emit('refreshTable', res.data)
      return res
    },
    handleAdd () {
      for (const key in this.formData) {
        this.formData[key] = ''
      }
      this.formData.seqNo = this.params.seqNo
    },
  },
  mounted () {
    this.fetchData()
  },
}
</script>
