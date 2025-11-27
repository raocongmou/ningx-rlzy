<template>
  <el-form ref="vcForm" :model="formD" size="mini" label-width="200px" disabled v-if="formD.seqNo">
    <el-row>
      <el-col :span="8">
        <el-form-item label="业务单据编号" prop="seqNo">
          <el-input v-model.trim="formD.seqNo"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="计划到货日期" prop="arriveDate">
          <el-input v-model.trim="formD.arriveDate"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="关务人员" prop="customsOfficer">
          <x-filter-select v-model="formD.customsOfficer" :list="customsOfficerList"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="监管方式" prop="supvModecd">
          <x-filter-select v-model="formD.supvModecd" :list="dataSource.supvModecd"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="贸易条款" prop="tradeScpe">
          <el-input v-model.trim="formD.tradeScpe"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="地址" prop="address">
          <el-input v-model.trim="formD.address"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="预计到港日期" prop="portDate">
          <el-input v-model.trim="formD.portDate"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="运抵国内港口" prop="portCode">
          <x-filter-select v-model="formD.portCode" :list="dataSource.portCode"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="启运国" prop="tradePort">
          <x-filter-select v-model="formD.tradePort" :list="dataSource.tradePort"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="运输方式" prop="transportModel">
          <x-filter-select v-model="formD.transportModel" :list="dataSource.transportModel"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否有合同外运输要求" prop="isTradeOut">
          <el-select v-model.trim="formD.isTradeOut">
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否有合同外运输要求说明" prop="isTradeOutNote">
          <el-select v-model.trim="formD.isTradeOutNote">
            <el-option value=""></el-option>
            <el-option value="专车运输" />
            <el-option value="空运运输" />
            <el-option value="铁路运输" />
            <el-option value="运至XX基地" />
            <el-option value="其他" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="境外收发货人编码" prop="overseasCCode">
          <el-input v-model.trim="formD.overseasCCode"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否办理合同外运输申请单" prop="isTradeReq">
          <el-select v-model.trim="formD.isTradeReq">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否办理合同外运输申请单说明" prop="isTradeReqNote">
          <el-input v-model.trim="formD.isTradeReqNote"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="境外收发货人名称" prop="overseasCEname">
          <el-input v-model.trim="formD.overseasCEname"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否存在特许权使用费" prop="promiseitmes1">
          <el-select v-model.trim="formD.promiseitmes1">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="特许权使用费说明" prop="promiseitmes1Note">
          <el-input v-model.trim="formD.promiseitmes1Note"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="境外收发货人电话" prop="overseasCTel">
          <el-input v-model.trim="formD.overseasCTel"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否存在特殊关系" prop="promiseitmes2">
          <el-select v-model.trim="formD.promiseitmes2">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否存在特殊关系说明" prop="promiseitmes2Note">
          <el-select v-model.trim="formD.promiseitmes2Note">
            <el-option value="通过中车株机欧洲平台采购，中车欧洲是株机公司一级子公司" />
            <el-option value="通过中车香港平台采购，中车香港与株机公司同属中车一级子公司" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="境外收发货人地址" prop="overseasCDir">
          <el-input v-model.trim="formD.overseasCDir"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否存在价格影响" prop="promiseitmes3">
          <el-select v-model.trim="formD.promiseitmes3">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否存在价格影响说明" prop="promiseitmes3Note">
          <el-select v-model.trim="formD.promiseitmes3Note">
            <el-option value="中车株机欧洲向株机公司收取服务费" />
            <el-option value="中车香港向株机收取服务费" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="送货地址" prop="sendAddress">
          <el-input v-model.trim="formD.sendAddress"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否与EAS系统订单进行匹配" prop="isEasPo">
          <el-select v-model.trim="formD.isEasPo">
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="与EAS系统订单不匹配说明" prop="isEasPoNote">
          <el-select v-model.trim="formD.isEasPoNote">
            <el-option value="" />
            <el-option value="成套报关" />
            <el-option value="临时物资编码" />
            <el-option value="其它" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="是否上门提货" prop="isTake">
          <el-select v-model.trim="formD.isTake">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="提货地址" prop="takeDir">
          <el-select v-model.trim="formD.takeDir">
            <el-option value="" />
            <el-option value="成套报关" />
            <el-option value="临时物资编码" />
            <el-option value="其它" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="提货联系人" prop="takeUser">
          <el-input v-model.trim="formD.takeUser"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="联系方式" prop="takeTel">
          <el-input v-model.trim="formD.takeTel"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="联系人邮箱" prop="takeMail">
          <el-input v-model.trim="formD.takeMail"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="提货日期" prop="takeDateBegin">
          <el-input v-model.trim="formD.takeDateBegin"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="是否共用提单" prop="isShareBill">
          <el-select v-model.trim="formD.isShareBill">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="16">
        <el-form-item label="备注" prop="note">
          <el-input v-model.trim="formD.note"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <el-form-item label="采购人员" prop="createBy">
          <x-filter-select v-model="formD.createBy" :list="customsOfficerList"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否已推送报关" prop="isSendDec">
          <el-select v-model.trim="formD.isSendDec">
            <el-option value="" label="" />
            <el-option value="N" label="否" />
            <el-option value="Y" label="是" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="推送报关日期" prop="isSendDecDate">
          <el-input v-model.trim="formD.isSendDecDate"></el-input>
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
  name: 'copdecdclHeadIn',
  props: {
    seqNo: String
  },
  data () {
    return {
      formD: {
        seqNo: '', // 业务单据编号
        arriveDate: '', // 计划到货日期
        customsOfficer: '', // 关务人员
        supvModecd: '', // 监管方式
        tradeScpe: '', // 贸易条款
        address: '', // 地址
        portDate: '', // 预计到港日期
        portCode: '', // 运抵国内港口
        tradePort: '', // 启运国
        transportModel: '', // 运输方式
        isTradeOut: '', // 是否有合同外运输要求
        isTradeOutNote: '', // 是否有合同外运输要求说明
        overseasCCode: '', // 境外收发货人编码
        isTradeReq: '', // 是否办理合同外运输申请单
        isTradeReqNote: '', // 是否办理合同外运输申请单说明
        overseasCEname: '', // 境外收发货人名称
        promiseitmes1: '', // 是否存在特许权使用费
        promiseitmes1Note: '', // 特许权使用费说明
        overseasCTel: '', // 境外收发货人电话
        promiseitmes2: '', // 是否存在特殊关系
        promiseitmes2Note: '', // 是否存在特殊关系说明
        overseasCDir: '', // 境外收发货人地址
        promiseitmes3: '', // 是否存在价格影响
        promiseitmes3Note: '', // 是否存在价格影响说明
        sendAddress: '', // 送货地址
        isEasPo: '', // 是否与EAS系统订单进行匹配
        isEasPoNote: '', // 与EAS系统订单不匹配说明
        isTake: '', // 是否上门提货
        takeDir: '', // 提货地址
        takeUser: '', // 提货联系人
        takeTel: '', // 联系方式
        takeMail: '', // 联系人邮箱
        takeDateBegin: '', // 提货日期
        isShareBill: '', // 是否共用提单
        note: '', // 备注
        createBy: '', // 采购人员
        isSendDec: '', // 是否已推送报关
        isSendDecDate: '' // 推送报关日期
      },
      dataSourceKey: {
        supvModecd: 'codCusTrade',
        transportModel: 'codCusTransf',
        tradePort: 'codCusCountry',
        portCode: 'codCusPortlinNew'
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
