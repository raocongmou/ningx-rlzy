<template>
  <component :is="currentPage" ie-flag="E"></component>
</template>

<script>
import bookMixin from '@/mixins/bookMixin'
import List from '@/views/sas/FreightTrack/List'
import Detail from '@/views/sas/FreightTrack/Detail'
import View from '@/views/sas/FreightTrack/View'

export default {
  name: 'FreightTrackExport',
  components: {
    List,
    Detail,
    View
  },
  mixins: [bookMixin]
}
</script>
