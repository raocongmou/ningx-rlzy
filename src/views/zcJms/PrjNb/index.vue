<template>
  <keep-alive :include="cachedPages">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
// 减免税货物年报上报
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'PrjNb',
  components: {
    List,
    Detail,
  },
  mixins: [bookMixin],
}
</script>
