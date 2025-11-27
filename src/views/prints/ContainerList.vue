<template v-bind="$attrs">
  <print-page>
    <div class="py-1">报关单号：{{ list[0] && list[0].seqNo }}</div>
    <div class="py-1">提单号:{{ data && data.billNo }}</div>
    <table class="print-table print-table--container-list">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead>
      <tr>
        <td>集装箱号</td>
        <td>规格</td>
        <td>自重(KG)</td>
      </tr>
      </thead>
      <tbody>
      <tr v-for="item in list" :key="item.oid">
        <td><b>{{ item.containerId }}</b></td>
        <td><b>{{ item.containerMd }}</b></td>
        <td><b>{{ item.containerWt }}</b></td>
      </tr>
      </tbody>
      <tfoot>
      <tr>
        <td colspan="3">集装箱数：{{ list.length }}</td>
      </tr>
      </tfoot>
    </table>
    <div class="py-1">打印日期：{{ new Date() | formatDate }}</div>
  </print-page>
</template>

<script>
import PrintPage from './components/PrintPage'

export default {
  name: 'ContainerList',
  components: {
    PrintPage
  },
  props: {
    list: {
      type: Array,
      default: () => []
    },
    data: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>
