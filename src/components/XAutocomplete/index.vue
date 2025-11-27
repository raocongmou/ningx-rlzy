<template>
  <el-autocomplete
    ref="vcEl"
    v-model="inputText"
    v-bind="$attrs"
    class="x-autocomplete"
    clearable
    select-when-unmatched
    :highlight-first-item="!!inputText"
    :value-key="labelKey"
    :disabled="disabled"
    :fetch-suggestions="fetchSuggestions"
    :debounce="150"
    @blur="handleBlur"
    @focus="handleFocus"
    @clear="handleClear"
    @select="handleSelect">
    <template slot-scope="{ item }">
      <div class="name">{{ item[valueKey] }}-{{ item[labelKey] }}</div>
    </template>
    <i slot="suffix" class="el-input__icon el-icon-arrow-up"></i>
  </el-autocomplete>
</template>
<script>
export default {
  name: 'XAutocomplete',
  inject: {
    elForm: {
      default: ''
    },
    elFormItem: {
      default: ''
    }
  },
  props: {
    value: String,
    disabled: {
      type: Boolean,
      default: false
    },
    list: {
      type: [Array, Function],
      default: () => []
    },
    valueKey: {
      type: String,
      default: 'id'
    },
    labelKey: {
      type: String,
      default: 'text'
    }
  },
  data () {
    return {
      listD: [],
      firstResult: '',
      inputText: '',
      isFocus: false
    }
  },
  watch: {
    value (v) {
      this.setValue()
    },
    list () {
      this.fetchListD()
    },
    listD () {
      this.setValue()
    }
  },
  methods: {
    fetchListD () {
      if (Array.isArray(this.list)) {
        this.listD = this.list
      } else {
        this.list((v) => {
          this.listD = v
        })
      }
    },
    fetchSuggestions (str, cb) {
      let results = []
      if (this.isFocus) {
        str = this.inputText
        if (this.listD.length > 0) {
          for (let i = 0; i < this.listD.length; i++) {
            if (results.length > 10) {
              break
            }
            let el = this.listD[i]
            if ((el[this.valueKey] + el[this.labelKey]).toLowerCase().indexOf(str.toLowerCase()) >= 0) {
              results.push(el)
            }
          }
        }
        this.firstResult = results[0]
      } else {
        this.$refs.vcEl.close()
      }
      cb(results)
    },
    handleSelect (item) {
      if (item[this.valueKey] && item[this.labelKey]) {
        this.firstResult = item
        this.$emit('input', item[this.valueKey] || '')
        this.$emit('select', item[this.valueKey] || '')
      }
    },
    handleBlur () {
      this.isFocus = false
      if (this.firstResult && this.inputText !== '') {
        this.$emit('input', this.firstResult[this.valueKey])
        this.$emit('select', this.firstResult[this.valueKey])
        this.firstResult = ''
      } else {
        this.$emit('input', this.inputText)
        this.$emit('select', this.inputText)
      }
      this.$emit('blur')
    },
    handleFocus () {
      this.isFocus = true
      this.$emit('focus')
    },
    handleClear () {
      this.$emit('input', '')
    },
    focus () {
      this.$refs.vcEl.focus()
    },
    blur () {
      this.$refs.vcEl.blur && this.$refs.vcEl.blur()
    },
    setValue () {
      const v = this.value === null ? '' : this.value
      const cur = this.listD.find(el => {
        return el[this.valueKey] === v
      })
      this.inputText = (cur || {})[this.labelKey] || v
    }
  },
  mounted () {
    this.fetchListD()
  }
}
</script>

<style>
.x-autocomplete {
  width: 100%;
}

.x-autocomplete .el-icon-arrow-up {
  display: none;
  transition: transform .3s;
  transform: rotateZ(180deg);
}

.x-autocomplete .el-icon-arrow-up:only-child {
  display: block;
}

.x-autocomplete .el-input__inner:focus + .el-input__suffix .el-icon-arrow-up {
  transform: rotateZ(0);
}

.x-autocomplete .el-input__clear {
  position: absolute;
  right: 0;
}
</style>
