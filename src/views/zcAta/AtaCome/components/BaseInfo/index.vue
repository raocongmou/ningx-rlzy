<template>
  <div class="bill--box">
    <HeadForm
      ref="headForm"
      v-model="formD"
      :readonly="readonly"
      :is-fill-action="isFillAction"
    />
  </div>
</template>
<script>
import {
  selectZcAtaComeheadById,
  addZcAtaComehead,
  updateZcAtaComehead
} from '@/api/crrc/zcAtaComehead2'
import HeadForm from './HeadForm'

export default {
  components: {
    HeadForm
  },
  props: {
    readonly: Boolean,
    isFillAction: Boolean, // 是否为“补填进境日期”操作
    params: {
      type: Object,
      default: () => ({
        id: '',
        action: 'view',
      })
    }
  },
  data () {
    return {
      formD: {},
      collapseName: ['1', '2']
    }
  },
  methods: {
    fetchData () {
      if (this.params.id) {
        selectZcAtaComeheadById(this.params.id).then(res => {
          this.formD = res.data
        })
      } else {
        this.$refs.headForm.reset()
      }
    },
    async save () {
      try {
        const saveFn = this.params.id ? updateZcAtaComehead : addZcAtaComehead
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
