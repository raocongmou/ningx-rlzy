<template>
  <div class="navbar">
    <!-- <h1 class="logo-box"><span >ECIS宏桥金二关务管理</span></h1> -->

    <div class="sub-logo">
      <div class="sub-logo__tit">人力资源考核系统</div> 
    </div>

    <!-- <breadcrumb id="breadcrumb-container" class="breadcrumb-containe r"/>-->

    <div class="right-menu"> 
      <div class="sub-logo__txt">
        <svg-icon class-name="sub-logo__icon" icon-class="company" />
        &nbsp;<span>{{inputCopName}}</span>
      </div>
      <div>
        <template v-if="device!=='mobile'">
          <search class="right-menu-item"/>

          <error-log class="errLog-container right-menu-item hover-effect"/>

          <screenfull class="right-menu-item hover-effect"/>

          <!--
          <el-tooltip content="Global Size" effect="dark" placement="bottom">
            <size-select id="size-select" class="right-menu-item hover-effect"/>
          </el-tooltip>
          -->

        </template>

        <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
          <div class="avatar-wrapper">
            <img :src="userAvatar" class="user-avatar">
            <span>{{ realName }}</span>
            <i class="el-icon-caret-bottom"/>
          </div>
          <el-dropdown-menu slot="dropdown">
            <router-link to="/">
              <el-dropdown-item>首页</el-dropdown-item>
            </router-link>
            <el-dropdown-item divided>
              <span @click="openEditPwdPage = true" style="display:block;">修改密码</span>
            </el-dropdown-item>
            <el-dropdown-item divided @click.native="logout">
              <span style="display:block;">安全退出</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
    <edit-pwd-page :visible.sync="openEditPwdPage"></edit-pwd-page>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ErrorLog from '@/components/ErrorLog'
import Screenfull from '@/components/Screenfull'
import Search from '@/components/HeaderSearch'
import userAvatar from '@/assets/img/user_avatar.png'
import EditPwdPage from '@/views/Login/EditPwdPage'

export default {
  components: {
    ErrorLog,
    Screenfull,
    Search,
    EditPwdPage,
  },
  data () {
    return {
      userAvatar,
      openEditPwdPage: false,
    }
  },
  computed: {
    ...mapGetters([
      'avatar',
      'device',
      'name',
      'inputCopName',
      'realName',
    ]),
  },
  methods: {
    async logout () {
      await this.$store.dispatch('user/logout')
      // this.$router.push(`/login?redirect=${this.$route.fullPath}`)
      this.$router.push(`/login`)
    },
  },
}
</script>
<style lang="scss" scoped>
  .sub-logo__txt {
    color: #666;
    font-size: 14px;
    line-height: 18px;
    position: absolute;
    top: 5px;
    right: 12px;
  }
</style>
