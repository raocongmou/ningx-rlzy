<template>
  <div class="page500">
    <div class="page500-content">
      <img class="pic-404__parent" :src="img500" alt="500">
      <p>系统升级维护中 · · ·</p>
      <el-button type="primary" size="mini" @click="backLoginPage">返回登录</el-button>
    </div>
  </div>
</template>

<script>
import img500 from '@/assets/img/500_tip.png'
import { removeToken } from '@/utils/auth'

export default {
  data () {
    return {
      img500
    }
  },
  methods: {
    backLoginPage () {
      removeToken()
      this.$router.push({ path: '/login' })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.page500 {
  position: relative;
  background-color: #fff;
  width: 100%;
  height: 100%;

  .page500-content {
    text-align: center;
    height: 378px;
    width: 320px;
    position: absolute;
    top: 50%;
    left: 50%;
    margin-top: -176px;
    margin-left: -160px;

    img {
      display: block;
      margin: 0 auto;
    }

    p {
      font-size: 18px;
      font-family: "Microsoft YaHei";
      color: #666;
    }
  }
}
</style>
