<template>
    <import-export-data :isGernalTrade="true" docTypecd="1" iEFlag="I" supvModecd="0110"></import-export-data>
</template>
<script>
import ImportExportData from '@/views/crrc/components/ImportExportData.vue'
export default {
  name: 'zcGTemsImport',
  components: {
    ImportExportData
  }
}
</script>
