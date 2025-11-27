<template>
  <invoice-list docType="A1303" billTypecd="S"></invoice-list>
</template>
<script>
import InvoiceList from '../components/InvoiceList'
export default {
  name: 'emsInvoiceS',
  components: {
    InvoiceList
  }
}
</script>
