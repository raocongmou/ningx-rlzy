<template>
  <print-page ref="printPage">
    <table class="print-table" style="font-size: 12pt;" borderthin="true" border="0">
      <col width="33%"/>
      <col width="33%"/>
      <col width="33%"/>
      <tr class="noBorder" height="69" style='height:20pt;'>
        <td align="center" colspan="3" style="font-family: '宋体';font-size: 14pt;"><b>NANGUANG LOGISTICS (HK) CO.,LTD</b></td>
      </tr>
      <tr class="noBorder" style='height:20pt;'>
        <td align="center" colspan="3" style="font-family: '宋体';font-size: 14pt;"><b>南光物流（香港）有限公司</b></td>
      </tr>
      <tr class="noBorder" style='height:20pt;'>
        <td align="center" colspan="3" style="font-family: '宋体';font-size: 14pt;letter-spacing: 1mm;"><b>发 票</b></td>
      </tr>
      <tr style="height:5mm;"></tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td colspan="2"><span class="label-span" style="width: 17mm;">Sold To：</span><span style="width: 70mm;" class="line-span">{{infoData.sasDocDechead.copName}}</span></td>
        <td align="right">PL#：{{infoData.sasDocDechead.decDocNo}}</td>
      </tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td colspan="3"><span class="label-span" style="width: 17mm;">Address：</span><span style="width: 70mm;" class="line-span">{{infoData.sasDocDechead.entAddr}}</span></td>
      </tr>
      <tr class="noBorder ft12" style='height:20pt;'>
        <td colspan="2"><span class="label-span" style="width: 17mm;">Tel：</span><span style="width: 70mm;" class="line-span">{{infoData.sasDocDechead.telCo}}</span></td>
        <td align="right">DATE：{{$utils.dateFormat(Date.now(),'yyyy/m/d')}}</td>
      </tr>
    </table>
    <table class="print-table" style="margin-top: 10pt;border-top: 1px solid #000;">
      <col width="50"/>
      <col width="100"/>
      <col width="50"/>
      <col width="50"/>
      <col width="50"/>
      <col width="65"/>
      <tr height="22" class="ft12">
        <td align="center"><b>报关单序号</b></td>
        <td align="center"><b>备案序号</b></td>
        <td align="center"><b>商品名称</b></td>
        <td align="center"><b>数量</b></td>
        <td align="center"><b>单位</b></td>
        <td align="center"><b>单价（美元）</b></td>
        <td align="center"><b>CIF总价（美元）</b></td>
      </tr>
      <tr v-for="(item, index) in infoData.decList" :key="index" class="ft12">
        <td align="center">{{item.itemNo}}</td>
        <td align="center">{{item.gNo}}</td>
        <td align="center">{{item.gdsNm}}</td>
        <td align="center">{{item.qty}}</td>
        <td align="center">{{item.dclUnitNm}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td align="center">{{item.declTotal}}</td>
      </tr>
      <tr class="ft12">
        <td align="center">合计CIF 美元：</td>
        <td align="center" colspan="4">&nbsp;</td>
        <td align="center">{{infoData.totalAmt}}</td>
      </tr>
      <tr class="noBorder ft12 " style="height: 10pt;"><td colspan="6"></td></tr>
      <tr class="noBorder" style="height: 10pt;"><td colspan="6"><span style="width: 80mm;" class="line-span">For and on behalf of</span></td></tr>
      <tr class="noBorder ft12" style="height: 20pt;"><td colspan="6"><span style="width: 80mm;">NANGUANG LOGISTICS (HK) CO.,LTD</span></td></tr>
      <tr class="noBorder ft12 " style="height: 10pt;"><td colspan="6"></td></tr>
      <tr class="noBorder ft12" style="height: 20pt;"><td colspan="6"><span style="border-top: 1px solid #333;display:inline-block;width: 80mm;text-align: center">Authorized Signature</span></td></tr>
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
      // infoData: {
      //   sasDocDechead: {
      //     copName: '',
      //     entAddr: '',
      //     telCo: '',
      //     decDocNo: '',
      //     tradeCountryNm: '',
      //     supvModeNm: '',
      //     overseasDr: '',
      //     putrecNo: '',
      //     overseasCEname: '',
      //   },
      //   decList: [],
      //   totalAmt: '',
      //   totalQty: ''
      // }
    }
  },
  props: {
    oid: {
      type: String,
      default: ''
    },
    infoData: {
      type: Object
    }
  }
}
</script>
<style>
 .aa {
   font-family: '黑体'
 }
</style>
