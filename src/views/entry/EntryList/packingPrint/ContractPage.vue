<template>
  <table class="print-table" style="width:200mm;font-size: 12pt;font-family: '宋体'" borderthin="true" border="0">
    <col width="55"/>
    <col width="80"/>
    <col width="40"/>
    <col width="50"/>
    <col width="55"/>
    <col width="60"/>
    <thead>
      <tr style="height: 5mm;"></tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 24pt;"><b>合同</b></td>
      </tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 20pt;font-family:'Microsoft YaHei'">CONTRACT</td>
        <!-- <td align="center" colspan="6" style="font-size: 20pt;font-family:'Times New Roman'">CONTRACT</td> -->
      </tr>
      <tr class="noBorder" style="height:8mm">
        <td colspan="6"></td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>卖&nbsp;&nbsp;方<br>Sellers：</td>
        <td colspan="5">{{headInfo.cnorName}}</td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>地&nbsp;&nbsp;址<br>Address：</td>
        <td colspan="5">{{headInfo.cnorAddr}}</td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>电&nbsp;&nbsp;话<br>TEL：</td>
        <td colspan="3">{{headInfo.cnorTel}}</td>
        <td>合同号码<br>Contract No：</td>
        <td>{{headInfo.contrNo}}</td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>买&nbsp;&nbsp;方<br>Buyers：</td>
        <td colspan="3">{{headInfo.cneeName}}</td>
        <td>日&nbsp;&nbsp;期<br>Date：</td>
        <td>{{headInfo.contrDate}}</td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>地&nbsp;&nbsp;址<br>Address：</td>
        <td colspan="3">{{headInfo.cneeAddr}}</td>
        <td>签约地点<br>Singed at：</td>
        <td>{{headInfo.signPlace}}</td>
      </tr>
      <tr class="noBorder ft12" style="height:10mm">
        <td>电&nbsp;&nbsp;话<br>TEL：</td>
        <td colspan="5">{{headInfo.cneeTel}}</td>
      </tr>
      <tr class="noBorder ft12">
        <td colspan="6" style="font-size: 10pt;">经买卖双方确认根据下列条款订立本合同</td>
      </tr>
      <tr class="noBorder ft12">
        <td colspan="6" style="font-size: 10pt;font-family:'Microsoft YaHei'">This contract is made out by the Selers and Buyers as per the following terms and conditions mutuilly confirmed:</td>
        <!-- <td colspan="6" style="font-size: 10pt;font-family:'Times New Roman'">This contract is made out by the Selers and Buyers as per the following terms and conditions mutuilly confirmed:</td> -->
      </tr>
      <tr height="22" class="ft12">
        <td colspan="2" align="center"><b>(1)货物名称及规格</b><br>Name of commodity </td>
        <td align="center"><b>(2)数量</b><br>Quantity</td>
        <td align="center"><b>(3)单位</b><br>Unit</td>
        <td align="center"><b>(4)单价</b><br>Unit Price</td>
        <td align="center"><b>(5)金额</b><br>Amount</td>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in contractGoodsList" :key="index" class="ft12">
        <td colspan="2" align="center">{{item.gName}}<br>{{item.gModel}}</td>
        <td align="center">{{item.gQty}}</td>
        <td align="center">{{item.gUnitName}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td align="center">{{item.dclCur}} {{item.declTotal}}</td>
      </tr>
      <tr class="noBorder" style="height: 10pt;">
        <td colspan="6"></td>
      </tr>
      <tr class="noBorder">
        <td colspan="4" style="font-size: 10pt;">数量及总值允许有2%的增减。<br><span style="font-family:'Times New Roman'">2% more or less both in amount and quantity allowed.</span></td>
        <td><b>总值<br>Total Amount:</b></td>
        <td>{{data.tradeCurrName}} &nbsp;{{data.totalMoney}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="2">(6)合同总值（大写）<br>Total Value in Word: </td>
        <td colspan="4"><b>总计{{data.tradeCurrName}}</b>&nbsp;{{data.cnytotalMoney}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="2">(7)包装及唛头<br>Packing and shipping Marks: </td>
        <td colspan="1">{{headInfo.wrapTypeName}}</td>
        <td colspan="3">{{data.totalMoney}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="2">(8)装运期<br>Time of Shipment:  </td>
        <td colspan="4"></td>
      </tr>
      <tr class="noBorder">
        <td colspan="2">(9)装运口岸和目的地</td>
        <td colspan="4">{{headInfo.tradeCountryName}}至{{headInfo.entyPortCodeName}}准许分批与转船。</td>
      </tr>
      <tr class="noBorder" style="font-size: 10pt;">
        <td align="center" colspan="6" style="font-size: 10pt;font-family:'Times New Roman'">Loading Port & Destination:From      --      with transhipment and partial ship ments allowed</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="6" style="font-size: 10pt;">
          (10)保险：由卖方按发票全部金额110%投保至为止的险。按中国海洋运输保险条款为理。<br>
          <span style="font-family:'Times New Roman'">Insurance:To be effeetted by Seller for 110% of full invoice value covering   up  to only,subject to C.I.C.</span>
        </td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="2">(11)付款条件<br>Terms of Payment</td>
        <td colspan="4">在货物{{headInfo.ieFlag=='I'?'进':'出'}}口之日90天内付款 </td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td colspan="2">(12)成交方式：{{headInfo.transModeName}}</td>
      </tr>
      <tr class="noBorder" style="height: 36pt;">
        <td colspan="6"></td>
      </tr>
      <tr class="noBorder">
        <td colspan="3" style="line-height: 10mm;padding-left: 20mm;font-size: 12pt">卖&nbsp;方<br>THE SELLERS</td>
        <td colspan="3" style="line-height: 10mm;font-size: 12pt">买&nbsp;方<br>THE BUYERS</td>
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
