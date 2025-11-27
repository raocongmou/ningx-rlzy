<template>
  <AeoStock></AeoStock>
</template>
<script>
import AeoStock from '../components/AeoStock'
export default {
  name: 'EmsAeoStock',
  provide: {
    pageSetting: {
      category: 'ems', // 账册/手册（ems|npts）
      docType: 'A0602', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoStock
  }
}
</script>
