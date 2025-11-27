<template>
  <print-page v-bind="$attrs">
    <h1 class="print-page-title" style="margin: 19.6mm 0 2.4mm;">中华人民共和国海关进口货物报关单商品附加页</h1>
    <div>
      <div style="margin-top: -6mm; height: 6mm; text-align: right; padding-right: 5mm">仅供核对用</div>
      <PTable class="print-table-noborder">
        <PTableCol inline width="65" label="关联关检号：">{{ infoHead.cusCiqNo }}</PTableCol>
        <PTableCol inline width="52" label="统一编号：">{{ infoHead.seqNo }}</PTableCol>
        <PTableCol inline width="60" label="海关编号：">{{ infoHead.entryId }}</PTableCol>
        <PTableCol inline>{{ infoHead.ieport }}</PTableCol>
      </PTable>
      <PTable class="print-table-noborder">
        <PTableCol label="备注：">{{ infoHead.noteS }}</PTableCol>
      </PTable>

      <PTable class="print-table-noborder">
        <PTableCol inline label="运输工具名称：">{{ infoHead.trafName }}</PTableCol>
        <PTableCol inline label="提运单号：">{{ infoHead.billNo }}</PTableCol>
        <PTableCol inline label="航次号：">XXX</PTableCol>
      </PTable>
      <p class="my-2">tips: 总价{{ infoHead.prices }}，成交数量合计{{ infoHead.goodsNum }}</p>
    </div>

    <table class="print-table print-table--list">
      <colgroup>
        <col style="width:9mm">
        <col style="width:22mm">
        <col>
        <col style="width:19mm">
        <col style="width:28mm">
        <col style="width:19mm">
        <col style="width:17mm">
        <col style="width:14mm">
        <col style="width:14mm">
        <col style="width:14mm">
      </colgroup>
      <thead>
      <tr class="print-text-tit">
        <th>项号</th>
        <th>商品编号</th>
        <th>商品名称、规格型号</th>
        <th>数量及单位</th>
        <th>原产国(地区)</th>
        <th>单价</th>
        <th>总价</th>
        <th>币制</th>
        <th>征免</th>
        <th>版本号</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(item, index) in infoList" :key="index">
        <td style="height: 13mm">
          <div class="txt">{{ item._index }}</div>
          <div class="txt">{{ item.contrItem | f_bracket }}</div>
        </td>
        <td>{{ item.codeTS }}</td>
        <td>
          <div class="txt">{{ item.gName }}</div>
          <div class="txt">{{ item.gModel | f_bracket }}</div>
        </td>
        <td>
          <div class="txt">{{ item.gqty }} {{ item.gUnit }}</div>
          <div class="txt"><br>{{ item.secondQty }} {{ item.secondUnit }}</div>
        </td>
        <td>
          <div class="txt">{{ item.originCountry }}</div>
          <div class="txt text-nowrap" v-if="item.destinationCountry">
            {{ item.destinationCountry | f_bracket }} 目的国：{{ item.destinationCountryName }}
          </div>
        </td>
        <td>
          <div class="txt">{{ item.declPrice }}</div>
        </td>
        <td>
          <div class="txt">{{ item.declTotal }}</div>
        </td>
        <td>
          <div class="txt">{{ item.tradeCurr | f_bracket }}</div>
          <div class="txt">{{ item.tradeCurrName }}</div>
        </td>
        <td>
          <div class="txt text-nowrap">{{ item.dutyMode }}</div>
          <div class="txt">{{ 'XXX' | f_bracket }}</div>
        </td>
        <td>
          <div class="txt">{{ item.exgVersion }}</div>
        </td>
      </tr>
      </tbody>
    </table>
  </print-page>
</template>

<script>
import PrintPage from './components/PrintPage'
import { PTable, PTableCol } from './components/PTable'

export default {
  name: 'GoodsListAdditionalPage',
  components: {
    PrintPage,
    PTable,
    PTableCol,
  },
  filters: {
    f_bracket (v) {
      return v ? `(${v})` : v
    },
  },
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    list: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    infoHead () {
      return this.data || {}
    },
    infoList () {
      return this.list || []
    },
  },
}
</script>
<style>

</style>
