<template>
  <AeoImgDetail></AeoImgDetail>
</template>
<script>
import AeoImgDetail from '../components/AeoImgDetail'
export default {
  name: 'NptsAeoImgDetail',
  provide: {
    pageSetting: {
      category: 'npts', // 账册/手册（ems|npts）
      docType: 'A0610', // 账册/手册（A0602|A0610）
    }
  },
  components: {
    AeoImgDetail
  }
}
</script>
