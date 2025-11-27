<template>
  <div class="full-print-preview">
    <table border="1px" cellpadding="0" cellspacing="0" style='width:100%;word-break: break-all;color:#000;font-size: 10pt;font-family: \5B8B\4F53;border-collapse:collapse;table-layout:fixed;'>
        <colgroup>
          <col width="65">
          <col width="65">
          <col width="80">
          <col width="70">
          <col width="140">
          <col width="70">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="70">
        </colgroup>
        <tr class="noBorder"><td align="center" colspan="12" class="print-page-title">物料货号级进出存库存明细</td></tr>
        <tr>
          <th style="font-size:12px">料件货号</th><th style="font-size:12px">账册序号</th><th style="font-size:12px">商品编码</th><th style="font-size:12px">料件名称</th>
          <th style="font-size:12px">商品规格</th><th style="font-size:12px">成交单位</th><th style="font-size:12px">上期结余|数量</th>
          <th style="font-size:12px">本期进口|数量</th><th style="font-size:12px">本期消耗|数量</th><th style="font-size:12px">其它扣数|数量</th>
          <th style="font-size:12px">实际剩余|数量</th><th style="font-size:12px">差异|数量</th>
        </tr>
        <tr v-for="(item, index) in data" :key="index">
          <td align="center">{{item.gdsMtno}}</td>
          <td align="center">{{item.gdsSeqno}}</td>
          <td align="center">{{item.gdecd}}</td>
          <td align="center">{{item.gdsNm}}</td>
          <td align="center">{{item.endprdGdsSpcfModelDesc}}</td>
          <td align="center">{{item.dclUnitnm}}</td>
          <td align="center">{{item.firstQty}}</td>
          <td align="center">{{item.importQuantity}}</td>
          <td align="center">{{item.exgExpendQty}}</td>
          <td align="center">{{item.otherDeductions}}</td>
          <td align="center">{{item.residualQuantity}}</td>
          <td align="center">0</td>
        </tr>
      </table>
  </div>
</template>
<script>
export default {
  name: 'ExgPrintExcel',
  props: {
    data: {
      type: Array,
      default: function () {
        return []
      }
    },
  },
  data () {
    return {}
  }
}
</script>
