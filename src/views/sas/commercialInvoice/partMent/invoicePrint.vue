<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0">
      <col width="12"/>
      <col width="45"/>
      <col width="12"/>
      <col width="6"/>
      <col width="6"/>
      <tr class="noBorder" height="55" style='height:41.25pt;'>
        <td align="center" height="55" colspan="5" class="print-page-title"><b>COMMERCIAL INVOICE</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td align="right"><b>TO：</b></td>
        <td align="left"><b>{{data.consigneeName}}</b></td>
        <td align="right"><b>INVOICE NO：</b></td>
        <td colspan="2" align="left"><b>{{data.invoiceNo}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="3" align="right"><b>INVOICE DATE：</b></td>
        <td colspan="2" align="left"><b>{{data.invoiceDate}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="3" align="right"><b>S/C NO：</b></td>
        <td colspan="2" align="left"><b>{{data.contractNo}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="3" align="right"><b>S/C DATE：</b></td>
        <td colspan="2" align="left"><b>{{data.contractDate}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="5" align="right">&nbsp;</td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td align="right"><b>FROM：</b></td>
        <td align="left"><b>{{data.departurePlace}}</b></td>
        <td align="right"><b>TO：</b></td>
        <td align="left"><b>{{data.destination}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td align="right"><b>Letter of Credit No：</b></td>
        <td align="left"><b>信用证号</b></td>
        <td align="right"><b>Issued By：</b></td>
        <td align="left"><b>{{data.exporterName}}</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="5" align="right">&nbsp;</td>
      </tr>
      <tr height="41" style='height:30.75pt;'>
        <td align="center"><b>Marks and Numbers</b></td>
        <td align="center" style="word-break: break-all"><b>Number and kind of package</b><br><b>Description of goods</b></td>
        <td align="center"><b>Quantity</b></td>
        <td align="center"><b>Unit Price</b></td>
        <td align="center"><b>Amount</b></td>
      </tr>
      <tr height="41" style='height:30.75pt;' :key="index" v-for="(item, index) in data.goodsList">
        <td align="left">{{item.mark}}</td>
        <td align="left">{{item.goodsName}}</td>
        <td align="center">{{item.quantity}}</td>
        <td align="center">{{item.price}}</td>
        <td align="center">{{item.totalPrice}}</td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="5" align="right">&nbsp;</td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="2" align="right"><b>Total：</b></td>
        <td align="center"><b>{{data.totals}}</b></td>
        <td align="center"><b>&nbsp;</b></td>
        <td align="center"><b>{{data.totalPrice}}</b></td>
      </tr>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'ExgPrintExcel',
  components: {
    PrintPage
  },
  data () {
    return {}
  },
  props: {
    data: {
      type: Object,
      default: () => ({
        invoiceNo: '', // 发票号
        contractNo: '', // 合同号
        consigneeName: '', // 收货商
        exporterName: '', // 出口商
        entryNo: '', // 报关单号
        invoiceDate: '', // 发票日期
        contractDate: '', // 合同日期
        departurePlace: '', // 起始地
        destination: '', // 目的地
        signature: '', // 签章
        totals: '',
        totalPrice: '',
        goodsList: [] // 列表数据
      }),
    },
  },
}
</script>
