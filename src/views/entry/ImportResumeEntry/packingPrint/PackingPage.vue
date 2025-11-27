<template>
  <table class="print-table" style="width:200mm;font-size: 12pt;font-family: '宋体'" borderthin="true" border="0">
    <colgroup>
      <col width="95"/>
      <col width="180"/>
      <col width="130"/>
      <col width="115"/>
      <col width="120"/>
      <col width="120"/>
    </colgroup>
    <thead>
      <tr style="height: 5mm;"></tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 24pt;"><b>装箱单</b></td>
      </tr>
      <tr class="noBorder" style="line-height:1;height:auto;">
        <td align="center" colspan="6" style="font-size: 20pt;font-family:'Times New Roman'">PACKING LIST </td>
      </tr>
      <tr class="noBorder" style="height:8mm">
        <td colspan="6"></td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td rowspan="3" align="center">客&nbsp;户 <br>To Messrs:</td>
        <td rowspan="3" colspan="3">{{headInfo.cneeName}}</td>
        <td align="center">日期 <br>DATE:</td>
        <td>{{headInfo.invoiceDate}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">发票编号<br> Invoice No:</td>
        <td colspan="2">{{headInfo.invoiceNum}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">合约编号<br>Contract No:</td>
        <td colspan="2">{{headInfo.contrNo}}</td>
      </tr>
      <tr class="noBorder" style="height: 12pt"><td colspan="6"></td></tr>
      <tr>
        <td align="center"><b>箱号</b><br>Ctn.No.</td>
        <td><b>货物名称及规格</b><br>Description</td>
        <td align="center"><b>总数（件）</b><br>Ge.Crate(CTNS)</td>
        <td align="center"><b>总数量</b><br>Ge.Quantity</td>
        <td align="center"><b>总毛重（千克）</b><br>G.W.: (KG)</td>
        <td align="center"><b>总净重（千克）</b><br>N.W.: (KG)</td>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in goodsList" :key="index" class="ft12">
        <td align="center">{{item.packNo}}</td>
        <td>{{item.gName}}<br>{{item.gModel}}</td>
        <td align="center">{{item.gQty}}</td>
        <td align="center">{{item.gUnitName}}</td>
        <td align="center">{{item.grossWet}}</td>
        <td align="center">{{item.netWt}}</td>
      </tr>
      <tr>
        <td colspan="2" align="center"><b>合计 TOTAL</b></td>
        <td align="center"><b>{{data.packNoTotal}}</b></td>
        <td align="center"><b>{{data.gQtyTotal}}</b></td>
        <td><b>{{data.grossTotal}}</b></td>
        <td><b>{{data.netTotal}}</b></td>
      </tr>
      <tr>
        <td align="center">唛头 <br>Marks</td>
        <td colspan="5"></td>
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
