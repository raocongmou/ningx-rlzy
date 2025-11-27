<template>
  <x-scoped :value="{'listFirst': listPaging(15, 0, 15), 'list':listPaging(20, 15)}">
    <template slot-scope="{value}">
      <lodop-print-page
        :pageSize="false"
        :padding="[3, 5]"
        :page-num="`1 / ${1 + value.list.length}`"
        v-loading="loading"
      >
        <release-notice
          class="print-page--lodop"
          style="padding: 0; width: 100%;"
          :list-size="14"
          :data="infoD"
          :list="value.listFirst[0]"
        ></release-notice>
      </lodop-print-page>
      <slot v-for="(item, index) in value.list">
        <lodop-print-page
          v-if="item.length>0"
          :pageSize="false"
          :padding="[3, 5]"
          :key="'cfe2_' + index"
          :page-num="`${index+1+1} / ${1 + value.list.length}`"
        >
          <release-notice
            class="print-page--lodop"
            style="padding: 0; width: 100%;"
            listOnly
            :listSize="20"
            :data="infoD"
            :list="item"
          ></release-notice>
        </lodop-print-page>
      </slot>
    </template>
  </x-scoped>
</template>
<script>
import { printSasExpInfo } from '@/api/entry/ieServices'
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import ReleaseNotice from '@/views/prints/ReleaseNotice'

export default {
  components: {
    LodopPrintPage,
    ReleaseNotice,
  },
  props: {
    param: {
      type: Object,
      default: () => ({}),
    },
  },
  data () {
    return {
      loading: false,
      infoD: {
        sasExpInfo: {}, // 报关单表头
        sasGoodsList: [], // 商品列表
      },
    }
  },
  computed: {
    // 商品列表分页
    listPaging () {
      const list = this.infoD.sasGoodsList
      return (size = 15, start = 0, end = list.length) => {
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
  created () {
    this.loading = true
    printSasExpInfo(this.param.oid).then(res => {
      this.infoD.sasExpInfo = res.data.sasExpInfo
      this.infoD.sasGoodsList = res.data.sasGoodsList.map((el, index) => {
        el._index = index + 1
        return { ...el }
      })
    }).finally(() => {
      this.loading = false
    })
  },
}
</script>
