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
import {
  addZcAtaApphead,
  selectZcAtaAppheadById,
  updateZcAtaApphead
} from '@/api/crrc/zcAtaApphead'
import { getZcAtaAppset } from '@/api/crrc/zcAtaAppset'
import HeadForm from './HeadForm'
import AtaAppCryIndex from './AtaAppCryIndex'
// import TempInCountry from '../TempInCountry'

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
        selectZcAtaAppheadById(this.params.id).then(res => {
          this.formD = res.data
        })
      } else {
        getZcAtaAppset().then(res => {
          this.formD = Object.assign({}, this.formD, res.data, { createTime: '' })
        })
      }
    },
    async save () {
      try {
        const saveFn = this.params.id ? updateZcAtaApphead : addZcAtaApphead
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
