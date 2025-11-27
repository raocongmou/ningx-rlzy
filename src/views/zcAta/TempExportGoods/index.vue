<template>
  <component :is="currentPage"></component>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'

export default {
  name: 'TempExportGoods',
  components: {
    List
  },
  mixins: [bookMixin]
}
</script>
