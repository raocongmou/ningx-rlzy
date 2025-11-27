<template>
  <keep-alive :include="cachedPages">
    <component :is="currentPage" :book-route="bookRoute" gMark="I"></component>
  </keep-alive>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from '../components/ImpExpOri/List'
import Detail from '../components/ImpExpOri/Detail'

export default {
  name: 'ImportOrigin',
  components: {
    List,
    Detail,
  },
  mixins: [bookMixin],
}
</script>
