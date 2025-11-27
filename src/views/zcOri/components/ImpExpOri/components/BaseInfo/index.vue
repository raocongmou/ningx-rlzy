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
import api from '@/api/crrc/impExpOri'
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
        action: 'view',
      }),
    },
    readonly: Boolean,
  },
  data () {
    return {
      formD: {
        oid: '',
      },
      collapseName: ['1'],
      submitDataStatus: '',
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
        this.formD = res.data
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },
    async submit () {
      try {
        this.submitDataStatus = this.formD.dataStatus
        this.formD.dataStatus = '1'
        return this.save()
      } catch (e) {
        this.formD.dataStatus = this.submitDataStatus
        return Promise.reject(e)
      }
    },
  },
  mounted () {
    this.fetchData()
    this.$watch('formD', (v) => {
      this.$emit('updated', v)
    }, { deep: true, immediate: true })
  },
}
</script>

<style scoped>

</style>
