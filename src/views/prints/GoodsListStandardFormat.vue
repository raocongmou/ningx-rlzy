<template>
  <print-page v-bind="$attrs">
    <h1 class="print-page-title">料件规范申报清单<br/>报关单附页</h1>
    <div>
      <table class="print-table print-table-noborder">
        <colgroup>
          <col style="width:28mm"/>
          <col/>
        </colgroup>
        <tbody>
        <tr>
          <td>流水号：</td>
          <td>XXX</td>
        </tr>
        <tr>
          <td>进出口日期：</td>
          <td>{{ infoHead.iEDate }}</td>
        </tr>
        <tr>
          <td>贸易方式：</td>
          <td>XXX</td>
        </tr>
        <tr>
          <td>合同协议号：</td>
          <td>{{ infoHead.contrNo }}</td>
        </tr>
        <tr>
          <td>备案号：</td>
          <td>{{ infoHead.manualNo }}</td>
        </tr>
        </tbody>

      </table>
    </div>
    <table class="print-table print-table--text-center">
      <colgroup>
        <col style="width:10mm">
        <col style="width:16mm">
        <col style="width: 23mm">
        <col style="width:28mm">
        <col>
        <col style="width:10mm">
      </colgroup>
      <thead>
      <tr class="print-text-tit">
        <th style="background-color: #ccc; height: 8.5mm">项号</th>
        <th style="background-color: #ccc;">商品序号</th>
        <th style="background-color: #ccc;">商品编号</th>
        <th style="background-color: #ccc;">商品名称</th>
        <th style="background-color: #ccc;">规格型号</th>
        <th style="background-color: #ccc;">单位</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(item, index) in infoList" :key="index">
        <td style="height: 8.5mm;">{{ item._index }}</td>
        <td>{{ item.contrItem }}</td>
        <td>{{ item.codeTS }}</td>
        <td>{{ item.gName }}</td>
        <td>{{ item.gModel}}</td>
        <td>{{ item.gUnit}}</td>
      </tr>
      </tbody>
    </table>
  </print-page>
</template>

<script>
import PrintPage from './components/PrintPage'

export default {
  name: 'GoodsListStandardFormat',
  components: {
    PrintPage
  },
  props: {
    data: {
      type: Object,
      default: () => ({})
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    infoHead () {
      return this.data || {}
    },
    infoList () {
      return this.list || []
    }
  }
}
</script>
