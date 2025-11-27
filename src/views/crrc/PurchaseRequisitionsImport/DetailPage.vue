<template>
  <x-iframe
      :src="url"
      :key="url"
      height="100%">
  </x-iframe>
</template>
<script>
import AppConfig from '@/AppConfig'

export default {
  computed: {
    url () {
      return AppConfig.iframeHost + '/views/zhongche/copdecdclin/edit.html?' + this.$route.query.url
    }
  }
}
</script>
