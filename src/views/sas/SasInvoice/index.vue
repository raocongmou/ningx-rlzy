<template>
  <keep-alive :include="cachedPages">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
/** 开票系统对接 */
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'SasInvoice',
  components: {
    List,
    Detail,
  },
  mixins: [bookMixin],
}
</script>
