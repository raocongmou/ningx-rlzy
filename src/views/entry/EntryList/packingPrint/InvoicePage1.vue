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
        <td align="center">SELL FROM:</td>
        <td colspan="5">{{headInfo.ownerName}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">ADDRESS:</td>
        <td>{{data.address}}</td>
        <td align="center">合同号:</td>
        <td colspan="3">{{headInfo.headContrNo}}</td>
      </tr>
      <tr class="noBorder" style="height:10mm">
        <td align="center">TEL:</td>
        <td>{{data.tel}}</td>
        <td align="center">FAX:</td>
        <td colspan="3">{{data.fax}}</td>
      </tr>
      <tr class="noBorder" style="height: 12pt">
        <td>SOLD {{headInfo.ieFlag=='I'?'FROM':'TO'}}</td>
        <td colspan="5">{{headInfo.ieFlag=='I'?headInfo.overseasConsignorEname:headInfo.overseasConsigneeEname}}</td>
      </tr>
      <tr height="22">
        <td align="center"><b>商品编码</b></td>
        <td align="center"><b>货物名称</b></td>
        <td align="center"><b>数量</b></td>
        <td align="center"><b>单位</b></td>
        <td align="center"><b>单价</b></td>
        <td align="center"><b>金额</b></td>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in invoiceGoodsList" :key="index" class="ft12">
        <td align="center">{{item.codeTS}}</td>
        <td>{{item.gName}}</td>
        <td align="center">{{item.gQty}}</td>
        <td align="center">{{item.gUnitName}}</td>
        <td align="center">{{item.declPrice}}</td>
        <td align="center">{{item.declTotal}}</td>
      </tr>
      <tr class="noBorder">
        <td colspan="4">&nbsp;</td>
        <td align="center"><b>小计：</b></td>
        <td align="center"><b>{{data.sumDeclTotal}}</b></td>
      </tr>
      <tr class="noBorder">
        <td>&nbsp;</td>
        <td align="right"><b>TOTAL:</b></td>
        <td align="center"><b>{{headInfo.packNo}}</b></td>
        <td align="center"><b>件</b></td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
      </tr>
      <tr class="noBorder">
        <td>&nbsp;</td>
        <td align="right"><b>G.W:</b></td>
        <td align="center"><b>{{headInfo.grossWet}}</b></td>
        <td align="center"><b>KG</b></td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
      </tr>
      <tr class="noBorder">
        <td>&nbsp;</td>
        <td align="right"><b>N.W:</b></td>
        <td align="center"><b>{{headInfo.netWt}}</b></td>
        <td align="center"><b>KG</b></td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
      </tr>
      <tr class="noBorder">
        <td colspan="5">&nbsp;</td>
        <td>{{headInfo.transModeName}} {{data.districtName}}</td>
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
