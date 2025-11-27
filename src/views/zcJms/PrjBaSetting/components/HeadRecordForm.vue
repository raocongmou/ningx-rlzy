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
      <div class="fieldset__title">征免税货物备案表头</div>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申报地海关" prop="dclCus">
            <x-filter-select
              v-model.trim="formD.dclCus"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCustomsfec"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="征免性质" prop="cutMode">
            <x-filter-select
              v-model.trim="formD.cutMode"
              v-x-enterindex="1"
              :list="optionDataSource.codCusLevymode"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="减免税申请人" prop="applyTradeType">
            <x-filter-select
              v-model.trim="formD.applyTradeType"
              v-x-enterindex="1"
              :list="optionDataSource.codStdEnttype"
              placeholder="申请人企业种类"
            />
          </el-form-item>
        </el-col>
        <el-col :span="5">
          <el-form-item label-width="0" prop="applyCoScc">
            <el-input v-model.trim="formD.applyCoScc" placeholder="登录用户所属企业18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="5">
          <el-form-item label-width="0" prop="applyCode">
            <el-input v-model="formD.applyCode" placeholder="登录用户所属企业10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label-width="0" prop="applyName">
            <el-input v-model.trim="formD.applyName" placeholder="登录用户所属企业名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="合营外方" prop="foreignCo">
            <el-input v-model.trim="formD.foreignCo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="外方国别" prop="foreignCountry">
            <x-filter-select
              v-model.trim="formD.foreignCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountry"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="投资比例" prop="investRateName">
            <el-input v-model.trim="formD.investRateName" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目性质" prop="projectType">
            <el-input v-model.trim="formD.projectType" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目主管部门" prop="projectDept">
            <el-input v-model.trim="formD.projectDept" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="投资项目自适用产业政策条目/代码" prop="f1" label-width="220px">
            <el-input v-model.trim="formD.f1" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="投资总额币制" prop="investCurr">
            <x-filter-select
              v-model.trim="formD.investCurr"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="减免税额度（数量）-计量单位" prop="unitCut" label-width="220px">
            <x-filter-select
              v-model.trim="formD.unitCut"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="联系人及电话" prop="linkMan">
            <el-input v-model.trim="formD.linkMan" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请人所在地" prop="belongAreaName">
            <el-input v-model.trim="formD.belongAreaName" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请形式" prop="baApplyType">
            <x-filter-select
              v-model.trim="formD.baApplyType"
              v-x-enterindex="1"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="注册资本" prop="registerAmt">
            <el-input v-model.trim="formD.registerAmt" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="注册资本币制" prop="registerCurr">
            <x-filter-select
              v-model.trim="formD.registerCurr"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目所在地" prop="projectLocation">
            <el-input v-model.trim="formD.projectLocation" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="受托单位" prop="entrustedCoScc">
            <el-input v-model.trim="formD.entrustedCoScc" v-x-enterindex="1" placeholder="18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="entrustedComCode">
            <el-input v-model.trim="formD.entrustedComCode" v-x-enterindex="1" placeholder="10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="entrustedComName">
            <el-input v-model.trim="formD.entrustedComName" v-x-enterindex="1" placeholder="受托单位名称"></el-input>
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
import localDataSource from '@/views/zcJms/localDataSource'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],

  data () {
    const userInfo = this.$store.getters.userInfo
    return {
      formD: {
        dclCus: '', // 申报地海关
        cutMode: '', // 征免性质
        applyTradeType: '', // 减免税申请人企业种类
        applyCoScc: userInfo.copGbCode, // 减免税申请人(企业社会信用代码)
        applyCode: userInfo.inputCopNo, // 减免税申请人企业代码
        applyName: userInfo.inputCopName, // 减免税申请人企业名称
        foreignCo: '', // 合营外方
        foreignCountry: '', // 外方国别
        investRateName: '', // 投资比例
        projectType: '', // 项目性质
        projectDept: '', // 项目主管部门
        f1: '', // 投资项目自适用产业政策条目/代码
        investCurr: '', // 投资总额币制
        unitCut: '', // 减免税额度（数量）-计量单位
        linkMan: '', // 联系人及电话
        belongAreaName: '', // 申请人所在地
        baApplyType: '', // 申请形式
        registerAmt: '', // 注册资本
        registerCurr: '', // 注册资本币制
        projectLocation: '', // 项目所在地
        entrustedCoScc: '', // 受托单位社会信用代码
        entrustedComCode: '', // 受托单位海关编码
        entrustedComName: '' // 受托单位名称
      },
      rulesD: {
        // 减免税申请人(企业社会信用代码)
        applyCoScc: validateRules('entCodeScc'),
        // 减免税申请人企业代码
        applyCode: validateRules('entCode'),
        // 受托单位社会信用代码
        entrustedCoScc: validateRules('entCodeScc'),
        // 受托单位海关编码
        entrustedComCode: validateRules('entCode')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCustomsfec: [], // 关区代码
        codStdEnttype: [], // 企业类型
        codCusCountry: [], // 国别地区,
        codCusCurr: [], // 币制代码
        codCusLevymode: [], // 征免性质,
        codCusUnit: [] // 计量单位
      }
    }
  }
}
</script>
