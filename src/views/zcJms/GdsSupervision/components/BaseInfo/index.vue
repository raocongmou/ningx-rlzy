<template>
  <div class="bill--box">
    <head-form
      ref="headForm"
      v-model="formD"
      :readonly="readonly"
      @form-change="handleFormChange"
    />
    <div class="fieldset">
      <div class="fieldset__title" style="margin-bottom: 10px">货物信息</div>
      <goods-info
        ref="goodsInfo"
        :params="{dataNo: formD.dataNo, oldDataNo: formD.cutId}"
      ></goods-info>
    </div>
  </div>
</template>

<script>
import { debounce } from '@/utils'
import api from '@/api/crrc/zcJmsPrjydhead'
import HeadForm from './HeadForm'
import GoodsInfo from './GoodsInfo'

export default {
  name: 'BaseInfo',
  components: {
    HeadForm,
    GoodsInfo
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
      }
    }
  },
  methods: {
    fetchData () {
      if (this.params.id) {
        api.queryById(this.params.id).then(res => {
          this.formD = res.data
          this.$refs.goodsInfo.fetchData(this.formD)
        })
      }
    },

    async save () {
      try {
        const saveFn = this.params.id ? api.update : api.insert
        await this.$refs.headForm.validate()
        const res = await saveFn(this.formD)
        this.formD = res.data
        await this.$refs.goodsInfo.save({
          dataNo: this.formD.dataNo
        })
        this.$message.success('暂存成功！')
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },

    handleFormChange (field, value) {
      if (field === 'cutId') {
        console.log(field, value)
        if (value) {
          this.goodsInfoFetchOldData({
            dataNo: value
          })
        } else {
          this.$refs.goodsInfo.resetData()
        }
      }
    },
    goodsInfoFetchOldData: debounce(function (data) {
      this.$refs.goodsInfo.fetchOldData(data)
    }, 300)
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
