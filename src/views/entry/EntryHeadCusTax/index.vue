<template>
  <component :is="currentPage"></component>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './EntryHeadCusTaxList'

export default {
  name: 'EntryHeadCusTax',
  components: {
    List
  },
  mixins: [bookMixin]
}
</script>
