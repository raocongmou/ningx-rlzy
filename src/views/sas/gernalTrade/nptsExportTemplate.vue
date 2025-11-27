<template>
    <template-data :isGernalTrade="true" docTypecd="2" iEFlag="E"></template-data>
</template>
<script>
import TemplateData from '@/views/sas/components/TemplateData.vue'
export default {
  name: 'nptsExportTemplate',
  components: {
    TemplateData
  }
}
</script>
