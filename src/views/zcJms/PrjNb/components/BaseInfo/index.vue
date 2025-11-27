<template>
  <div class="bill--box">
    <head-form
      ref="headForm"
      v-model="formD"
      :readonly="readonly"
    />
  </div>
</template>

<script>
import api from '@/api/crrc/zcJmsPrjnbhead'
import HeadForm from './HeadForm'

export default {
  name: 'BaseInfo',
  components: {
    HeadForm,
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        id: '',
        action: 'view'
      })
    },
    readonly: Boolean
  },
  data () {
    return {
      formD: {
        oid: ''
      },
      collapseName: ['1']
    }
  },
  methods: {
    fetchData () {
      if (this.params.id) {
        api.queryById(this.params.id).then(res => {
          this.formD = res.data
        })
      }
    },
    async save () {
      try {
        const saveFn = this.params.id ? api.update : api.insert
        await this.$refs.headForm.validate()
        const res = await saveFn(this.formD)
        this.$message.success('暂存成功！')
        this.formD = res.data
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    }
  },
  mounted () {
    this.fetchData()
    this.$watch('formD', (v) => {
      this.$emit('updated', v)
    }, { deep: true, immediate: true })
  }
}
</script>

<style scoped>

</style>
