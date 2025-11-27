<template>
  <keep-alive include="AtaComeList">
    <component :is="currentPage" :book-route="bookRoute"></component>
  </keep-alive>
</template>

<script>
/** 进境单证册备案申请 */
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'

export default {
  name: 'AtaCome',
  components: {
    List,
    Detail
  },
  mixins: [bookMixin]
}
</script>
