<template>
  <table class="print-table" style="width:200mm;font-size: 12pt;font-family: '宋体'" borderthin="true" border="0">
    <colgroup>
      <col width="115"/>
      <col width="180"/>
      <col width="130"/>
      <col width="80"/>
      <col width="120"/>
      <col width="135"/>
    </colgroup>
    <thead>
      <tr style="height: 5mm;"></tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 24pt;"><b>发票</b></td>
      </tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 20pt;font-family:'Times New Roman'">INVOICE</td>
      </tr>
      <tr class="noBorder" style="height:8mm">
        <td colspan="6"></td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td rowspan="2" align="center">商&nbsp;号 <br>Sold to <br>Massers:</td>
        <td rowspan="2" colspan="3">{{headInfo.cneeName}}</td>
        <td align="center">编号<br>No：</td>
        <td>{{headInfo.invoiceNum}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">日期 <br>DATE:</td>
        <td colspan="2">{{headInfo.invoiceDate}}</td>
      </tr>
      <tr class="noBorder" style="height: 12pt"><td colspan="6"></td></tr>
      <tr height="22">
        <td align="center"><b>标记号码</b><br>Mark & No</td>
        <td><b>货物名称、规格型号</b><br>Description</td>
        <td align="center"><b>数量</b><br>Quantity</td>
        <td align="center"><b>单位</b><br>Unit</td>
        <td align="center"><b>单价</b><br>Unit Price</td>
        <td align="center"><b>金额</b><br>Amount</td>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in invoiceGoodsList" :key="index" class="ft12">
        <td align="center">{{item.index}}</td>
        <td>{{item.gName}}</td>
        <td align="center">{{item.gQty}}</td>
        <td align="center">{{item.gUnitName}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td align="center">{{item.tradeCurrName}} {{item.declTotal}}</td>
      </tr>
      <tr>
        <td align="center"><b>合计</b></td>
        <td align="center" colspan="3"><b>{{data.cnytotalMoney}}</b></td>
        <td align="center"><b>TOTAL</b></td>
        <td><b>{{data.tradeCurrName}} {{data.totalMoney}} </b></td>
      </tr>
    </tbody>
  </table>
</template>
<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => {
        return {
          goodsList: [],
          headInfo: {},
          contactGoodsList: [],
          invoiceGoodsList: []
        }
      }
    }
  },
  computed: {
    headInfo: function () {
      return this.data.headInfo || {}
    },
    goodsList: function () {
      return this.data.goodsList
    },
    contractGoodsList: function () {
      return this.data.contactGoodsList
    },
    invoiceGoodsList: function () {
      return this.data.invoiceGoodsList
    }
  },
  data () {
    return {}
  },
  mounted () {
  }
}
</script>
