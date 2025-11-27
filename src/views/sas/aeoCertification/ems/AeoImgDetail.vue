<template>
  <AeoImgDetail></AeoImgDetail>
</template>
<script>
import AeoImgDetail from '../components/AeoImgDetail'
export default {
  name: 'EmsAeoImgDetail',
  provide: {
    pageSetting: {
      category: 'ems', // 账册/手册（ems|npts）
      docType: 'A0602', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoImgDetail
  }
}
</script>
