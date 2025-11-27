<template>
  <el-form
    ref="vcForm"
    label-width="120px"
    size="mini"
    :model="formD"
    :rules="rulesD"
    :disabled="readonly"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <el-row>
        <el-col :span="6">
          <el-form-item label="业务单据编号" prop="seqNo">
            <el-input v-model.trim="formD.seqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发票编号" prop="invNo">
            <el-input v-model.trim="formD.invNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="报关单编号" prop="entryId">
            <el-autocomplete
              v-model.trim="formD.entryId"
              v-x-enterindex="1"
              clearable
              select-when-unmatched
              value-key="entryId"
              :debounce="300"
              :highlight-first-item="!!formD.entryId"
              :fetch-suggestions="getOptionsEntryId"
              @select="handleChangeEntryId"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单据状态" prop="chkStatus">
            <x-filter-select v-model.trim="formD.chkStatus" disabled :list="localDataSource.chkStatus" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="购方企业名称" prop="buysName">
            <x-filter-select
              v-model.trim="formD.buysName"
              v-x-enterindex="1"
              :list="optionsCopEntForRelation"
              @change="handleChangeBuysName"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="购方税号" prop="buysCodeSccd">
            <el-input v-model.trim="formD.buysCodeSccd" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="购方地址" prop="buysAddr">
            <el-input v-model.trim="formD.buysAddr" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="购方电话" prop="buysTel">
            <el-input v-model.trim="formD.buysTel" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方企业名称" prop="sellsName">
            <x-filter-select
              v-model.trim="formD.sellsName"
              v-x-enterindex="1"
              :list="optionsCopEntForRelation"
              @change="handleChangeSellsName"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方企业税号" prop="sellsCodeSccd">
            <el-input v-model.trim="formD.sellsCodeSccd" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方地址" prop="sellsAddr">
            <el-input v-model.trim="formD.sellsAddr" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方电话" prop="sellsTel">
            <el-input v-model.trim="formD.sellsTel" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合同号" prop="contrNo">
            <el-input v-model.trim="formD.contrNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="监管方式" prop="tradeMode">
            <x-filter-select v-model.trim="formD.tradeMode" disabled :list="optionDataSource.codCusTrade" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="收汇方式" prop="payWay">
            <x-filter-select v-model.trim="formD.payWay" v-x-enterindex="1" :list="optionDataSource.codCusLctype" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="运输工具" prop="trafName">
            <el-input v-model.trim="formD.trafName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发运港" prop="tradePort">
            <x-filter-select v-model.trim="formD.tradePort" disabled :list="optionDataSource.codCusPortlinNew" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="转运港" prop="distinatePort">
            <x-filter-select v-model.trim="formD.distinatePort" disabled :list="optionDataSource.codCusPortlinNew" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="目的港" prop="portCode">
            <x-filter-select v-model.trim="formD.portCode" disabled :list="optionDataSource.codCusPortlinNew" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="开票日期" prop="invDate">
            <el-input v-model.trim="formD.invDate" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="开票人名称" prop="invName">
            <el-input v-model.trim="formD.invName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item label="备注" prop="rmk">
            <el-input v-model.trim="formD.rmk" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import { getCopEntForRelation } from '@/api/common'
import { getEntryList } from '@/api/entry/entry'
import { objectFill } from '@/utils/commonFn'
import validateRules from '@/utils/validateRules'
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/sas/SasInvoice/localDataSource'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: { XFilterSelect, XEnterindexGroup },
  directives: {
    XEnterindex,
  },
  mixins: [formMixin],
  props: {
    isFillAction: Boolean, // 是否为“补填进境日期”操作
  },
  data () {
    return {
      formD: {
        seqNo: '', // 业务单据编号
        invNo: '', // 发票编号
        entryId: '', // 报关单编号
        chkStatus: '', // 单据状态
        buysName: '', // 购方企业名称
        buysCodeSccd: '', // 购方税号
        buysAddr: '', // 购方地址
        buysTel: '', // 购方电话
        sellsName: '', // 销方企业名称
        sellsCodeSccd: '', // 销方企业税号
        sellsAddr: '', // 销方地址
        sellsTel: '', // 销方电话
        contrNo: '', // 合同号
        tradeMode: '', // 监管方式
        payWay: '', // 收汇方式
        trafName: '', // 运输工具
        tradePort: '', // 发运港
        distinatePort: '', // 转运港
        portCode: '', // 目的港
        invDate: '', // 开票日期
        invName: '', // 开票人名称
        rmk: '', // 备注
      },
      rulesD: {
        entryId: validateRules('required'), // 报关单编号
        buysName: validateRules('required'), // 购方企业名称
        sellsName: validateRules('required'), // 销方企业名称
        payWay: validateRules('required'), // 收汇方式
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusLctype: [], // 结汇方式
        codCusTrade: [], // 监管方式,
        codCusPortlinNew: [], // 报关单港口航线,
      },
      optionsCopEntForRelation: [],
    }
  },
  methods: {
    getOptionsEntryId (v, cb) {
      getEntryList({ entryId: v }).then(res => {
        cb(res.data)
      })
    },
    handleChangeEntryId (v) {
      objectFill(
        this.formD,
        objectFill({
          contrNo: '', // 合同号
          tradeMode: '', // 监管方式
          trafName: '', // 运输工具
          tradePort: v.entyPortCode, // 发运港
          distinatePort: '', // 转运港
          portCode: v.despPortCode, // 目的港
        }, v),
      )
    },
    handleChangeBuysName (val, text, option = {}) {
      this.formD.buysName = option.entName
      this.formD.buysCodeSccd = option.tradeCode
      this.formD.buysAddr = option.entAddr
      this.formD.buysTel = option.telCo
    },
    handleChangeSellsName (val, text, option) {
      this.formD.sellsName = option.entName
      this.formD.sellsCodeSccd = option.tradeCode
      this.formD.sellsAddr = option.entAddr
      this.formD.sellsTel = option.telCo
    },
  },
  mounted () {
    // 获取关联企业信息
    getCopEntForRelation().then(res => {
      this.optionsCopEntForRelation = res.data.map(item => {
        return objectFill(
          {
            id: '',
            text: '',
            entName: '',
            tradeCode: '',
            entAddr: '',
            telCo: '',
          },
          item,
          { id: item.entName, text: item.entName },
        )
      })
    })
  },
}
</script>
