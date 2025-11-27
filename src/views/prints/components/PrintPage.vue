<template>
  <div class="print-page" :class="{'print-page--horizontal': horizontal}">
    <div class="print-page-body">
      <slot></slot>
      <div v-if="pageNum" class="text-right" style="padding:1mm 8mm 0 0">{{ pageNum }}</div>
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'

export default {
  name: 'PrintPage',
  props: {
    pageNum: String,
    horizontal: Boolean
  },
  /* computed: {
    paginationInfo () {
      const p = this.$store.getters.printPagination
      return `${p.current}/${p.total}`
    }
  }, */
  methods: {
    ...mapMutations({
      setTotal: 'SET_PAGINATION_TOTAL'
    })
  },
  created () {
    this.setTotal(this.$store.getters.printPagination.total + 1)
  },
  destroyed () {
    this.setTotal(this.$store.getters.printPagination.total - 1)
  }
}
</script>
