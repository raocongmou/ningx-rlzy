<template>
  <print-page ref="printPage">
    <table class="print-table" style="font-size: 12pt;" borderthin="true" border="0">
      <col width="33%"/>
      <col width="33%"/>
      <col width="33%"/>
      <tr class="noBorder" height="69" style='height:40pt;'>
        <td align="center" colspan="3" style="font-family: '黑体';font-size: 20pt;"><b>出口发票</b></td>
      </tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td>购货单位：{{infoData.sasDocDechead.overseasCEname}}</td>
        <td>合同号：{{infoData.sasDocDechead.putrecNo}}</td>
        <td>发票号：{{infoData.sasDocDechead.decDocNo}}</td>
      </tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td>地址：{{infoData.sasDocDechead.overseasDr || ''}}</td>
        <td>贸易方式：{{infoData.sasDocDechead.supvModeNm}}</td>
        <td>日期：{{$utils.dateFormat(Date.now(),'yyyy/m/d')}}</td>
      </tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td>电话号码：</td>
        <td>收汇方式：先出后结</td>
        <td>目的地：{{infoData.sasDocDechead.tradeCountryNm}}</td>
      </tr>
    </table>
    <table class="print-table" style="margin-top: 10pt;border-top: 1px solid #000;">
      <col width="20"/>
      <col width="220"/>
      <col width="50"/>
      <col width="50"/>
      <col width="50"/>
      <col width="70"/>
      <col width="50"/>
      <tr height="22" class="ft12">
        <td align="center"><b>报关单序号</b></td>
        <td align="center"><b>备案序号</b></td>
        <td><b>商品名称</b></td>
        <td align="center"><b>数量</b></td>
        <td align="center"><b>单位</b></td>
        <td align="center"><b>单价</b></td>
        <td align="center"><b>总金额</b></td>
        <td align="center"><b>币制</b></td>
      </tr>
      <tr v-for="(item, index) in infoData.decList" :key="index" class="ft12">
        <td align="center">{{item.itemNo}}</td>
        <td align="center">{{item.gNo}}</td>
        <td align="center">{{item.gdsNm}}</td>
        <td align="center">{{item.qty}}</td>
        <td align="center">{{item.dclUnitNm}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td align="center">{{item.declTotal}}</td>
        <td align="center">美元</td>
      </tr>
      <tr class="ft12">
        <td align="center">&nbsp;</td>
        <td>合计</td>
        <td align="center">{{infoData.totalQty}}</td>
        <td align="center">&nbsp;</td>
        <td align="center">&nbsp;</td>
        <td align="center">{{infoData.totalAmt}}</td>
        <td align="center">美元</td>
      </tr>
      <tr class="noBorder" style="height: 10pt;"><td colspan="8"></td></tr>
      <tr class="noBorder ft12" style="height: 20pt;"><td colspan="8">销售单位：{{infoData.sasDocDechead.copName}}</td></tr>
      <tr class="noBorder ft12" style="height: 20pt;"><td colspan="8">地   址：{{infoData.sasDocDechead.entAddr}}</td></tr>
      <tr class="noBorder ft12" style="height: 20pt;"><td colspan="8">电话号码：{{infoData.sasDocDechead.telCo}}</td></tr>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'ExportBillPrint',
  components: {
    PrintPage
  },
  data () {
    return {
      infoData: {
        sasDocDechead: {
          copName: '',
          entAddr: '',
          telCo: '',
          decDocNo: '',
          tradeCountryNm: '',
          supvModeNm: '',
          overseasDr: '',
          putrecNo: '',
          overseasCEname: '',
        },
        decList: [],
        totalAmt: '',
        totalQty: ''
      }
    }
  },
  props: {
    oid: {
      type: String,
      default: ''
    },
  },
}
</script>
<style>
 .aa {
   font-family: '黑体'
 }
</style>
