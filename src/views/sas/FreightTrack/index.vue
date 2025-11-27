<template>
  <component :is="currentPage" ie-flag="I"></component>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'
import Detail from './Detail'
import View from './View'

export default {
  name: 'FreightTrack',
  components: {
    List,
    Detail,
    View
  },
  mixins: [bookMixin]
}
</script>
