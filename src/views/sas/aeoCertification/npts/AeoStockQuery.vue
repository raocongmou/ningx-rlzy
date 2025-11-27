<template>
  <AeoInvStock></AeoInvStock>
</template>
<script>
import AeoInvStock from '../components/AeoInvStock'
export default {
  name: 'NptsAeoStockQuery',
  provide: {
    pageSetting: {
      category: 'npts', // 账册/手册（ems|npts）
      docType: 'A0610', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoInvStock
  }
}
</script>
