<template>
  <keep-alive include="OriginCertificateList">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'OriginCertificate',
  components: {
    List,
    Detail
  },
  mixins: [bookMixin]
}
</script>
