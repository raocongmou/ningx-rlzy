<template>
  <div class="shortcut-box">
    <el-button icon="el-icon-zoom-in" circle
               @click="handleClick('in')"></el-button>
    <el-button icon="el-icon-zoom-out" circle
               @click="handleClick('out')"></el-button>
  </div>
</template>

<script>
export default {
  name: 'ShortcutBox',
  methods: {
    handleClick (k) {
      this.$emit('action', k)
    }
  }
}
</script>

<style lang="scss" scoped>
.shortcut-box {
  position: absolute;
  right: 0;
  bottom: 30px;
  width: 50px;
  .el-button + .el-button {
    margin: 10px 0 0;
  }
}
</style>
