import { getDataSource } from '@/api/redis'
import { objectFill } from '@/utils/commonFn'

export default {
  props: {
    value: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  },
  data () {
    return {
      formD: {},
      // rulesD: {},
      optionDataSource: {},
    }
  },
  methods: {
    handleValidate (field, valid) {
      if (!valid) {
        clearTimeout(this.$options._sto)
        this.$options._sto = setTimeout(() => {
          this.$refs.vcForm.clearValidate(field)
        }, 3000)
      }
    },
    reset () {
      this.$refs.vcForm.resetFields()
    },
    getFormD () {
      return this.formD
    },
    validate () {
      return this.$refs.vcForm.validate()
    },
  },
  mounted () {
    // 加载下拉列表数据源
    const dataSourceKeys = Object.keys(this.optionDataSource).join(',')
    if (dataSourceKeys) {
      getDataSource(dataSourceKeys).then(res => {
        this.optionDataSource = res.data
      })
    }

    this.$watch('value', (newV, oldV) => {
      objectFill(this.formD, newV)
    }, { immediate: true, deep: true })

    this.$watch('formD', (newV, oldV) => {
      this.$emit('input', Object.assign({}, this.value, this.formD))
    }, { immediate: true, deep: true })
  },
}
