<template>
  <el-form
    ref="vcForm"
    label-width="160px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group class="fieldset">
      <div class="fieldset__title">货物表体</div>
      <el-row>
        <el-col :span="8">
          <el-form-item label="数量单位" prop="gunit">
            <x-filter-select
              v-model.trim="formD.gunit"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="wunit">
            <x-filter-select
              v-model.trim="formD.wunit"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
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
        gunit: '', // 数量单位
        wunit: '', // 计量单位
        originCountry: '' // 原产国（地区）
      },
      rulesD: {},
      localDataSource: localDataSource,
      optionDataSource: {
        codCusUnit: [], // 计量单位
        codCusCountryNew: [] // 报关单国别地区
      }
    }
  }
}
</script>
