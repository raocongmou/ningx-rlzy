<template>
  <el-form ref="vcForm" disabled :model="formD" size="mini" label-width="120px" v-if="formD.seqNo">
    <el-row>
      <el-col :span="6">
        <el-form-item label="业务单据编号" prop="seqNo">
          <el-input v-model.trim="formD.seqNo"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="境外收发货人编码" prop="overseasCCode">
          <el-input v-model.trim="formD.overseasCCode"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="境外收发货人名称" prop="overseasCEname">
          <el-input v-model.trim="formD.overseasCEname"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="境外收发货人电话" prop="overseasCTel">
          <el-input v-model.trim="formD.overseasCTel"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="境外收发货人地址" prop="overseasCDir">
          <el-input v-model.trim="formD.overseasCDir"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="监管方式" prop="supvModecd">
          <x-filter-select v-model="formD.supvModecd" :list="dataSource.supvModecd"></x-filter-select>
        </el-form-item>
      </el-col>
      <!-- <el-col :span="6">
        <el-form-item label="贸易条款" prop="tradeScpe">
          <el-input v-model.trim="formD.tradeScpe"></el-input>
        </el-form-item>
      </el-col> -->
      <el-col :span="12">
        <el-form-item label="是否已推送报关" prop="isSendDec">
          <el-select v-model.trim="formD.isSendDec">
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="推送报关日期" prop="isSendDecDate">
          <el-input v-model.trim="formD.isSendDecDate"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="出货日期" prop="takeDate">
          <el-input v-model.trim="formD.takeDate"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="关务人员" prop="customsOfficer">
          <x-filter-select v-model="formD.customsOfficer" :list="customsOfficerList"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="备注" prop="note">
          <el-input v-model.trim="formD.note"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="销售人员" prop="createBy">
          <x-filter-select v-model="formD.createBy" :list="customsOfficerList"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="费用类型" prop="feeType">
          <el-select v-model.trim="formD.feeType">
            <el-option value="" label="请选择" />
            <el-option value="1" label="整车" />
            <el-option value="2" label="备品备件" />
            <el-option value="3" label="三包" />
            <el-option value="4" label="补料" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
  <el-alert
    v-else
    center
    type="info"
    :closable="false"
    title="没有报关申请单表头信息！"
  >
  </el-alert>
</template>

<script>
import { selectCopDecDclBscBySeqNo } from '@/api/crrc/copDecDclBsc'
import { loadDataSource } from '@/api/redis'
import { getPushDownReviewr } from '@/api/sas/reviews'

export default {
  name: 'copdecdclHeadOut',
  props: {
    seqNo: String
  },
  data () {
    return {
      formD: {
        seqNo: '', // 业务单据编号
        overseasCCode: '', // 境外收发货人编码
        overseasCEname: '', // 境外收发货人名称
        overseasCTel: '', // 境外收发货人电话
        overseasCDir: '', // 境外收发货人地址
        supvModecd: '', // 监管方式
        tradeScpe: '', // 贸易条款
        isSendDec: '', // 是否已推送报关
        isSendDecDate: '', // 推送报关日期
        takeDate: '', // 出货日期
        customsOfficer: '', // 关务人员
        note: '', // 备注
        createBy: '', // 销售人员
        feeType: '' // 费用类型
      },
      dataSourceKey: {
        supvModecd: 'codCusTrade'
      },
      dataSource: {
        supvModecd: []
      },
      customsOfficerList: []
    }
  },
  mounted () {
    this.fetchData()
    loadDataSource(this.dataSourceKey).then(res => {
      this.dataSource = res
    })
  },
  methods: {
    fetchData () {
      if (this.seqNo) {
        selectCopDecDclBscBySeqNo(this.seqNo).then(res => {
          this.formD = res.data || { seqNo: '' }
          this.fetchDataAfter()
        })
      }
    },
    fetchDataAfter () {
      this.$nextTick(function () {
        const params = {
          inputCopNo: this.formD.bizopEtpsno
        }
        getPushDownReviewr(params).then(res => {
          this.customsOfficerList = res.data
        })
      })
    }
  }
}
</script>
