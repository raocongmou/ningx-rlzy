<template>
  <el-dialog
    v-bind="$attrs"
    v-on="$listeners"
    title="请选择补充要素的技术员"
    width="560px"
    :visible.sync="visible"
    @opened="handleOpened"
  >
    <el-form ref="form" :model="formData" :rules="formRules" label-width="100px">
      <el-form-item label="部门" prop="_deptNo">
        <x-filter-select
          v-model="formData._deptNo"
          ref="vcFilterSelect"
          changeOnInit
          :list="optionList.deptList"
          @change="handleGetUserList"
        ></x-filter-select>
      </el-form-item>
      <el-form-item label="选择技术员" prop="technicalNo">
        <x-filter-select
          v-model="formData.technicalNo"
          ref="vcFilterSelect"
          changeOnInit
          :list="optionList.technicalList"
          @change="handleChange"
        ></x-filter-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary" @click="save">确定</el-button>
    </template>
  </el-dialog>
</template>

<script>
import validateRules from '@/utils/validateRules'
import { objectFill } from '@/utils/commonFn'
import { preClassifyAddElement, preClassifyAddBatchElement, getDeptList, getUserList } from '@/api/crrc/preClassify'
import XFilterSelect from '@/components/XFilterSelect/index'

export default {
  name: 'DialogAddElement',
  components: { XFilterSelect },
  data () {
    return {
      visible: false,
      formData: {},
      formRules: {
        _deptNo: validateRules('required'),
        technicalNo: validateRules('required'),
      },
      optionList: {
        deptList: [],
        technicalList: [],
      },
      type: ''
    }
  },
  methods: {
    open (params = {}, type) {
      this.type = type
      if (type === 'batch') {
        this.formData = objectFill({
          oidList: '',
          _deptNo: '',
          technicalNo: '',
          technicalName: '',
        }, params)
      } else {
        this.formData = objectFill({
          oid: '',
          _deptNo: '',
          technicalNo: '',
          technicalName: '',
        }, params)
      }
      console.log('type', this.type)
      console.log('params', params)
      console.log('formData', this.formData)
      this.visible = true
    },

    async save () {
      let isNext = true

      const valid = await this.$refs.form.validate()
      if (!valid) {
        return
      }

      if (this.$listeners['beforeSave']) {
        isNext = await this.$listeners['beforeSave']()
      }
      if (isNext !== false) {
        if (this.type === 'batch') await preClassifyAddBatchElement(this.formData)
        else await preClassifyAddElement(this.formData)
        this.visible = false
        this.$message.success('提交技术人员成功！')
        this.$emit('saved')
      }
    },

    handleGetUserList (dept) {
      if (dept) {
        getUserList(dept).then(res => {
          this.optionList.technicalList = res.data

          if (this.optionList.technicalList.findIndex(item => item.id === this.formData.technicalNo) < 0) {
            this.formData.technicalNo = ''
            this.formData.technicalName = ''
          }
        })
      }
    },

    handleOpened () {
      getDeptList().then(res => {
        this.optionList.deptList = res.data.map(item => ({ id: item, text: item }))
      })
    },
    handleChange (val, txt) {
      this.formData.technicalName = txt
    },
  },
}
</script>
