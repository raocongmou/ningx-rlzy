<template>
    <import-export-data :isGernalTrade="true" docTypecd="2" iEFlag="I" supvModecd="0110"></import-export-data>
</template>

<script>
import ImportExportData from '@/views/crrc/components/ImportExportData.vue'
export default {
  name: 'zcGTnptsImport',
  components: {
    ImportExportData
  }
}
</script>
