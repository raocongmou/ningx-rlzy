<template>
  <div>
    <!-- <div class="bg-logo"></div> -->
    <div class="login-container">
      <el-form ref="loginForm" class="card-box login-form" autocomplete="off" label-position="left" label-width="0px"
        :model="loginForm" :rules="loginRules">
        <div class="title"></div>
        <el-form-item class="item-mb-x2" prop="username">
          <el-input name="username" type="text" v-model.trim="loginForm.username" autocomplete="off"
            placeholder="请输入用户名">
            <span slot="prefix" class="el-input__icon svg-container">
              <svg-icon icon-class="x-user" />
            </span>
          </el-input>
        </el-form-item>
        <el-form-item class="item-mb-x4" prop="password">
          <el-input name="password" :type="pwdType" @keyup.enter.native="handleLogin" v-model="loginForm.password"
            autocomplete="off" placeholder="请输入密码">
            <span slot="prefix" class="el-input__icon svg-container">
              <svg-icon icon-class="x-password"></svg-icon>
            </span>
            <span slot="suffix" class="el-input__icon show-pwd" @click="showPwd" v-if="pwdType==='password'">
              <svg-icon icon-class="x-eye" /></span>
            <span slot="suffix" class="el-input__icon show-pwd" @click="showPwd" v-else>
              <svg-icon icon-class="eye" /></span>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button class="btn--login" :loading="loading" @click.native.prevent="handleLogin">登录
          </el-button>
        </el-form-item>
        <div class="tips" v-if="false">
          <span style="margin-right:20px;">username: admin</span>
          <span> password: admin</span>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
  import cdn from '@/utils/cdn'
  import { getPublicKey } from '@/api/login'
  import { imageValidCode } from '@/api/user.js'
  import MD5 from 'md5.js'
  import { isWeakPassword } from './utils/passwordStrength'
  import { setWeakPasswordFlag } from './utils/weakPasswordFlag'

  const RSAUrl = process.env.BASE_URL + 'static/libs/security/security.js'
  /* eslint-disable no-undef */
  // const RSA = RSAUtils
  export default {
    name: 'login',
    data() {
      return {
        RSA_key: '',
        loginForm: {
          username: '',
          password: '',
          imageValidCode: '',
          imageValidCodeKey: ''
        },
        loginRules: {
          username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
          password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
        },
        loading: false,
        pwdRegex: null,
        pwdType: 'password',
        redirect: null
      }
    },
    watch: {
      $route: {
        handler: function (route) {
          this.redirect = route.query && route.query.redirect
        },
        immediate: true
      }
    },
    methods: {
      securityPwd() {
        getPublicKey().then(res => {
          this.RSA_key = RSAUtils.getKeyPair(res.data.exponent, '', res.data.modulus)
        })
      },
      showPwd() {
        if (this.pwdType === 'password') {
          this.pwdType = ''
        } else {
          this.pwdType = 'password'
        }
      },
      // 保存密码是否为弱密码
      saveWeakPasswordFlag() {
        return new Promise(resolve => {
          setWeakPasswordFlag(isWeakPassword(this.loginForm.password))
          resolve()
        })
      },
      async handleLogin() {
        try {
          await this.$refs.loginForm.validate()

          if (!this.RSA_key) {
            this.$message.error('获取加密公钥失败！')
            return
          }

          this.loading = true
          const data = Object.assign({}, this.loginForm, {
            // password: RSAUtils.encryptedString(this.RSA_key, this.loginForm.password)
            password: new MD5().update(this.loginForm.password).digest('hex')
          })
          const res = await this.$store.dispatch('user/login', data)

          // 处理用户登录时提示生日信息
          if (res.code === 1) {
            this.$message.success('登录成功!')
          }
          //
          //        if (res.code === 1) {
          //          this.saveWeakPasswordFlag().finally(() => {
          //            const redirect = this.$store.getters.loginName === this.loginForm.username && this.redirect ? this.redirect : ''
          //            console.log(redirect)
          //            this.$router.push({ path: ['/404', '/', ''].includes(redirect) ? '/functions' : redirect })
          this.$router.push('/functions')
          //          })
          //        } else {
          //          this.$message.error(({
          //            '该账号不存在': '您输入的账号不对，请重新输入',
          //            '用户名或密码错误': '您输入的密码不对，请重新输入'
          //          }[res.message]) || res.message)
          //        }
        } finally {
          this.loading = false
        }
      },
      GetQueryString(name) {
        const after = window.location.hash.split('?')[1]
        if (after) {
          const reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
          const r = after.match(reg)
          if (r != null) {
            return decodeURIComponent(r[2])
          } else {
            return null
          }
        }
      }
    },
    mounted: function () {
      this.$nextTick(function () {
        cdn(RSAUrl).then(() => {
          this.securityPwd()
        })
      })
    },
    created() {
      if (window.location.origin === 'http://42.159.8.18:8502') {
        this.$confirm('为了更好的为用户提供服务，本系统地址已经由 http://42.159.8.18:8502 切换为 http://jiner.powerbridge.com:8502 ，请更新收藏，谢谢！', {
          type: 'warning',
          showCancelButton: false
        }).then(() => {
          window.location.href = 'http://jiner.powerbridge.com:8502'
        })
      }
      document.documentElement.className = 'page-login'
      let Gtoken = this.GetQueryString('code')
      if (Gtoken) {
        this.$store.commit('user/SET_TOKEN', Gtoken)
        this.$router.push({ path: '/' })
      }
    },
    destroyed() {
      document.documentElement.className = ''
    }
  }
