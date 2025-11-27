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
    <x-enterindex-group>
      <el-row>
        <el-col :span="8">
          <el-form-item label="备案单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报地海关" prop="dclCus">
            <x-filter-select
              v-model.trim="formD.dclCus"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCustomsfec"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政策项目编号" prop="projectId">
            <el-input v-model.trim="formD.projectId" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="政策项目名称" prop="projectName">
            <el-input v-model.trim="formD.projectName" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合营外方" prop="foreignCo">
            <el-input v-model.trim="formD.foreignCo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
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
            <el-input v-model.trim="formD.applyCoScc" disabled placeholder="登录用户所属企业18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="5">
          <el-form-item label-width="0" prop="applyCode">
            <el-input v-model="formD.applyCode" disabled placeholder="登录用户所属企业10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label-width="0" prop="applyName">
            <el-input v-model.trim="formD.applyName" disabled placeholder="登录用户所属企业名称"></el-input>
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
          <el-form-item label="合同协议号" prop="contrAgrNo">
            <el-input v-model.trim="formD.contrAgrNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目批准文号" prop="agreeNo">
            <el-input v-model.trim="formD.agreeNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="项目性质" prop="projectType">
            <el-input v-model.trim="formD.projectType" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="征免性质" prop="cutMode">
            <x-filter-select
              v-model.trim="formD.cutMode"
              v-x-enterindex="1"
              :list="optionDataSource.codCusLevymode"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="立项日期" prop="projectDate">
            <el-date-picker v-model.trim="formD.projectDate" v-x-enterindex="1" value-format="yyyy-MM-dd HH:mm:ss" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker v-model.trim="formD.startDate" v-x-enterindex="1" value-format="yyyy-MM-dd HH:mm:ss" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker v-model.trim="formD.endDate" v-x-enterindex="1" value-format="yyyy-MM-dd HH:mm:ss" />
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
          <el-form-item label="投资总额" prop="investAmt">
            <el-input v-model.trim="formD.investAmt" v-x-enterindex="1"></el-input>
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
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="用汇额度（美元）" prop="quotaAmt">
            <el-input v-model.trim="formD.quotaAmt" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="减免税额度（美元）" prop="quotaFree">
            <el-input v-model.trim="formD.quotaFree" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="减免税额度（数量）" prop="qtyCut">
            <el-input v-model.trim="formD.qtyCut" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="unitCut">
            <x-filter-select
              v-model.trim="formD.unitCut"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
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
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申请形式" prop="baApplyType">
            <x-filter-select
              v-model.trim="formD.baApplyType"
              v-x-enterindex="1"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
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
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="项目所在地" prop="projectLocation">
            <el-input v-model.trim="formD.projectLocation" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="备注" prop="noteS">
            <el-input v-model.trim="formD.noteS" v-x-enterindex="1"></el-input>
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
        dataNo: '', // 备案单据编号
        dclCus: '', // 申报地海关
        projectId: '', // 政策项目编号
        projectName: '', // 政策项目名称
        applyTradeType: '', // 减免税申请人企业种类
        applyCoScc: userInfo.copGbCode, // 减免税申请人(企业社会信用代码)
        applyCode: userInfo.inputCopNo, // 减免税申请人企业代码
        applyName: userInfo.inputCopName, // 减免税申请人企业名称
        foreignCo: '', // 合营外方
        foreignCountry: '', // 外方国别
        investRateName: '', // 投资比例
        contrAgrNo: '', // 合同协议号
        agreeNo: '', // 项目批准文号
        projectType: '', // 项目性质
        cutMode: '', // 征免性质
        projectDate: '', // 立项日期
        startDate: '', // 开始日期
        endDate: '', // 结束日期
        projectDept: '', // 项目主管部门
        f1: '', // 投资项目自适用产业政策条目/代码
        investAmt: '', // 投资总额
        investCurr: '', // 投资总额币制
        quotaAmt: '', // 用汇额度（美元）
        quotaFree: '', // 减免税额度（美元）
        qtyCut: '', // 减免税额度（数量）
        unitCut: '', // 计量单位
        linkMan: '', // 联系人及电话
        belongAreaName: '', // 申请人所在地
        baApplyType: '', // 申请形式
        registerAmt: '', // 注册资本
        registerCurr: '', // 注册资本币制
        projectLocation: '', // 项目所在地
        noteS: '', // 备注
        entrustedCoScc: '', // 受托单位社会信用代码
        entrustedComCode: '', // 受托单位海关编码
        entrustedComName: '' // 受托单位名称
      },
      rulesD: {
        // 申报地海关
        dclCus: validateRules('required'),
        // 征免性质
        cutMode: validateRules('required'),
        // 立项日期
        projectDate: validateRules('required'),
        // 开始日期
        startDate: validateRules('required'),
        // 结束日期
        endDate: validateRules('required'),
        // 投资总额
        investAmt: validateRules('required'),
        // 投资总额币制
        investCurr: validateRules('required'),
        // 用汇额度（美元）
        quotaAmt: validateRules('required'),
        // 联系人及电话
        linkMan: validateRules('required'),
        // 申请人所在地
        belongAreaName: validateRules('required'),
        // 申请形式
        applyType: validateRules('required'),
        // 项目所在地
        projectLocation: validateRules('required'),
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
