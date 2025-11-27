<template>
  <div :class="classObj" class="app-wrapper">
    <div v-if="device==='mobile'&&sidebar.opened" class="drawer-bg" @click="handleClickOutside" />
    <navbar />
    <div class="app-inner">
      <sidebar class="sidebar-container" />
      <div :class="{hasTagsView:needTagsView, hasAppFooter: needAppFooter}" class="main-container">
        <tags-view v-if="needTagsView" />
        <app-main />
      </div>
    </div>
    <app-footer-zc v-if="needAppFooter" />
    <right-panel v-if="showSettings">
      <taskbar />
    </right-panel>
    <!--修改密码-->
    <force-edit-pwd></force-edit-pwd>
  </div>
</template>

<script>
import RightPanel from '@/components/RightPanel'
import ForceEditPwd from '@/views/Login/ForceEditPwd'
import { AppMain, Navbar, Taskbar, Sidebar, TagsView } from './components'
import AppFooterZc from './components/AppFooterZc'
import ResizeMixin from './mixin/ResizeHandler'
import { mapState } from 'vuex'

export default {
  name: 'Layout',
  components: {
    AppFooterZc,
    AppMain,
    Navbar,
    RightPanel,
    ForceEditPwd,
    Taskbar,
    Sidebar,
    TagsView
  },
  mixins: [ResizeMixin],
  computed: {
    ...mapState({
      sidebar: state => state.app.sidebar,
      device: state => state.app.device,
      showSettings: state => state.settings.showSettings,
      needTagsView: state => state.settings.tagsView,
      needAppFooter: state => state.settings.appFooter,
      fixedHeader: state => state.settings.fixedHeader
    }),
    classObj () {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile'
      }
    }
  },
  methods: {
    handleClickOutside () {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/_mixin.scss";
@import "~@/styles/variables.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px)
}

.mobile .fixed-header {
  width: 100%;
}
</style>
