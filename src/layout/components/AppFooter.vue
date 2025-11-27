<template>
  <div class="app-footer">
    <breadcrumb id="breadcrumb-container" class="breadcrumb-container" />
    <div class="pull-right">
      <span>© </span>
      <label id="_year" style="padding-right: 10px;">{{ (new Date()).getFullYear() }}</label>
      <a href="http://www.powerbridge.com" target="_Blank"><label class="label label-success"
                                                                  id="_version">{{
          version || $appConfig.version
        }}</label></a>
    </div>
  </div>
</template>
<script>
// import { getAppVersion } from '@/api/cop/systemConfig'
import Breadcrumb from '@/components/Breadcrumb'

export default {
  name: 'AppFooter',
  components: {
    Breadcrumb
  },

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
  width: 100%;
  position: absolute;
  bottom: 0;
  z-index: 99;
  background-color: $appFooterBg;
  border-top: 1px solid $appFooterBd;
  overflow: hidden;
  padding: 10px 20px;
  height: 36px;

  .pull-right {
    float: right;
    font-size: 13px;
    color: #676a6c;

    label {
      display: inline-block;
      max-width: 100%;
      margin-bottom: 5px;
      font-weight: 700;
    }

    a {
      color: #337ab7;
      text-decoration: none;
    }

    .label-success {
      background-color: #1c84c6;
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 600;
      padding: 3px 8px;
      text-shadow: none;
      white-space: nowrap;
      vertical-align: baseline;
      border-radius: .25em;
    }
  }
}
</style>
