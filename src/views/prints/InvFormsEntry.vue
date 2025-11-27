<template>
  <div class="print-page">
    <div class="lodop-print-page__body">
      <table class="print-table print-page-table print-table--horizontal" border="1px" cellpadding="0" cellspacing="0">
        <tr class="noBorder"><td colspan="17"><h1 class="print-page-title">核注清单</h1></td></tr>
        <tr>
          <td colspan="10">预录入统一编号：<span class="text-val">{{inv.invtPreentNo}}</span></td>
          <td colspan="7">打印日期：<span class="text-val">{{inv.printDate}}</span></td>
        </tr>
        <tr>
          <td colspan="5">经营企业代码：<span class="text-val">{{inv.bizopEtpsno}}</span></td>
          <td colspan="5">经营企业社会信用代码：<span class="text-val">{{inv.bizopEtpsSccd}}</span></td>
          <td colspan="7">经营企业名称：<span class="text-val">{{inv.bizopEtpsNm}}</span></td>
        </tr>
        <tr>
          <td colspan="5">加工企业代码：<span class="text-val">{{inv.rcvgdEtpsno}}</span></td>
          <td colspan="5">加工企业社会信用代码：<span class="text-val">{{inv.rvsngdEtpsSccd}}</span></td>
          <td colspan="7">加工企业名称：<span class="text-val">{{inv.rcvgdEtpsNm}}</span></td>
        </tr>
        <tr>
          <td colspan="5">申报单位代码：<span class="text-val">{{inv.dclEtpsno}}</span></td>
          <td colspan="5">申报单位社会信用代码：<span class="text-val">{{inv.dclEtpsSccd}}</span></td>
          <td colspan="7">申报单位名称：<span class="text-val">{{inv.dclEtpsNm}}</span></td>
        </tr>
        <tr>
          <td colspan="5">企业内部编号：<span class="text-val">{{inv.etpsInnerInvtNo}}</span></td>
          <td colspan="5">录入日期：<span class="text-val">{{inv.decTime}}</span></td>
          <td colspan="7">清单申报日期：<span class="text-val">{{inv.invtDclTime}}</span></td>
        </tr>
        <tr>
          <td colspan="5">料件、成品标志：<span class="text-val">{{inv.mtpckEndprdMarkcd}}</span></td>
          <td colspan="5">监管方式：<span class="text-val">{{inv.supvModecd}}</span></td>
          <td colspan="7">运输方式：<span class="text-val">{{inv.trspModecd}}</span></td>
        </tr>
        <tr>
          <td colspan="5">进(出)口口岸：<span class="text-val">{{inv.impexpPortcd}}</span></td>
          <td colspan="5">申报地口岸：<span class="text-val">{{inv.dclPlcCuscd}}</span></td>
          <td colspan="7">核扣标志：<span class="text-val">{{inv.vrfdedMarkcd}}</span></td>
        </tr>
        <tr>
          <td colspan="5">清单进出卡口状态：<span class="text-val">{{inv.invtIochkptStucd}}</span></td>
          <td colspan="5">申请表编号：<span class="text-val">{{inv.applyNo}}</span></td>
          <td colspan="7">流转类型：<span class="text-val">{{inv.listType}}</span></td>
        </tr>
        <tr>
          <td colspan="5">录入单位代码：<span class="text-val">{{inv.inputCopNo}}</span></td>
          <td colspan="5">录入单位社会信用代码：<span class="text-val">{{inv.inputEtpsSccd}}</span></td>
          <td colspan="7">录入单位名称：<span class="text-val">{{inv.inputCopName}}</span></td>
        </tr>
        <tr>
          <td colspan="5">报关标志：<span class="text-val">{{inv.dclcusFlag}}</span></td>
          <td colspan="5">报关类型：<span class="text-val">{{inv.dclcusTypeNm}}</span></td>
          <td colspan="7">报关单类型：<span class="text-val">{{inv.decType}}</span></td>
        </tr>
        <tr>
          <td colspan="5">对应报关单编号：<span class="text-val">{{inv.entryNo}}</span></td>
          <td colspan="5">对应报关单申报单位编码：<span class="text-val">{{inv.corrEntryDclEtpsno}}</span></td>
          <td colspan="7">对应报关单申报单位名称：<span class="text-val">{{inv.corrEntryDclEtpsNm}}</span></td>
        </tr>
        <tr>
          <td colspan="10">对应报关单申报单位社会信用代码：<span class="text-val">{{inv.corrEntryDclEtpsSccd}}</span></td>
          <td colspan="7">清单类型：<span class="text-val">{{inv.bondInvtTypecd}}</span></td>
        </tr>
        <tr>
          <td colspan="5">关联报关单编号：<span class="text-val">{{inv.rltEntryNo}}</span></td>
          <td colspan="5">关联清单编号：<span class="text-val">{{inv.rltInvtNo}}</span></td>
          <td colspan="7" >关联手(账)册备案号：<span class="text-val">{{inv.rltPutrecNo}}</span></td>
        </tr>
        <tr>
          <td colspan="5">关联报关单收发货人代码：<span class="text-val">{{inv.rltEntryBizopEtpsno}}</span></td>
          <td colspan="5">收发货人名称：<span class="text-val">{{inv.rltEntryBizopEtpsNm}}</span></td>
          <td colspan="7" >社会信用代码：<span class="text-val">{{inv.rltEntryBizopEtpsSccd}}</span></td>
        </tr>
        <tr>
          <td colspan="5">关联报关单生产销售(消费使用)：<span class="text-val">{{inv.rltEntryRcvgdEtpsno}}</span></td>
          <td colspan="5">单位名称：<span class="text-val">{{inv.rltEntryRcvgdEtpsNm}}</span></td>
          <td colspan="7" >社会信用代码：<span class="text-val">{{inv.rltEntryRvsngdEtpsSccd}}</span></td>
        </tr>
        <tr>
          <td colspan="5">关联报关单申报单位代码：<span class="text-val">{{inv.rltEntryDclEtpsno}}</span></td>
          <td colspan="5">申报单位名称：<span class="text-val">{{inv.rltEntryDclEtpsNm}}</span></td>
          <td colspan="7">社会信用代码：<span class="text-val">{{inv.rltEntryDclEtpsSccd}}</span></td>
        </tr>
        <tr>
          <td colspan="17">报关单申报日期：<span class="text-val">{{inv.entryDclTime}}</span></td>
        </tr>
        <tr>
          <td colspan="17">备注：<span class="text-val">{{inv.rmk}}</span></td>
        </tr>
        <tr class="noBorder noPadding">
          <td colspan="17" style="height: 2mm;"></td>
        </tr>
        <tr class="bold-tr">
          <td align="center" colspan="17">表体</td>
        </tr>
        <tr class="center-tr bold-tr noPadding table-tr">
          <td colspan="17">
            <div class="table-div">
              <span class="td em3">商品序号</span><span class="td em3">备案序号</span><span class="td em5">商品编码</span>
              <span class="td" style="width: 10%">商品名称</span><span style="width: 14.4%" class="td">规格型号</span><span class="td em4">产销国(地区)</span>
              <span class="td em3">申报单价</span><span class="td em3">申报总价</span><span class="td em3">币制</span>
              <span class="td em3">申报数量</span><span class="td em3">申报单位</span><span class="td em3">法定单位</span>
              <span class="td em3">法定数量</span><span class="td em4">法定第二单位</span><span class="td em4">法定第二数量</span>
              <span class="td em3">征免方式</span><span class="td em3">单耗版本号</span>
            </div>
          </td>
        </tr>
        <tr class="noPadding table-tr" v-for="(item, index) in invList" :key="index">
          <td colspan="17">
            <div class="table-div">
              <span class="td em3" align="center">{{item.gdsSeqno}}</span>
              <span class="td em3" align="center">{{item.putrecSeqno}}</span>
              <span class="td em5" align="center">{{item.gdecd}}</span>
              <span class="td" style="width: 10%">{{item.gdsNm}}</span>
              <span class="td" style="width: 14.4%" align="center">{{item.gdsSpcfModelDesc}}</span>
              <span class="td em4">{{item.natNm}}</span>
              <span class="td em3" align="center">{{item.dclUprcAmt}}</span>
              <span class="td em3" align="center">{{item.dclTotalAmt}}</span>
              <span class="td em3" align="center">{{item.dclCurrNm}}</span>
              <span class="td em3" align="center">{{item.dclQty}}</span>
              <span class="td em3" align="center">{{item.dclUnitNm}}</span>
              <span class="td em3" align="center">{{item.lawfUnitNm}}</span>
              <span class="td em3" align="center">{{item.lawfQty}}</span>
              <span class="td em4" align="center">{{item.secdLawfUnitNm}}</span>
              <span class="td em4" align="center">{{item.secdLawfQty}}</span>
              <span class="td em3" align="center">{{item.lvyrlfModeNm}}</span>
              <span class="td em3" align="center">{{item.ucnsVerno}}</span>
            </div>
          </td>
        </tr>
        <tr class="noBorder noPadding">
          <td colspan="17" style="height: 2mm;"></td>
        </tr>
        <tr class="bold-tr">
          <td colspan="17" align="center">报关单草稿</td>
        </tr>
        <tr class="center-tr bold-tr noPadding table-tr">
          <td colspan="17">
            <div class="table-div">
              <span class="td em5">统一编号</span>
              <span class="td em4">商品序号</span>
              <span class="td em5">商品编码</span>
              <span class="td" style="width: 16%">商品名称</span>
              <span class="td" style="width: 20%">规格型号</span>
              <span class="td em5">申报数量</span>
              <span class="td em5">申报单价</span>
              <span class="td em5">申报币制</span>
              <span class="td em5">计量单位</span>
              <span class="td em5">国别代码</span>
            </div>
          </td>
        </tr>
        <tr class="noPadding table-tr" v-for="(item, index) in decList" :key="index">
          <td colspan="17">
            <div class="table-div">
              <span class="td em5">{{item.realSeqNo}}</span>
              <span class="td em4">{{item.itemNo}}</span>
              <span class="td em5">{{item.gdecd}}</span>
              <span class="td em5" style="width: 16%">{{item.gdsNm}}</span>
              <span class="td em5" style="width: 20%">{{item.gdsSpcfModelDesc}}</span>
              <span class="td em5">{{item.qty}}</span>
              <span class="td em5">{{item.declPrice}}</span>
              <span class="td em5">{{item.dclCurrNm}}</span>
              <span class="td em5">{{item.dclUnitNm}}</span>
              <span class="td em5">{{item.originCountryNm}}</span>
            </div>
          </td>
        </tr>
      </table>
    </div>
  </div>
</template>
<script>
// import PrintPage from './components/PrintPage'
import { exportPrint } from '@/api/sas/docInvList'

export default {
  name: 'InvFormsEntry',
  components: {
    // PrintPage,
  },
  props: {
    dataId: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      inv: {}, // 表头
      invList: [], // 表体
      decList: [], // 报关单草稿
    }
  },
  watch: {
    dataId () {
      this.fetchData()
    },
  },
  methods: {
    fetchData () {
      if (this.dataId) {
        exportPrint(this.dataId).then(res => {
          if (res.data) {
            this.inv = res.data.inv
            this.invList = res.data.invList
            this.decList = res.data.decList
          }
        })
      }
    },
  },
  created () {
    this.fetchData()
  },
}
</script>
<style scoped>
  td {
    vertical-align:middle;
    color:#000;
    font-size:12.0pt;
    font-weight:400;
    font-style:normal;
    font-size: 7.5pt;
    padding: 5px;
    text-decoration:none;
    border:none;
  }
  .text-val {
    padding-left: 5px;
    color: #666;
  }
</style>
