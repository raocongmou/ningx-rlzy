<template>
  <div class="app-footer">
    <div class="line"></div>
    <div class="text">
      <svg-icon style="font-size: 16px; margin-right: 0.5em" icon-class="online-service"></svg-icon>
      技术支持单位：宏桥高科技集团有限公司
      <!-- 技术支持联系人：张先生（18569071596）李先生（13755176191） -->
    </div>
    <div class="line"></div>
  </div>
</template>
<script>
// import { getAppVersion } from '@/api/cop/systemConfig'

export default {
  name: 'AppFooterZc',
  data () {
    return {
      version: ''
    }
  },

  created () {
    // getAppVersion().then(res => {
    //   this.version = res.data
    // })
  }
}
</script>
<style lang="scss" scoped>
@import "~@/styles/variables.scss";

.app-footer {
  position: absolute;
  bottom: 0;
  z-index: 99;

  display: flex;
  align-items: center;

  padding: 20px 80px;
  width: 100%;
  height: 45px;
  text-align: center;
  color: $appFooterColor;

  background-color: $appFooterBg;
  border-top: 4px solid $appFooterBd;
  overflow: hidden;

  .line {
    height: 1px;
    background-color: $appFooterColor;
    flex: 1 1 auto;
  }

  .text {
    padding: 0 3em;
    font-size: 12px;
    vertical-align: middle;
  }
}
</style>
