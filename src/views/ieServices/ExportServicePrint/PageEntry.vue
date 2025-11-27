<template>
  <x-scoped :value="{'listfirst': listPaging(6, 0, 6), 'list':listPaging(14, 6)}">
    <template slot-scope="{value}">
      <lodop-print-page
        :pageSize="false"
        :padding="[3, 5]"
        v-loading="loading">
        <CustomsFormsEntry
          class="print-page--lodop"
          key="cfe_1"
          :undress="form.format === '1'"
          :form="form"
          :data="infoD"
          :page-num="`1 / ${1 + value.list.length}`"
          :list="value.listfirst[0]"></CustomsFormsEntry>
      </lodop-print-page>
      <slot v-for="(item, index) in value.list">
      <lodop-print-page
        :pageSize="false"
        :padding="[3, 5]"
        v-if="item.length>0"
        :key="'cfe2_' + index">
        <CustomsFormsEntry
          class="print-page--lodop"
          listOnly
          :listSize="14"
          :list="item"
          :form="form"
          :data="infoD"
          :page-num="`${index+1+1} / ${1 + value.list.length}`"></CustomsFormsEntry>
      </lodop-print-page>
      </slot>
    </template>
  </x-scoped>
</template>
<script>
import CustomsFormsEntry from '@/views/prints/CustomsFormsEntry'
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import { printEntry } from '@/api/entry/exportServicePrint'

export default {
  name: 'PageEntry',
  components: {
    CustomsFormsEntry,
    LodopPrintPage,
  },
  props: {
    param: {
      type: Object,
      default: () => ({ seqNo: '', oid: '' }),
    },
  },
  data () {
    return {
      loading: false,
      form: {},
      infoD: {
        entryContainer: [],
        licenseDocusList: [],
        edocRealation: [],
        entryHead: {},
        entryList: [],
        otherPack: [],
        sumQty: '',
      },
    }
  },
  computed: {
    // 商品列表分页
    listPaging () {
      const list = this.infoD.entryList
      return (size = 6, start = 0, end = list.length) => {
        const tempArr = list.slice(start, end)
        const p = Math.ceil(tempArr.length / size)
        const Arr = []
        for (let i = 0; i < p; i++) {
          Arr[i] = tempArr.slice(i * size, (i + 1) * size)
        }
        return Arr[0] ? Arr : []
      }
    },
  },
  watch: {
    param () {
      this.fetchData()
    },
  },
  methods: {
    fetchData () {
      this.loading = true
      printEntry(this.param.seqNo).then(res => {
        this.infoD = res.data
        this.infoD.entryList = res.data.entryList.map((el, index) => {
          el._index = index + 1
          return { ...el }
        })
      }).finally(() => {
        this.loading = false
      })
    },
  },
  created () {
    this.fetchData()
  },
}
</script>
