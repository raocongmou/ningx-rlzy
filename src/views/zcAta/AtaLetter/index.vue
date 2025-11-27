<template>
  <keep-alive include="AtaLetterList">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'AtaLetter',
  components: {
    List,
    Detail
  },
  mixins: [bookMixin]
}
</script>
