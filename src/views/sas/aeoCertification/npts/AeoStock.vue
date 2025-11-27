<template>
  <AeoStock></AeoStock>
</template>
<script>
import AeoStock from '../components/AeoStock'
export default {
  name: 'NptsAeoStock',
  provide: {
    pageSetting: {
      category: 'npts', // 账册/手册（ems|npts）
      docType: 'A0610', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoStock
  }
}
</script>
