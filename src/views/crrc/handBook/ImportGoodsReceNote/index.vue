<template>
  <keep-alive :include="cachedPages">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Print from './Print'

export default {
  name: 'ImportGoodsReceNote',
  components: {
    List,
    Print
  },
  mixins: [bookMixin]
}
</script>
