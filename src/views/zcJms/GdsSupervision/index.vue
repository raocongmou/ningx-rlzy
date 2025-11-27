<template>
  <component :is="currentPage" :book-route="bookRoute"></component>
</template>

<script>
// 减免税货物异地监管
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'GdsSupervision',
  components: {
    List,
    Detail
  },
  mixins: [bookMixin]
}
</script>
