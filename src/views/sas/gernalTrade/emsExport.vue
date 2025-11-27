<template>
    <import-export-data :isGernalTrade="true" docTypecd="1" iEFlag="E" supvModecd="0110"></import-export-data>
</template>
<script>
import ImportExportData from '@/views/sas/components/ImportExportData.vue'
export default {
  name: 'gTemsExport',
  components: {
    ImportExportData
  }
}
</script>
