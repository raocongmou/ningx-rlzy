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
    <x-enterindex-group>
      <el-row>
        <el-col :span="8">
          <el-form-item label="单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="ATA单证册号" prop="ataNo">
            <el-input v-model.trim="formD.ataNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出境单证册有效期" prop="validUntil">
            <el-date-picker v-model.trim="formD.validUntil" v-x-enterindex="1" value-format="yyyy-MM-dd HH:mm:ss" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申请单位" prop="appDepart">
            <el-input v-model.trim="formD.appDepart" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请时间" prop="appDate">
            <el-date-picker v-model.trim="formD.appDate" v-x-enterindex="1" value-format="yyyy-MM-dd HH:mm:ss" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请事由" prop="appReason">
            <el-input v-model.trim="formD.appReason" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申请内容" prop="appCont">
            <x-filter-select
              v-model.trim="formD.appCont"
              v-x-enterindex="1"
              :list="localDataSource.appCont"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="期限（个月）" prop="appLimit">
            <el-input v-model.trim="formD.appLimit" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收益人（收款人）" prop="payee">
            <el-input v-model.trim="formD.payee" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="收益人联系电话" prop="phone">
            <el-input v-model.trim="formD.phone" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合同总价" prop="conTotal">
            <el-input v-model.trim="formD.conTotal" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请金额" prop="appMoney">
            <el-input v-model.trim="formD.appMoney" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="对应的合同号" prop="conNo">
            <el-input v-model.trim="formD.conNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目资金来源" prop="conCash">
            <el-input v-model.trim="formD.conCash" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="对应的合同条款" prop="conCont">
            <el-input v-model.trim="formD.conCont" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="备注" prop="notes">
            <el-input v-model.trim="formD.notes" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="业务部门经办人" prop="depOperator">
            <el-input v-model.trim="formD.depOperator" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="经办人联系电话" prop="depPhone">
            <el-input v-model.trim="formD.depPhone" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="保函编号" prop="letNo">
            <el-input v-model.trim="formD.letNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="担保银行" prop="assBank">
            <el-input v-model.trim="formD.assBank" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出境日期" prop="outDate">
            <el-input v-model.trim="formD.outDate" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="预计返回日期" prop="preBackDate">
            <el-input v-model.trim="formD.preBackDate" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="延期日期" prop="dlyDate">
            <el-input v-model.trim="formD.dlyDate" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="返回日期" prop="backDate">
            <el-input v-model.trim="formD.backDate" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="录入日期" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入人" prop="createName">
            <el-input v-model.trim="formD.createName" disabled></el-input>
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
import localDataSource from '@/views/zcAta/localDataSource'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: { XFilterSelect, XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  data () {
    return {
      formD: {
        dataNo: '', // 单据编号
        ataNo: '', // ATA单证册号
        validUntil: '', // 出境单证册有效期
        appDepart: '', // 申请单位
        appDate: '', // 申请时间
        appReason: '', // 申请事由
        appCont: '', // 申请内容
        appLimit: '', // 期限（个月）
        payee: '', // 收益人（收款人）
        phone: '', // 收益人联系电话
        conTotal: '', // 合同总价
        appMoney: '', // 申请金额
        conNo: '', // 对应的合同号
        conCash: '', // 项目资金来源
        conCont: '', // 对应的合同条款
        notes: '', // 备注
        depOperator: '', // 业务部门经办人
        depPhone: '', // 经办人联系电话
        letNo: '', // 保函编号
        assBank: '', // 担保银行
        outDate: '', // 出境日期
        preBackDate: '', // 预计返回日期
        dlyDate: '', // 延期日期
        backDate: '', // 返回日期
        createTime: '', // 录入日期
        createName: '' // 录入人
      },
      rulesD: {
        appDepart: validateRules('required'), // 申请单位
        appDate: validateRules('required'), // 申请时间
        appReason: validateRules('required'), // 申请事由
        appCont: validateRules('required'), // 申请内容
        appLimit: validateRules('required'), // 期限（个月）
        payee: validateRules('required'), // 收益人（收款人）
        phone: validateRules('required'), // 收益人联系电话
        conTotal: validateRules('required'), // 合同总价
        appMoney: validateRules('required') // 申请金额
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [], // 国别地区
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  }
}
</script>
