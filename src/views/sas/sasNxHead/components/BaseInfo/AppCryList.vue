<template>
  <div></div>
</template>

<script>
import { selectAtaAppCryList } from '@/api/crrc/zcAtaAppCry'
import tableOption from './tableOption'

export default {
  name: 'AppCryList',
  props: {
    params: {
      type: Object,
      default: () => ({
        dataNo: '',
      })
    }
  },
  data () {
    return {
      tableOption: tableOption.call(this)
    }
  },
  methods: {
    fetchData () {
      return selectAtaAppCryList(this.params)
    }
  }
}
</script>
