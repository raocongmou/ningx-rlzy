<template>
  <el-form ref="TableForm" :model="form" :show-message="false" @validate="handleValidate" size="mini" :rules="rules"></el-form>
</template>
<script>
export default {
  name: 'TableForm',
  props: {
    form: {
      type: Object,
    },
    rules: {
      type: Object,
    },
  },
  data () {
    return {}
  },
  methods: {
    handleValidate () {}
  }
}
</script>
