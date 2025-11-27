<template>
  <el-steps :active="stepsActive" finish-status="success" process-status="finish">
    <el-step title="货运开始"></el-step>
    <el-step title="提货地址">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.deliveryAddress"></field-item>
          <field-item label="提货时间" :value="infoD.deliveryTime"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="启运">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.despPortName"></field-item>
          <field-item label="国外报关时间" :value="infoD.despCustomsTime"></field-item>
          <field-item label="国外海关放行时间" :value="infoD.despPassTime"></field-item>
          <field-item label="离港时间" :value="infoD.despEtdTime"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="经停">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.distinatePortName"></field-item>
          <field-item label="抵达时间" :value="infoD.distinateArriveTime"></field-item>
          <field-item label="离港时间" :value="infoD.distinateEtdDate"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="目的港">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.destinationPortName"></field-item>
          <field-item label="到港时间" :value="infoD.destinationArriveTime"></field-item>
          <field-item label="国内货物报关时间" :value="infoD.destinationCustomsTime"></field-item>
          <field-item label="港口提货时间" :value="infoD.destinationTakeTime"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="国内运输">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.domesticTransportCompany"></field-item>
          <field-item label="国内运输方式" :value="infoD.transportModel"></field-item>
          <field-item label="国内运输出发时间" :value="infoD.domesticTakeTime"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="工厂">
      <template #description>
        <div class="field-list">
          <field-item :title="infoD.factoryTakeAddress"></field-item>
          <field-item label="工厂到货时间" :value="infoD.factoryTakeTime"></field-item>
          <field-item label="工厂卸货完成时间" :value="infoD.factoryDisburdenTime"></field-item>
        </div>
      </template>
    </el-step>
    <el-step title="货运结束"></el-step>
  </el-steps>
</template>
<script>
import FieldItem from './FieldItem'

export default {
  components: {
    FieldItem
  },
  props: {
    infoD: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {

    stepsActive () {
      let currentStep = 0
      // 货运开始
      if (this.infoD.logType === '0') {
        currentStep = 1
      }
      // 提货地址
      if (this.infoD.deliveryTime) {
        currentStep = 2
      }
      // 启运
      if (this.infoD.despEtdTime) {
        currentStep = 3
      }
      // 经停
      if (this.infoD.distinateEtdDate) {
        currentStep = 4
      }
      // 目的港
      if (this.infoD.destinationTakeTime) {
        currentStep = 5
      }
      // 国内运输
      if (this.infoD.domesticTakeTime) {
        currentStep = 6
      }
      // 工厂
      if (this.infoD.factoryDisburdenTime) {
        currentStep = 7
      }
      // 货运结束
      if (this.infoD.logType === '4') {
        currentStep = 8
      }
      return currentStep
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep {
  .el-step__description {
    padding-right: 20px;
  }
}
</style>
