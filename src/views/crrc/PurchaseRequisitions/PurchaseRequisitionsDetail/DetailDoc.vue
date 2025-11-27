<template>
  <declare-tab
      :seqNo="params.seqNo"
      iEFlag="E" :docType="isView?'view':''"
  ></declare-tab>
</template>

<script>
import DeclareTab from '@/views/sas/components/DeclareTab'

export default {
  components: {
    DeclareTab
  },
  props: {
    isView: Boolean,
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
      })
    }
  },
}
</script>
