<template>
    <template-data supvModecd="0110" :isGernalTrade="true" docTypecd="1" iEFlag="E"></template-data>
</template>
<script>
import TemplateData from '@/views/sas/components/TemplateData.vue'
export default {
  name: 'emsExportTemplate',
  components: {
    TemplateData
  }
}
</script>
