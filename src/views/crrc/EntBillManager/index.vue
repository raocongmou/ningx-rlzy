<template>
  <keep-alive include="EntBillManagerList">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'

export default {
  name: 'EntBillManager', 
  components: {
    List,
  },
  mixins: [bookMixin]
}
</script>
