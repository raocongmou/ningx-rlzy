<template>
    <import-export-data :isGernalTrade="true" docTypecd="2" iEFlag="I" supvModecd="0110"></import-export-data>
</template>

<script>
import ImportExportData from '@/views/sas/components/ImportExportData.vue'
export default {
  name: 'gTnptsImport',
  components: {
    ImportExportData
  }
}
</script>