</script>

<style lang="scss">
  @import "~@/styles/variables.scss";

  $bg: #276EC4;
  $input-text-color: $--color-primary;
  $input-bd-color: lighten($--color-primary, 30%);

  .page-login {
    background-color: $bg;
    background-image: linear-gradient(55deg, #054593 0%, #4692f0 100%);
  }

  .page-login {
    body {
      background-color: transparent;
      background-image: url($publicStatic + "/img/login-bg1.png");
      background-position: center center;
      background-size: cover;
    }

    .login-container {
      position: fixed;
      top: 0;
      right: 0;
      width: 720px;
      height: 100%;
      /* background-color: rgba(0, 0, 0, .5); */

      input:-webkit-autofill {
        -webkit-box-shadow: 0 0 0 1000px #D6E5F6 inset !important;
      }

      .login-form {
        position: absolute;
        top: 50%;
        right: 109px;
        margin-top: 560px / 2 * -1;
        padding: 60px 68px;
        width: 460px;
        height: 540px;
        background: #fff url($publicStatic + "/img/login-bg2.png") no-repeat center bottom;
        border-radius: 4px;
      }

      .tips {
        font-size: 14px;
        color: #fff;
        margin-bottom: 10px;
      }

      .title {
        margin: 36px auto 40px auto;
        /* line-height: 1;
        text-align: center;
        font-size: 30px;
        font-weight: bold;
        color: #333; */
        width: 324px;
        height: 47px;
        /* background-image: url('~@/assets/theme-zc/img/hqgk-login.png') ; */
        background-image: url('~@/assets/theme-zc/img/ning-shing.png') ;
        background-size: 100% 100%; 
      }

      .el-input__inner {
        padding-left: 52px;
        height: 56px;
        font-size: 18px;
        color: $input-text-color;
        border-color: $input-bd-color;
        background: none;
      }

      .el-input__icon {
        line-height: 56px;
      }

      .svg-container {
        padding: 0 5px 0 8px;
        color: $input-text-color;
        vertical-align: middle;
        width: 30px;
        font-size: 24px;
        display: inline-block;
      }

      .show-pwd {
        padding-right: 10px;
        color: $input-text-color;
        font-size: 24px;
        cursor: pointer;
        user-select: none;
      }
    }

    .svg-icon {
      vertical-align: middle;
    }

    .item-mb-x2 {
      margin-bottom: 40px;
    }

    .item-mb-x4 {
      margin-bottom: 80px;
    }

    .btn--login {
      width: 100%;
      height: 48px;
      color: #fff;
      font-size: 18px;
      border-radius: 50px;
      background-image: linear-gradient(0deg, darken($--color-primary, 10%) 0%, lighten($--color-primary, 10%) 100%);
      box-shadow: 0 4px 8px 0 rgba(45, 94, 153, 0.4);

      &:hover {
        background-image: linear-gradient(0deg, $--color-primary 0%, lighten($--color-primary, 20%) 100%);
      }

      &:active {
        background-image: linear-gradient(0deg, lighten($--color-primary, 20%) 0%, darken($--color-primary, 10%) 100%);
        box-shadow: none;
      }
    }
  }
</style>