<template>
  <el-form
    ref="form"
    class="cus-form"
    :model="formData"
    :rules="formRules"
    :label-width="labelWidth"
    :status-icon="true"
    :size="size"
    :disabled="readonly"
    v-bind="$attrs"
    v-if="visible"
  >
    <template v-for="item in filterFields(fields)">
      <el-form-item
        v-if="item[fieldAttr.type] !== 'hidden'"
        :label="item[fieldAttr.label]"
        :prop="item[fieldAttr.name]+''"
        :key="item[fieldAttr.name]"
        :style="{flexBasis: ((item.colSpan || colSpan)/24)*100 + '%'}"
      >
        <span slot="label">{{ item[fieldAttr.label] }}</span>
        <!--文本输入-->
        <template v-if="isElInput(item[fieldAttr.type])">
          <el-input
            v-model="formData[item[fieldAttr.name]]"
            :value="formData[item[fieldAttr.name]]"
            :type="item[fieldAttr.type]"
            :rows="calrows(item[fieldAttr.label])"
            :clearable="true"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
            :placeholder="item[fieldAttr.placeholder]||''"
          ></el-input>
        </template>
        <!--文本 solt-->
        <template v-if="item[fieldAttr.type] === 'soltText'">
          <el-input
            v-model.trim="formData[item[fieldAttr.name]]"
            class="soltText"
            type="item[fieldAttr.type]"
            :placeholder="item[fieldAttr.placeholder]||''"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          >
            <template slot="append"><a class="soltText-a" @click="item.handclick(formData)">...</a></template>
          </el-input>
        </template>
        <!--开关输入-->
        <template v-if="item[fieldAttr.type] === 'switch'">
          <el-switch
            v-model="formData[item[fieldAttr.name]]"
            :class="item.class"
            :active-text="item[fieldAttr.placeholder]||'开关'"
            :active-value="'1'"
            :inactive-value="'0'"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          ></el-switch>
        </template>
        <!--下拉列表-->
        <template v-if="item[fieldAttr.type] === 'select'">
          <el-select
            v-model="formData[item[fieldAttr.name]]"
            :placeholder="item[fieldAttr.placeholder]||''"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
            @change="v=>{item.handChange && item.handChange(v)}"
          >
            <el-option
              v-for="(opt, optIndex) in item[fieldAttr.valueList.name]"
              :key="optIndex"
              :label="opt[fieldAttr.valueList.label]"
              :value="opt[fieldAttr.valueList.value]"
            ></el-option>
          </el-select>
        </template>
        <!--自动完成-->
        <template v-if="item[fieldAttr.type] === 'autocomplete'">
          <el-autocomplete
            v-bind="item"
            v-on="item.listeners"
            class="x-autocomplete"
            highlight-first-item
            :value="formData[item[fieldAttr.name]]"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
            :fetch-suggestions="item[fieldAttr.valueList.name]"
            @input="v => formData[item[fieldAttr.name]] = v"
          ></el-autocomplete>
        </template>
        <!--下拉列表-->
        <template v-if="item[fieldAttr.type] === 'remoteSelect'">
          <x-autocomplete
            v-model="formData[item[fieldAttr.name]]"
            :list="backData[item[fieldAttr.dictionary] || item[fieldAttr.dataSource]]"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          ></x-autocomplete>
        </template>
        <template v-if="item[fieldAttr.type] === 'filterSelect'">
          <x-filter-select
            v-model="formData[item[fieldAttr.name]]"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
            :list="backData[item[fieldAttr.dictionary] || item[fieldAttr.dataSource]] || item[fieldAttr.valueList.name]"
          ></x-filter-select>
        </template>
        <!-- 单独时间选择 -->
        <template v-if="item[fieldAttr.type] === 'date'">
          <el-date-picker
            v-model="formData[item[fieldAttr.name]]"
            value-format="yyyy-MM-dd"
            type="date"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          ></el-date-picker>
        </template>
        <!-- 单独时间选择 -->
        <template v-if="item[fieldAttr.type] === 'year'">
          <el-date-picker
            v-model="formData[item[fieldAttr.name]]"
            value-format="yyyy"
            type="year"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          ></el-date-picker>
        </template>
        <!--时间选择&起始时间-->
        <template v-if="item[fieldAttr.type] === 'daterange'">
          <el-date-picker
            v-model="formData[item[fieldAttr.name]]"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          ></el-date-picker>
        </template>
        <!--是否勾选-->
        <template v-if="item[fieldAttr.type] === 'checkbox'">
          <el-checkbox
            v-model="formData[item[fieldAttr.name]]"
            :class="item.class"
            :true-label="'1'"
            :false-label="'0'"
            :disabled="fieldDisabled(item[fieldAttr.disabled], formData[item[fieldAttr.name]], formData, item)"
          > {{ item[fieldAttr.labelName] }}
          </el-checkbox>
        </template>
        <slot name="formItemAppend" :form="formData" :field="item"></slot>
      </el-form-item>
      <el-form-item
        v-else-if="$scopedSlots[item[fieldAttr.name]] || $slots[item[fieldAttr.name]]"
        :label="item[fieldAttr.label]"
        :prop="item[fieldAttr.name]+''"
        :key="item[fieldAttr.name]"
        :style="{flexBasis: ((item.colSpan || colSpan)/24)*100 + '%'}"
      >
        <slot
          :name="item[fieldAttr.name]+''"
          :form-data="formData"
          :valueList="backData[item[fieldAttr.dictionary] || item[fieldAttr.dataSource]]"
          :field="item"
        ></slot>
      </el-form-item>
    </template>
    <div class="cus-form-btn">
      <slot></slot>
    </div>
  </el-form>
