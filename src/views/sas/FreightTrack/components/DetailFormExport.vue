<template>
  <div class="bill--box">
    <el-form ref="vcForm" :model="formD" label-width="140px" size="mini" :disabled="readonly">
      <fieldset class="fieldset">
        <div class="fieldset__title">工厂</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="工厂提货地址" prop="factoryTakeAddress">
              <el-input v-model="formD.deliveryAddress"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工厂提货时间" prop="factoryTakeTime">
              <el-date-picker v-model="formD.factoryTakeTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工厂装货完成时间" prop="factoryDisburdenTime">
              <el-date-picker v-model="formD.factoryDisburdenTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
      </fieldset>

      <fieldset class="fieldset">
        <div class="fieldset__title">国内运输</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="国内运输企业" prop="domesticTransportCompany">
              <x-filter-select
                v-model="formD.domesticTransportCompanyCode"
                value-key="domesticTransportCompanyCode"
                label-key="domesticTransportCompany"
                :list="optionSelectCompanys"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国内运输方式" prop="transportModel">
              <x-filter-select
                v-model="formD.transportModel"
                :list="optionDataSource.codCusTransf"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国内运输出发时间" prop="domesticTakeTime">
              <el-date-picker v-model="formD.domesticTakeTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
      </fieldset>

      <fieldset class="fieldset">
        <div class="fieldset__title">启运</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="启运港" prop="despPortCode">
              <x-filter-select
                v-model="formD.despPortCode"
                :list="optionDataSource.codCusPortlinNew"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="港口入仓时间" prop="despWareTime">
              <el-date-picker v-model="formD.despWareTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="港口裁关时间" prop="despCutofTime">
              <el-date-picker v-model="formD.despCutofTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="国内货物报关时间" prop="despCustomsTime">
              <el-date-picker v-model="formD.despCustomsTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国内海关查验时间" prop="despexamineTime">
              <el-date-picker v-model="formD.despexamineTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国内海关查验放行时间" prop="despreleaseTime">
              <el-date-picker v-model="formD.despreleaseTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="国内海关放行时间" prop="despPassTime">
              <el-date-picker v-model="formD.despPassTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="启运时间" prop="despEtdTime">
              <el-date-picker v-model="formD.despEtdTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item class="white-space"></el-form-item>
          </el-col>
        </el-row>
      </fieldset>

      <fieldset class="fieldset">
        <div class="fieldset__title">经停</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="经停港" prop="distinatePortCode">
              <x-filter-select
                v-model="formD.distinatePortCode"
                :list="optionDataSource.codCusPortlinNew"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="经停港抵达时间" prop="distinateArriveTime">
              <el-date-picker v-model="formD.distinateArriveTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="经停港离港时间" prop="distinateEtdDate">
              <el-date-picker v-model="formD.distinateEtdDate" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
      </fieldset>

      <fieldset class="fieldset">
        <div class="fieldset__title">目的</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="目的港" prop="destinationPortCode">
              <x-filter-select
                v-model="formD.destinationPortCode"
                :list="optionDataSource.codCusPortlinNew"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="目的港到港时间" prop="destinationArriveTime">
              <el-date-picker v-model="formD.destinationArriveTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国外货物报关时间" prop="destinationCustomsTime">
              <el-date-picker v-model="formD.destinationCustomsTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="国外海关查验时间" prop="destinationExamineTime">
              <el-date-picker v-model="formD.destinationExamineTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国外海关查验放行时间" prop="destinationReleaseTime">
              <el-date-picker v-model="formD.destinationReleaseTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国外海关放行时间" prop="destinationPassTime">
              <el-date-picker v-model="formD.destinationPassTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="目的港提货时间" prop="destinationTakeTime">
              <el-date-picker v-model="formD.destinationTakeTime" value-format="yyyy-MM-dd HH:mm:ss"
                              type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item class="white-space"></el-form-item>
          </el-col>
        </el-row>
      </fieldset>

      <fieldset class="fieldset">
        <div class="fieldset__title">国外送货</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="国外送货地址" prop="foreignShippingAddress">
              <el-input v-model="formD.foreignShippingAddress"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国外送货日期" prop="deliveryTime">
              <el-date-picker v-model="formD.deliveryTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="国外送货完成时间" prop="deliveryTimeAbroad">
              <el-date-picker v-model="formD.deliveryTimeAbroad" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
      </fieldset>
    </el-form>
  </div>
</template>
<script>
import { selectCompanys } from '@/api/sas/freightTrack'
import formMixin from '@/mixins/formMixin'
import localDictionary from '../localDictionary'

export default {
  mixins: [formMixin],
  props: {
    ieFlag: {
      type: String,
      default: 'I'
    }
  },
  data () {
    return {
      formD: {
        // 提货地址
        deliveryTime: '', // 提货日期
        deliveryAddress: '', // 提货地址

        despPortCode: '', // 启运港
        despCustomsTime: '', // 国外报关时间
        despexamineTime: '', // 查验时间
        despreleaseTime: '', // 查验放行时间
        despPassTime: '', // 国外海关放行时间
        despEtdTime: '', // 离港时间

        distinatePortCode: '', // 经停港
        distinateArriveTime: '', // 抵达时间
        distinateEtdDate: '', // 离港时间

        destinationPortCode: '', // 目的港
        destinationArriveTime: '', // 到港时间
        destinationCustomsTime: '', // 国内货物报关时间
        destinationExamineTime: '', // 查验时间
        destinationReleaseTime: '', // 查验放行时间
        destinationPassTime: '', // 海关放行时间
        destinationTakeTime: '', // 港口提货时间

        domesticPortCode: '', // 国内运输
        domesticTakeTime: '', // 港口出发时间
        domesticArriveTime: '', // 到货时间
        // 工厂
        factoryDisburdenTime: '', // 卸货时间
        factoryTakeTime: '', // 提货时间
        factoryTakeAddress: '', // 到货地址
        // 新加
        domesticTransportCompanyCode: '', // 国内运输企业代码
        domesticTransportCompany: '', // 国内运输企业
        transportModel: '', // 国内运输方式
        despWareTime: '', // 港口入仓时间
        despCutofTime: '', // 港口裁关时间
        deliveryTimeAbroad: '', // 国外送货完成时间
        foreignShippingAddress: '' // 国外送货地址
      },
      localDictionary,
      optionDataSource: {
        codCusPortlinNew: [],
        codCusTransf: [],
      },
      optionSelectCompanys: []
    }
  },
  created () {
    selectCompanys().then(res => {
      this.optionSelectCompanys = res.data
    })
  }
}
</script>
