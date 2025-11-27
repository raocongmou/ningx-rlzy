<template>
  <table class="print-table" style="width:200mm;font-size: 12pt;font-family: '宋体'" borderthin="true" border="0">
    <colgroup>
      <col width="60"/>
      <col width="60"/>
      <col width="80"/>
      <col width="90"/>
      <col width="85"/>
      <col width="50"/>
      <col width="70"/>
      <col width="80"/>
      <col width="60"/>
      <col width="55"/>
      <col width="70"/>
    </colgroup>
    <thead>
      <tr style="height: 5mm;"></tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="11" style="font-size: 24pt;"><b>发票</b></td>
      </tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="11" style="font-size: 20pt;font-family:'Times New Roman'">INVOICE</td>
      </tr>
      <tr class="noBorder" style="height:8mm">
        <td colspan="11"></td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">发票号:</td>
        <td colspan="2">{{headInfo.invoiceNum}}</td>
        <td align="center">手册编号:</td>
        <td colspan="3">{{headInfo.manualNo}}</td>
        <td align="center">收货单位:</td>
        <td colspan="3">{{headInfo.ieFlag=='I'?headInfo.ownerName:headInfo.cneeName}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">日&nbsp;期:</td>
        <td colspan="2">{{headInfo.ieFlag=='I'?headInfo.ieDate:headInfo.dclTime}}</td>
        <td align="center">合同协议号:</td>
        <td colspan="3">{{headInfo.headContrNo}}</td>
        <td align="center">地&nbsp;址:</td>
        <td colspan="3">{{headInfo.ieFlag=='I'?data.address:headInfo.cneeAddr}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">{{headInfo.ieFlag=='I'?'定单号':'品牌'}}:</td>
        <td colspan="2">&nbsp;</td>
        <td>{{headInfo.ieFlag=='I'?'包装种类':'汇率'}}:</td>
        <td colspan="3">{{headInfo.ieFlag=='I'?headInfo.wrapTypeName:data.rmbRate}}</td>
        <td align="center">电&nbsp;话:</td>
        <td colspan="3">{{headInfo.ieFlag=='I'?data.tel:headInfo.cneeTel}}</td>
      </tr>
      <tr>
        <td align="center"><b>NO</b></td>
        <td align="center"><b>备案号</b></td>
        <td align="center"><b>商品名称</b></td>
        <td :colspan="headInfo.ieFlag=='I'?2:1" align="center"><b>规格型号</b></td>
        <td v-if="headInfo.ieFlag=='E'" align="center"><b>最终目的国（地区）</b></td>
        <td align="center"><b>数量</b></td>
        <td align="center"><b>单位</b></td>
        <td align="center"><b>单价</b></td>
        <td :colspan="headInfo.ieFlag=='I'?2:1" align="center"><b>金额</b></td>
        <td align="center"><b>币制</b></td>
        <td v-if="headInfo.ieFlag =='E'" align="center"><b>金额<br>（RMB）</b></td>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in invoiceGoodsList" :key="index">
        <td align="center">{{item.gNo}}</td>
        <td align="center">{{item.contrItem}}</td>
        <td align="center">{{item.gName}}</td>
        <td :colspan="headInfo.ieFlag=='I'?2:1" align="center">{{item.gModel}}</td>
        <td v-if="headInfo.ieFlag=='E'" align="center">{{item.destinationCountryName}}</td>
        <td align="center">{{item.gQty}}</td>
        <td align="center">{{item.gUnitName}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td :colspan="headInfo.ieFlag=='I'?2:1" align="center">{{item.declTotal}}</td>
        <td align="center">{{item.tradeCurrName}}</td>
        <td v-if="headInfo.ieFlag =='E'" align="center">{{item.rmbDeclTotal}}</td>
      </tr>
      <tr v-if="headInfo.ieFlag=='E'">
        <td colspan="3">&nbsp;</td>
        <td align="center"><b>合计</b></td>
        <td align="center" colspan="4">&nbsp;</td>
        <td>{{data.totalMoney}}</td>
        <td>{{data.tradeCurrName}}</td>
        <td>{{data.rmbTotalMoney}}</td>
      </tr>
      <tr v-else >
        <td colspan="3">&nbsp;</td>
        <td align="center" colspan="2"><b>合计</b></td>
        <td align="center" colspan="3">&nbsp;</td>
        <td colspan="2">{{data.totalMoney}}</td>
        <td>{{data.tradeCurrName}}</td>
      </tr>
      <tr class="noBorder" style="height: 10mm"><td colspan="11">&nbsp;</td></tr>
      <tr class="noBorder">
        <td>&nbsp;</td>
        <td colspan="2">发货单位(盖章)</td>
        <td colspan="3">&nbsp;</td>
        <td colspan="5">{{data.printDate}}</td>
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
