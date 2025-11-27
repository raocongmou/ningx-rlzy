<template>
  <div class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="140px"
      :model="formD"
    >
      <el-row>
        <el-col v-if="entProperty !== '2'" :span="8">
          <el-form-item label="申报单位代码" prop="agentCode">
            <el-input v-model.trim="formD.agentCode" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col v-if="entProperty !== '2'" :span="8">
          <el-form-item label="申报单位名称" prop="agentName">
            <el-input v-model.trim="formD.agentName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col v-if="entProperty === '2'" :span="8">
          <el-form-item label="境内收发货人代码" prop="tradeCode">
            <el-input v-model.trim="formD.tradeCode" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col v-if="entProperty === '2'" :span="8">
          <el-form-item label="境内收发货人名称" prop="tradeName">
            <el-input v-model.trim="formD.tradeName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报关单总份数" prop="totalEntry">
            <el-input v-model.trim="formD.totalEntry" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="查验份数" prop="checkQty">
            <el-input v-model.trim="formD.checkQty" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="查验率(%)" prop="checkRate">
            <el-input v-model.trim="formD.checkRate" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="查获份数" prop="checkDownQty">
            <el-input v-model.trim="formD.checkDownQty" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="查获率(%)" prop="checkDownRate">
            <el-input v-model.trim="formD.checkDownRate" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import formMixin from '@/mixins/formMixin'

export default {
  mixins: [formMixin],
  props: {
    entProperty: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      formD: {
        agentCode: '', // 申报单位代码
        agentName: '', // 申报单位名称
        tradeCode: '', // 境内收发货人代码
        tradeName: '', // 境内收发货人名称
        totalEntry: '', // 报关单总份数
        checkQty: '', // 查验份数
        checkRate: '', // 查验率(%)
        checkDownQty: '', // 查获份数
        checkDownRate: '', // 查获率(%)
        entryId: '', // 报关单编号
        dclTime: '', // 申报日期
        checkType: '', // 是否查获
        checkNote: '', // 查获原因说明
        overseasConsignorCode: '', // 境外收发货人代码
        overseasConsignorCname: '' // 境外收发货人名称
      }
    }
  }
}
</script>
