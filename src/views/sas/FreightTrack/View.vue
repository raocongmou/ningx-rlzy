<template>
  <the-page>
    <template #header>
      <div style="padding: 20px 20px 0">
        <el-button icon="el-icon-back" size="mini" @click="back()">返回</el-button>
      </div>
    </template>

    <x-collapse-card
      v-loading="loading"
      class="mb-20"
      title="业务单物流跟踪"
    >
      <log-step-import v-if="ieFlag === 'I'" :info-d="infoD"></log-step-import>
      <log-step-export v-else :info-d="infoD"></log-step-export>
    </x-collapse-card>

    <x-collapse-card
      v-loading="loading"
      class="mb-20"
      title="业务单详细"
    >
      <x-dynamic-form
        ref="vcDynamicForm"
        readonly
        size="mini"
        :colSpan="8"
        :fields="formFields"
      >
      </x-dynamic-form>
    </x-collapse-card>

    <x-collapse-card
      :default-visible="false"
      v-loading="loading"
      class="mb-20"
      title="商品明细"
    >
      <goods-info :params="{seqNo: infoD.seqNo}"></goods-info>
    </x-collapse-card>
  </the-page>
</template>

<script>
import api from '@/api/sas/freightTrack'
import LogStepImport from './components/LogStepImport'
import LogStepExport from './components/LogStepExport'
import GoodsInfo from './components/GoodsInfo'

export default {
  components: {
    LogStepImport,
    LogStepExport,
    GoodsInfo
  },
  data () {
    return {
      loading: false,
      collapseName: [],
      infoD: {
        seqNo: '', // 业务单据编号
        iEFlag: '',
        logType: '', // 物流状态
        // 提货地址
        deliveryTime: '', // 提货日期

        despPortCode: '', // 启运港代码
        despPortName: '', // 启运港名称
        despCustomsTime: '', // 国外报关时间
        despexamineTime: '', // 查验时间
        despreleaseTime: '', // 查验放行时间
        despPassTime: '', // 国外海关放行时间
        despEtdTime: '', // 离港时间

        distinatePortCode: '', // 经停港代码
        distinatePortName: '', // 经停港名称
        distinateArriveTime: '', // 抵达时间
        distinateEtdDate: '', // 离港时间

        destinationPortCode: '', // 目的港代码
        destinationPortName: '', // 目的港名称
        destinationArriveTime: '', // 到港时间
        destinationCustomsTime: '', // 国内货物报关时间
        destinationExamineTime: '', // 查验时间
        destinationReleaseTime: '', // 查验放行时间
        destinationPassTime: '', // 海关放行时间
        destinationTakeTime: '', // 港口提货时间

        domesticPortCode: '', // 国内运输
        domesticPortName: '', // 国内运输
        domesticTakeTime: '', // 港口出发时间
        domesticArriveTime: '', // 到货时间
        // 工厂
        factoryDisburdenTime: '', // 卸货时间
        factoryTakeTime: '' // 提货时间
      }
    }
  },
  computed: {
    params () {
      return Object.assign({
        id: ''
      }, this.$route.query)
    },
    ieFlag () {
      return this.$route.query.ieFlag || this.infoD.iEFlag || 'I'
    },
    formFields () {
      return [
        { name: 'proName', label: '项目名称', type: 'text', value: '' },
        { name: 'seqNo', label: '业务单据编号', type: 'text', value: '' },
        { name: 'trafName', label: '运输工具名称', type: 'text', value: '' },
        { name: 'gdsNm', label: '商品主要信息', type: 'text', value: '' }
      ]
    }
  },
  methods: {
    fetchData () {
      this.loading = true
      api.queryById(this.params.id).then(res => {
        this.infoD = res.data
        this.$refs.vcDynamicForm.setData(res.data)
      }).finally(() => {
        this.loading = false
      })
    },
    back () {
      this.$router.push({
        path: this.$route.path
      })
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.fetchData()
    })
  }
}
</script>
