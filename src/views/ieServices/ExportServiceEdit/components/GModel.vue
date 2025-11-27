<template>
  <x-enterindex-group
    ref="vcXEnterindexGroup"
    group="dialogGModelForm"
  >
    <el-form
      ref="vcForm"
      :class="`x-form--${size} x-form--grid`"
      label-width="160px"
      :size="size"
      :disabled="disabled"
      :inline-message="true"
      :model="formD"
      :rules="formR"
    >
      <el-row>
        <el-col :span="24">
          <el-form-item inline-message label="返填规则" label-width="160px">
            <div class="pg-btn-box">
              <el-radio-group v-model="otherD.backRule">
                <el-radio label="1">税号</el-radio>
                <el-radio disabled label="2">GTIN</el-radio>
              </el-radio-group>
            </div>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item inline-message label="商品信息" label-width="160px">
            <el-input readonly :value="params.codeTS + '-' + params.gName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <div class="pg-btn-box" style="height: auto">
        <el-alert
          title="提示：根据海关规定，红色字段为必填项"
          style="margin: 10px 0"
          :closable="false"
          type="error">
        </el-alert>
      </div>

      <el-row>
        <el-col :span="colSpan" v-for="(item, index) in goodElementArr" :key="item.sNum">
          <el-form-item
            :label="(index + 1) + '.' + item.element"
            :rules="{ required: item.elementNull === '1', message: item.element + '不能为空' }"
            :prop="'goodElement_'+ index"
          >
            <el-input
              :key="index"
              v-if="calInputType(item)"
              type="textarea"
              :rows="calrows(item)"
              v-model="formD['goodElement_'+ index]"
              @keyup.enter.native="()=>{index+1 === goodElementArr.length && handleDone()}"
              v-x-enterindex:dialogGModelForm="index"
            ></el-input>
            <!--以上控件，只要非select都暂定type为textarea，解决要素值超长换行问题-->

            <!--
            <XAutocomplete
              :key="index"
              v-else
              v-model="formD['goodElement_'+ index]"
              :list="dataDictionary[item.elementCode]"
              @keyup.enter.native="()=>{index+1 === goodElementArr.length && handleDone()}"
              v-x-enterindex:dialogGModelForm="index"
            ></XAutocomplete>
            -->

            <x-filter-select
              v-else
              v-model="formD['goodElement_'+ index]"
              v-x-enterindex:dialogGModelForm="index"
              :key="index"
              :allow-create="!dataDictionary[item.elementCode]"
              :list="dataDictionary[item.elementCode]"
              @keyup.enter.native="()=>{index+1 === goodElementArr.length && handleDone()}"
            ></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </x-enterindex-group>
</template>
<script>
import { objectIsChanged } from '@/utils/commonFn'
import { debounce } from '@/utils'
import { entryBaseGoodModelAttrList } from '@/api/entry/ieServices'
import XEnterindex from '@/directives/x-enterindex'
import { loadDataDictionary } from '@/api/redis'

export default {
  name: 'DialogSelectorGModel',
  directives: {
    XEnterindex
  },
  props: {
    value: String,
    params: {
      type: Object,
      default: () => ({ codeTS: '', gName: '' })
    },
    size: { type: String, default: 'xmin' },
    colSpan: { type: Number, default: 12 },
    disabled: Boolean,
    autofocus: {
      type: Boolean,
      default: true
    },
    relationList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data () {
    return {
      goodElementArr: [],
      otherD: {
        ieFlag: 'I',
        backRule: '1'
      },
      formD: {},
      formR: {},
      dataDictionaryKeys: {
        goodType: 'ELEMENT',
        goodEnt: 'ELEMENT_ENJOY'
      },
      dataDictionary: {}
    }
  },
  computed: {
    searchFormD () {
      return { codeTS: this.params.codeTS }
    }
  },
  methods: {
    $_init: debounce(function () {
      console.log('$_init')
      this.fetchData().then(() => {
        this.setValue()
      })
    }),

    // 计算规范申报要素的类型，要求cod_merch_element.element_type字段按规定填写
    calInputType (item = {}) {
      // 非select类型的暂定都为textarea
      return item.elementType.indexOf('select') === -1
    },

    // 计算规范申报要素类型是textarea时的rows值
    calrows (item = {}) {
      let realLength = 0
      let len = item.element.length
      let charCode = -1
      for (let i = 0; i < len; i++) {
        charCode = item.element.charCodeAt(i)
        if (charCode >= 0 && charCode <= 128) {
          realLength += 1
        } else {
          realLength += 2
        }
      }
      // console.log('要素=['+item.element+']的真实长度为='+realLength)
      if (realLength <= 19) {
        return 1
      } else if (realLength <= 38) {
        // 默认为2
      } else {
        return 4
      }
    },

    // 获取动态表单
    fetchData () {
      return entryBaseGoodModelAttrList(this.params.codeTS).then(res => {
        const goodAttr = {}
        this.goodElementArr = res.data || []
        // console.log('goodElementArr', this.goodElementArr)
        // console.log('relationList', this.relationList)
        this.goodElementArr.forEach((el, index, arr) => {
          const item = this.relationList.find(item => el.element === item.element)
          if (item) {
            goodAttr['goodElement_' + index] = item.elementValue
          } else {
            goodAttr['goodElement_' + index] = ''
          }
          // if (el.elementCode === 'goodEnt' && this.otherD.ieFlag !== 'E') {
          //   goodAttr['goodElement_' + index] = '3'
          // }
        })
        this.formD = goodAttr
        if (this.autofocus) {
          this.$nextTick(() => {
            this.$refs.vcXEnterindexGroup.toIndex(0)
          })
        }
      })
    },

    // 设值
    async setValue (value) {
      if (this.goodElementArr.length === 0 && this.params.codeTS) {
        await this.fetchData()
      }
      const valList = (value || this.value || '').split('|')
      const fields = Object.keys(this.formD)
      valList.forEach((el, index) => {
        this.formD[fields[index]] = el
      })
    },

    validate () {
      return this.$refs.vcForm.validate()
    },

    // 取值
    getValue () {
      return Object.values(this.formD).join('|')
    },

    handleDone () {
      const val = this.getValue()
      this.$emit('done', val)
    }
  },
  mounted () {
    loadDataDictionary(this.dataDictionaryKeys).then(data => {
      this.dataDictionary = data
    })

    this.$watch('value', (newVal) => {
      console.log('newVal', newVal)
      this.setValue(newVal)
    })

    this.$watch('params', (newVal, oldVal) => {
      if (objectIsChanged(newVal, oldVal)) {
        this.$_init()
      }
    }, { deep: true })

    // input事件
    const emitInput = debounce(() => {
      this.$emit('input', this.getValue())
    }, 16)

    this.$watch('formD', (newVal, oldVal) => {
      if (this.goodElementArr.length > 0 && this.params.codeTS) {
        console.log(this.value)
        emitInput()
      }
    }, { immediate: true, deep: true })

    this.$_init()
  }
}
</script>
<style lang="scss">
.x-form--grid .el-form-item__label {
  white-space: pre-wrap !important;
}

.x-form--grid .el-textarea__inner, .x-form--grid .el-input__inner {
  border-top-color: #e6dcdc;
  border-bottom: none;
}
.x-form--grid .el-form-item__error--inline{
  top: 15%;
}
</style>
