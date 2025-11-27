<template>
  <el-form
    ref="vcForm"
    label-width="140px"
    size="mini"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <el-row>
      <el-col :span="8">
        <el-form-item label="产地证备案号" prop="entmgrNo">
          <el-input v-model.trim="formD.entmgrNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="组织机构代码" prop="aplregNo">
          <el-input v-model.trim="formD.aplregNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="公司中文名称" prop="etpsName">
          <el-input v-model.trim="formD.etpsName" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="证书号" prop="certNo">
          <el-input v-model.trim="formD.certNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="发票号" prop="invNo">
          <el-input v-model.trim="formD.invNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="发票日期" prop="invDate">
          <el-input v-model.trim="formD.invDate" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="出运日期" prop="intendExpdate">
          <el-input v-model.trim="formD.intendExpdate" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="签证机关" prop="orgCode">
          <el-input v-model.trim="formD.orgCode" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="领证机关" prop="fetchPlace">
          <el-input v-model.trim="formD.fetchPlace" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申请地址" prop="aplAdd">
          <el-input v-model.trim="formD.aplAdd" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申请日期" prop="aplDate">
          <el-input v-model.trim="formD.aplDate" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申报员姓名" prop="applName">
          <el-input v-model.trim="formD.applName" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申报员身份证号" prop="applicant">
          <el-input v-model.trim="formD.applicant" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申报员联系方式" prop="appltel">
          <el-input v-model.trim="formD.appltel" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="进口国/地区" prop="f1">
          <el-input v-model.trim="formD.f1" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="16">
        <el-form-item label="出口商" prop="exporter">
          <el-input v-model.trim="formD.exporter" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="唛头" prop="mark">
          <el-input v-model.trim="formD.mark" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="16">
        <el-form-item label="收货人" prop="consignee">
          <el-input v-model.trim="formD.consignee" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="特殊条款" prop="goodsSpecClause">
          <el-input v-model.trim="formD.goodsSpecClause" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="启运港" prop="loadPort">
          <el-input v-model.trim="formD.loadPort" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="卸货港" prop="destPort">
          <el-input v-model.trim="formD.destPort" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="运输方式" prop="transMeans">
          <el-input v-model.trim="formD.transMeans" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="运输工具船名／航次" prop="transName">
          <el-input v-model.trim="formD.transName" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="贸易方式" prop="tradeModeCode">
          <el-input v-model.trim="formD.tradeModeCode" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="中转国家／地区" prop="transCountryCode">
          <el-input v-model.trim="formD.transCountryCode" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="转运港" prop="transPort">
          <el-input v-model.trim="formD.transPort" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="目的港" prop="destPort">
          <el-input v-model.trim="formD.destPort" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="申请书备注" prop="note">
          <el-input v-model.trim="formD.note" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="16">
        <el-form-item label="运输细节" prop="transDetails">
          <el-input v-model.trim="formD.transDetails" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="FOB值（美元）" prop="fobValue">
          <el-input v-model.trim="formD.fobValue" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="总金额" prop="totalAmt">
          <el-input v-model.trim="formD.totalAmt" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="货币单位" prop="curr">
          <el-input v-model.trim="formD.curr" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="发票特殊条款" prop="specInvTerms">
          <el-input v-model.trim="formD.specInvTerms" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="价格条款" prop="priceTerms">
          <el-input v-model.trim="formD.priceTerms" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="合同号" prop="contractNo">
          <el-input v-model.trim="formD.contractNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="信用证号" prop="lcNo">
          <el-input v-model.trim="formD.lcNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="第三方发票标志" prop="thirdPartyInvFlag">
          <el-input v-model.trim="formD.thirdPartyInvFlag" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="签发有效日期" prop="chkValidDate">
          <el-date-picker
            v-model.trim="formD.chkValidDate"
            value-format="yyyy-MM-dd"
            autocomplete="on"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcAta/localDataSource'

export default {
  name: 'headForm',
  mixins: [formMixin],
  data () {
    return {
      formD: {
        entmgrNo: '', // 产地证备案号
        aplregNo: '', // 组织机构代码
        etpsName: '', // 公司中文名称
        certNo: '', // 证书号
        invNo: '', // 发票号
        invDate: '', // 发票日期
        intendExpdate: '', // 出运日期
        orgCode: '', // 签证机关
        fetchPlace: '', // 领证机关
        aplAdd: '', // 申请地址
        aplDate: '', // 申请日期
        applName: '', // 申报员姓名
        applicant: '', // 申报员身份证号
        appltel: '', // 申报员联系方式
        f1: '', // 进口国/地区
        exporter: '', // 出口商
        mark: '', // 唛头
        consignee: '', // 收货人
        goodsSpecClause: '', // 特殊条款
        loadPort: '', // 启运港
        unLoadPort: '', // 卸货港
        transMeans: '', // 运输方式
        transName: '', // 运输工具船名／航次
        tradeModeCode: '', // 贸易方式
        transCountryCode: '', // 中转国家／地区
        transPort: '', // 转运港
        destPort: '', // 目的港
        note: '', // 申请书备注
        transDetails: '', // 运输细节
        fobValue: '', // FOB值（美元）
        totalAmt: '', // 总金额
        curr: '', // 货币单位
        specInvTerms: '', // 发票特殊条款
        priceTerms: '', // 价格条款
        contractNo: '', // 合同号
        lcNo: '', // 信用证号
        thirdPartyInvFlag: '', // 第三方发票标志
        chkValidDate: '', // 签发有效日期
      },
      rulesD: {},
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [], // 国别地区
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [], // 币制代码
      },
    }
  },
}
</script>
