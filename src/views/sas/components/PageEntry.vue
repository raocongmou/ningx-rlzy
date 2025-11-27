<template>
  <x-scoped :value="{'listfirst': listPaging(6, 0, 6), 'list':listPaging(14, 6)}">
    <template slot-scope="{value}">
      <print-page horizontal :padding="[0, 0]">
        <DraftFormsEntry
          class="print-page--lodop"
          style="padding: 0"
          key="cfe_1"
          :undress="form.format === '1'"
          :form="form"
          :data="info"
          :page-num="`1 / ${1 + value.list.length}`"
          :list="value.listfirst[0]"></DraftFormsEntry>
      </print-page>

      <print-page
        horizontal
        :padding="[0, 0]"
        v-for="(item, index) in printPages(value.list)"
        :key="'cfe2_' + index">
        <DraftFormsEntry
          class="print-page--lodop"
          style="padding: 0"
          listOnly
          :listSize="14"
          :list="item"
          :form="form"
          :data="info"
          :page-num="`${index+1+1} / ${1 + value.list.length}`"></DraftFormsEntry>
      </print-page>
    </template>
  </x-scoped>
</template>
<script>
import DraftFormsEntry from '@/views/prints/DraftFormsEntry'
import PrintPage from '@/components/PrintPage'
import XScoped from '@/components/XScoped'
import { exportPrint } from '@/api/sas/docEntryList'

export default {
  name: 'PageEntry',
  components: {
    DraftFormsEntry,
    PrintPage,
    XScoped
  },
  props: {
    param: {
      type: Object,
      default: () => ({ seqNo: '', oid: '' }),
    },
    infoData: {
      type: Object,
      default: () => ({}),
    }
  },
  data () {
    return {
      form: {},
      info: {
        container: '',
        entryContainer: [],
        licenseDocusList: [],
        edocRealation: [],
        entryHead: {},
        entryList: [],
        otherPack: [],
      },
    }
  },
  computed: {
    // 商品列表分页
    listPaging () {
      const list = this.info.entryList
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
    printPages () {
      return (pages = []) => {
        return pages.filter(el => (el || []).length > 0)
      }
    }
  },
  watch: {
    param () {
      this.fetchData()
    },
    infoData () {
      this.fetchData()
    }
  },
  methods: {
    fetchData () {
      if (JSON.stringify(this.infoData) !== '{}') {
        this.info.container = this.infoData.container
        this.info.entryHead = this.infoData.dec
        this.info.entryList = this.infoData.decList
      } else if (this.param.oid) {
        exportPrint(this.param.oid).then(res => {
          if (res.data) {
            this.info.container = res.data.container
            this.info.entryHead = res.data.dec
            this.info.entryList = res.data.decList
          }
        })
      }
    },
  },
  created () {
    this.fetchData()
  },
}
</script>
