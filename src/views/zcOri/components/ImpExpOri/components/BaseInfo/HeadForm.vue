<template>
  <el-form
    ref="vcForm"
    label-width="150px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <el-row>
        <el-col :span="12">
          <el-form-item label="单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <div class="field-title"></div>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物质编码" prop="gdsmtNo">
            <el-input v-model.trim="formD.gdsmtNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="商品编码" prop="hsCode">
            <el-input v-model.trim="formD.hsCode" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="中文物料名称" prop="goodsName">
            <el-input v-model.trim="formD.goodsName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="英文物料名称" prop="goodsNamee">
            <el-input v-model.trim="formD.goodsNamee" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="中文计量单位" prop="goodsUnit">
            <x-filter-select
              v-model.trim="formD.goodsUnit"
              disabled
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="英文计量单位" prop="goodsUnite">
            <el-input v-model.trim="formD.goodsUnite" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="原产地" prop="oriCountry">
            <x-filter-select
              v-model.trim="formD.oriCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountryNew"
            ></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="单据状态" prop="dataStatus">
            <x-filter-select
              v-model.trim="formD.dataStatus"
              :list="localDataSource.dataStatus"
              disabled
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="录入日期" prop="creatDate">
            <el-input v-model.trim="formD.creatDate" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="录入人" prop="creater">
            <el-input v-model.trim="formD.creater" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import validateRules from '@/utils/validateRules'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcOri/localDataSource'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex,
  },
  mixins: [formMixin],

  data () {
    return {
      formD: {
        dataNo: '', // 单据编号
        gdsmtNo: '', // 物质编码
        hsCode: '', // 商品编码
        goodsName: '', // 中文物料名称
        goodsNamee: '', // 英文物料名称
        goodsUnit: '', // 中文计量单位
        goodsUnite: '', // 英文计量单位
        oriCountry: '', // 原产地
        dataStatus: '', // 单据状态
        creatDate: '', // 录入日期
        creater: '', // 录入人
      },
      rulesD: {
        oriCountry: validateRules('required'),
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusUnit: [], // 计量单位
        codCusCountryNew: [], // 报关单国别地区
      },
    }
  },
}
</script>

<style lang="scss" scoped>
::v-deep {
  .label-align-left .el-form-item__label {
    padding-left: 10px;
    text-align: left !important;
  }
}
</style>
