<template>
  <div class="box">
    <div class="box-title">
      <el-button
        v-if="addable"
        style="float: right; margin-top: -5px;"
        type="primary"
        size="mini"
        icon="el-icon-plus"
        circle
        @click="$refs.dialogAddElementField.open()"
      />
      <span>要素项补充</span>
    </div>

    <div class="box-body" style="padding-left: 20px;">
      <div class="tipbox" v-if="visibleGModel">
        <span>技术补充要素项信息如下：</span>
      </div>

      <x-dynamic-form
        ref="vcDynamicForm"
        size="mini"
        :class="{ 'dynamic-form': addable, 'x-form--mini':visibleGModel, 'x-form--grid':visibleGModel }"
        :labelWidth="colSpan === 24 ? '160px': '120px'"
        :readonly="readonly"
        :colSpan="colSpan"
        :fields="formFields"
        @update:input="updateForm">
        <template #formItemAppend="{form, field}" v-if="addable">
          <div style="position:absolute; right: -4px; top: 0;">
            <el-button
              type="danger"
              size="mini"
              icon="el-icon-delete"
              circle
              @click="handleRemoveField(field)"
            />
          </div>
        </template>
      </x-dynamic-form>
    </div>

    <DialogAddElementField ref="dialogAddElementField" @save="handleAddField"></DialogAddElementField>
  </div>
</template>
<script>
import * as api from '@/api/crrc/preClassify'
import DialogAddElementField from './DialogAddElementField'

export default {
  components: {
    DialogAddElementField
  },
  props: {
    auth: String,
    visibleGModel: Boolean,
    chkStatus: {
      type: String,
      default: '1' // 1 ~ 5
    },
    readonly: {
      type: Boolean,
      default: true
    },
    colSpan: {
      type: Number,
      default: 6
    },
    relationList: {
      type: Array,
      default: () => []
      /*
      relationList: [{
        oid: '',
        gdecd: '', // 商品编码
        bizopEtpsno: '', // 经营企业编号
        gdsSeqno: '', // 预归类编号
        gdsMtno: '', // 企业原始料号
        element: '', // 要素项名称
        elementValue: '' // 要素项内容
      }]
      */
    }
  },
  data () {
    return {
      formData: {},
      formFields: []
    }
  },
  computed: {
    // 是否可编辑
    editable () {
      return !this.readonly && this.chkStatus === '2' && this.auth === 'elementsAdded'
    },
    // 是否可增加
    addable () {
      return !this.readonly && this.chkStatus === '1' && this.auth === 'list'
    }
  },
  watch: {
    relationList: {
      handler (v) {
        this.echoData(v || [])
      },
      immediate: true
    }
  },
  methods: {
    _fieldToElement (field) {
      return {
        gdecd: field.gdecd,
        element: field.label,
        elementValue: field.value || '',
        oid: field.oid || ''
      }
    },
    _elementToField (element = {}) {
      const field = {
        name: 'e' + (new Date()).getTime() + (Math.random() + '').slice(2),
        label: element.element,
        type: 'textarea',
        value: element.elementValue || '',
        disabled: () => !this.editable,
        oid: element.oid || '',
        gdecd: element.gdecd
      }
      if (element.element === '品牌类型') {
        field.type = 'filterSelect'
        field.dictionary = 'ELEMENT'
      } else if (element.element === '出口享惠情况') {
        field.type = 'filterSelect'
        field.dictionary = 'ELEMENT_ENJOY'
      }
      return field
    },

    hasField (element) {
      return this.formFields.findIndex(field => field.label === element) >= 0
    },

    addField (element) {
      if (this.hasField(element)) {
        this.$message.warning(`【${element}】要素项已经存在！`)
      } else {
        this.formFields.push(this._elementToField({ element: element }))
      }
    },

    removeField (field) {
      const index = this.formFields.findIndex(item => item.name === field.name)
      this.formFields.splice(index, 1)
    },

    setValues (valueList = []) {
      const fields = this.formFields.map((field, index) => ({
        label: field.label,
        value: valueList[index]
      }))
      this.setFormData(fields)
    },

    getValues () {
      return this.getFormData().map(item => item.value)
    },

    /**
     * @param {array} fields - [{label: '', value:''}]
     */
    setFormData (fields) {
      const data = {}
      this.formFields.forEach(field => {
        const currentField = fields.find(item => item.label === field.label)
        if (currentField) {
          data[field.name] = currentField.value
        }
      })
      this.$refs.vcDynamicForm.setData(data)
    },

    getFormData () {
      const formData = this.$refs.vcDynamicForm.getFieldsValue()
      const formDataKeys = Object.keys(formData)
      let newArr = [...this.formFields]
      newArr.forEach(e => {
        if (formDataKeys.includes(e.name)) {
          e.value = formData[e.name]
        }
      })
      return newArr
    },

    updateForm () {
      this.$emit('calcSpc')
    },

    async getSetting (codeTs) {
      this.formFields = []

      let res = { data: [] }
      if (codeTs) {
        res = await api.codMerchClassifyList({ codeTs: codeTs })
      } else {
        res = await api.preClassifyConfigList()
      }

      res.data.forEach((e, idx) => {
        this.formFields.push(this._elementToField({
          element: e.element,
          gdecd: codeTs || ''
        }))
      })
    },

    save () {
      return new Promise((resolve, reject) => {
        this.$refs.vcDynamicForm.submit().then(res => {
          let newArr = this.formFields.map(field => {
            field.value = res[field.name] || ''
            return this._fieldToElement(field)
          })
          resolve(newArr)
        })
      })
    },

    echoData (relationList) {
      this.formFields = []
      const factorArr = relationList.map((e, idx) => {
        return this._elementToField(e)
      })
      this.$nextTick(() => {
        this.formFields = factorArr
      })
    },

    handleAddField (element) {
      this.addField(element)
    },

    async handleRemoveField (field) {
      try {
        if (field.gdecd) {
          await this.$confirm(`该要素是商品编码【${field.gdecd}】的申报要素项，确认要删除吗？`, '提示', { type: 'warning' })
        } else {
          await this.$confirm(`确定要删除要素【${field.label}】吗？`, '提示', { type: 'warning' })
        }
        this.removeField(field)
      } catch (e) {
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  background-color: #e6f7ff;
}

.box-title {
  margin-bottom: 20px;
  padding: 12px 15px;
  border-bottom: 1px solid #ccc;
  font-size: 15px;
}

.dynamic-form .el-form-item__content {
  padding-right: 28px
}

.tipbox {
  height: 121px;
  background: #fafafa;
  border: 1px solid #ccc;
  border-bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

::v-deep {
  .x-form--grid {
    background-color: #fff;

    .el-form-item {
      padding: 0;
      margin-bottom: 0
    }

    .el-form-item__label span {
      line-height: 27px;
    }
  }
}
</style>
