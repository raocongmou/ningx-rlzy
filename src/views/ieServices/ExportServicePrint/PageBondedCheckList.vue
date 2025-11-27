<template>
  <x-scoped :value="{'listfirst': listPaging(6, 0, 6), 'list':listPaging(14, 6)}">
    <template slot-scope="{value}">
      <bonded-check-list
        v-loading="loading"
        :info-d="infoD"
        :list-d="value.listfirst[0]"
      ></bonded-check-list>

      <bonded-check-list
        v-for="(item, index) in value.list"
        :key="'bcl_' + index"
        :list-only="true"
        :info-d="infoD"
        :list-d="item"
      ></bonded-check-list>
    </template>
  </x-scoped>
</template>

<script>
import { printInvBscDt } from '@/api/entry/exportServicePrint'
import BondedCheckList from './components/BondedCheckList'

export default {
  name: 'PageBondedCheckList',
  components: {
    BondedCheckList,
  },
  props: {
    param: {
      type: Object,
      default: () => ({ oid: '' }),
    },
  },
  data () {
    return {
      loading: false,
      infoD: {},
      listD: [],
    }
  },
  computed: {
    // 商品列表分页
    listPaging () {
      const list = this.listD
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
  methods: {
    fetchData () {
      this.loading = true
      printInvBscDt(this.param.oid).then(res => {
        this.infoD = res.data.invBsc
        this.listD = res.data.invDtList.map((el, index) => {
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
