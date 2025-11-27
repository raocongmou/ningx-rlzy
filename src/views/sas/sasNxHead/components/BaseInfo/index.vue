<template>
  <div class="bill--box">
    <HeadForm
      ref="headForm"
      v-model="formD"
      :readonly="readonly"
      :is-fill-action="isFillAction"
    />
    <ata-app-cry-index v-if='formD.dataNo' :params="{ dataNo: formD.dataNo }" />
  </div>
</template>
<script>
import * as api from '@/api/sas/sasNxHead'
import HeadForm from './HeadForm'
import AtaAppCryIndex from './AtaAppCryIndex'

export default {
  components: {
    HeadForm,
    AtaAppCryIndex
    // TempInCountry
  },
  props: {
    readonly: Boolean,
    isFillAction: Boolean, // 是否为“补填单证册号”操作
    params: {
      type: Object,
      default: () => ({
        id: '',
        action: 'view'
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
        api.viewSasNxHead(this.params.id).then(res => {
          this.formD = res.data
        })
      }
    },
    async save () {
      try {
        const saveFn = this.params.id ? api.updateSasNxHeadByOid : api.insertSasNxHead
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
