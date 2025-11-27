<template>
  <AeoInvStock></AeoInvStock>
</template>
<script>
import AeoInvStock from '../components/AeoInvStock'

export default {
  name: 'EmsAeoStockQuery',
  provide: {
    pageSetting: {
      category: 'ems', // 账册/手册（ems|npts）
      docType: 'A0602', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoInvStock
  }
}
</script>
