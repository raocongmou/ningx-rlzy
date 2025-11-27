<template>
  <div class="bill--box">
    <HeadForm
      ref="headForm"
      v-model="formD"
      :readonly="readonly"
    />
  </div>
</template>
<script>
import { selectZcOriCertHeadById, updateZcOriCertHead } from '@/api/crrc/zcOriCertHead'
import HeadForm from './HeadForm'

export default {
  components: {
    HeadForm,
  },
  props: {
    readonly: Boolean,
    params: {
      type: Object,
      default: () => ({
        id: '',
        action: 'view',
      }),
    },
  },
  data () {
    return {
      formD: {},
    }
  },
  methods: {
    fetchData () {
      if (this.params.id) {
        selectZcOriCertHeadById(this.params.id).then(res => {
          this.formD = res.data
        })
      }
    },
    async save () {
      try {
        await this.$refs.headForm.validate()
        await updateZcOriCertHead(this.formD)
        this.$message.success('暂存成功！')
        return this.formD
      } catch (e) {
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
