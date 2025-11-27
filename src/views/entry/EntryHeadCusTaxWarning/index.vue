<template>
  <component :is="currentPage"></component>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from './List'

export default {
  name: 'EntryHeadCusTaxWarning',
  components: {
    List,
  },
  mixins: [bookMixin],
}
</script>

<style scoped>

</style>
