<template>
  <el-form
    ref="vcForm"
    label-width="140px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group class="fieldset">
      <div class="fieldset__title">征免税货物表体</div>
      <el-row>
        <el-col :span="8">
          <el-form-item label="币制" prop="tradeCurr">
            <x-filter-select
              v-model.trim="formD.tradeCurr"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="原产国（地区）" prop="originCountry">
            <x-filter-select
              v-model.trim="formD.originCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountryNew"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcJms/localDataSource'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  data () {
    return {
      formD: {
        tradeCurr: '', // 币制
        originCountry: '' // 原产国（地区）
      },
      rulesD: {},
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountryNew: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  }
}
</script>