</template>

<script>
import * as commonApi from '@/api/redis.js'
import XAutocomplete from '../XAutocomplete/index'
import XFilterSelect from '@/components/XFilterSelect'
import { objectFill } from '@/utils/commonFn'

export default {
  name: 'XDynamicForm',
  components: { XAutocomplete, XFilterSelect },
  props: {
    value: { type: Object, default: () => ({}) },
    size: { type: String, default: 'small' },
    readonly: Boolean,
    labelWidth: {
      type: String,
      default: '120px'
    },
    // 表单布局(24/8等于三列)
    colSpan: {
      type: Number,
      default: 8
    },
    fields: {
      type: Array,
      default: function () {
        return []
      }
    },
    fieldAttr: {
      type: Object,
      default: function () {
        return {
          name: 'name',
          label: 'label',
          type: 'type',
          value: 'value',
          disabled: 'disabled',
          dictionary: 'dictionary',
          dataSource: 'dataSource',
          rules: 'rules',
          labelName: 'labelName',
          valueList: {
            name: 'valueList',
            label: 'text',
            value: 'id'
          },
          placeholder: 'placeholder'
        }
      }
    },
    visible: {
      type: Boolean,
      default: true
    }
  },

  data () {
    return {
      formRules: {},
      formData: {},
      backData: {}
    }
  },

  watch: {
    fields: function (newVal) {
      this._initForm()
      this.fetchBackData()
    },
    formData: {
      handler: function (v) {
        this.$emit('update:input', v)
      },
      immediate: true,
      deep: true
    },
    value: {
      handler: function (v) {
        this.setData(v)
      },
      immediate: true,
      deep: true
    }
  },

  computed: {
    filterFields () {
      return (fields) => {
        return (fields || []).filter(field => {
          if (typeof field.hidden === 'function') {
            return field.hidden() !== true
          } else {
            return field.hidden !== true
          }
        })
      }
    },
    isElInput () {
      return (type) => {
        return ['text', 'textarea', 'password'].indexOf(type) !== -1
      }
    },

    fieldDisabled () {
      return (disabled, value, formData, field) => typeof disabled === 'function' ? disabled(value, formData, field) : disabled
    }
  },
  methods: {
    calrows (label) {
      // console.log('calRows.label=', label)
      if (label.length < 11) {
        return 1
      } else if (label.length > 19) {
        return 4
      }
    },
    mclick (obj) {
      obj.handclick()
    },
    _initForm () {
      const fd = {}
      const fr = {}
      this.fields.forEach((el, index) => {
        const name = el[this.fieldAttr.name]
        const rules = el[this.fieldAttr.rules]
        fd[name] = el[this.fieldAttr.value] // 动态生成表单数据
        rules && (fr[name] = rules) // 动态生成表单验证
      })
      this.formData = fd
      this.formRules = fr
      this.$nextTick(() => {
        this.setData(this.value)
      })
    },
    resetForm () {
      this.$refs['form'].resetFields()
    },
    setData (data = {}) {
      objectFill(this.formData, data)
    },
    setValue (field, value) {
      if (this.formData[field] !== undefined) {
        this.formData[field] = value
      }
    },
    getFieldsValue () {
      return this.formData
    },
    submit () {
      return new Promise((resolve, reject) => {
        this.$refs.form.validate((valid) => {
          if (valid) {
            let data = Object.assign({}, this.formData)
            this.fields.map(e => {
              if (e.type === 'daterange' && data[e.name] && e.groupName) { // 分割提交的起始时间参数
                data[e.groupName[0]] = data[e.name][0]
                data[e.groupName[1]] = data[e.name][1]
                delete data[e.name]
              }
            })
            this.$refs.form.clearValidate()
            resolve(data)
          } else {
            console.log('error submit!!')
            reject(new Error('error submit!!'))
          }
        })
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          if (this.$refs.form !== undefined) {
            this.$refs.form.clearValidate()
          }
        }, 3000)
      })
    },
    querySearchAsync (queryString, cb, name) {
      if (typeof name === 'function') {
        name(queryString, cb)
      } else {
        const backData = this.backData[name]
        const results = queryString ? backData.filter(this.createStateFilter(queryString)) : backData
        cb(results)
      }
    },
    createStateFilter (queryString) {
      return (state) => {
        return (state.text.toLowerCase().indexOf(queryString.toLowerCase()) !== -1) || (state.id.toLowerCase().indexOf(queryString.toLowerCase()) !== -1)
      }
    },
    handleSelect (item, name) {
      this.formData[name] = item.text
    },
    fetchBackData () {
      const arr1 = []
      const arr2 = []
      const backData = {}
      this.fields.forEach(e => {
        if (e.dictionary) {
          arr1.push(e.dictionary)
          backData[e.dictionary] = []
        } else if (e.dataSource) {
          arr2.push(e.dataSource)
          backData[e.dataSource] = []
        }
      })
      if (arr1.length > 0) {
        commonApi.getDictionary(arr1.join(',')).then(res => {
          if (res.data) {
            Object.keys(res.data).forEach(key => {
              backData[key] = Object.freeze(res.data[key])
            })
          }
        })
      }
      if (arr2.length > 0) {
        commonApi.getDataSource(arr2.join(',')).then(res => {
          if (res.data) {
            Object.keys(res.data).forEach(key => {
              backData[key] = Object.freeze(res.data[key])
            })
          }
        })
      }
      this.backData = backData
    },
    dispose (data) {
      let arr = []
      for (let i = 0; i < data.length; i++) {
        let obj = {}
        obj.id = data[i].id
        obj.value = data[i].text
        obj.label = obj.id + '-' + obj.value
        arr.push(obj)
      }
      return arr
    },
    catchIdByText (item) {
      let arr = this.backData[item.dictionary] || this.backData[item.dataSource] || []
      for (let i = 0; i < arr.length; i++) {
        if (this.formData[item.name] === arr[i].text) {
          return arr[i].id
        }
      }
    },
    hasChanged () {
      return JSON.stringify(this.formData) !== JSON.stringify(objectFill(JSON.parse(JSON.stringify(this.formData)), this.value))
    }
  },

  created () {
    this._initForm()
    this.fetchBackData()
  }
}
</script>
<style lang="scss" scoped>
@import "~@/styles/variables.scss";

::v-deep.cus-form {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  align-items: stretch;
}

::v-deep {
  .el-form-item {
    flex-grow: 0;
    flex-shrink: 0;
    padding: 0 5px;
    margin: 0 0 15px 0;
  }

  .el-date-editor, .el-input {
    width: 100%;
  }

  .el-date-editor .el-range-separator {
    width: 12%;
  }

  .cus-form-btn {
    flex: 0 0 100%;
    text-align: right;
  }

  .soltText .el-input-group__append {
    background: $--color-primary;
    color: white;
    cursor: pointer;
  }

  .soltText-a {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;

    text-align: center;
    line-height: 20px;
    font-size: 16px;

  }

  .el-form-item__label {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }

  .el-form--label-left .el-form-item__label {
    justify-content: flex-start;
  }

  .el-form-item__label span {
    line-height: 27px;
  }

  .el-form-item--mini .el-form-item__label {
    min-height: 28px;
  }

  .el-form-item--mini .el-form-item__label {
    min-height: 28px;
  }

}
</style>
