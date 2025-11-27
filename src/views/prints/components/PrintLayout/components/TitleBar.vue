<template>
  <div class="print-title-bar d-flex justify-content-between">
    <!--
    <div class="tool">
      <el-button type="text" class="tool-item" @click="handleChange('print')" title="打印">
        <svg-icon icon-class="print"></svg-icon>
      </el-button>
    </div>
    -->
    <div class="tit">打印预览</div>
    <div class="action">
      <el-button type="text" class="tool-item" @click="handleChange('print')" title="打印">
        <svg-icon icon-class="print"></svg-icon>
      </el-button>
      <!--
      <el-button class="action-item" type="text" icon="el-icon-close"
                 @click="$router.back()"></el-button> -->
    </div>
  </div>
</template>

<script>
export default {
  name: 'TitleBar',
  methods: {
    handleChange (v) {
      this.$emit('change', v)
    }
  }
}
</script>

<style lang="scss" scoped>
.print-title-bar {
  padding-top: 10px;
  border-bottom: 1px solid #ccc;

  .tool-item, .action-item {
    padding-top: 0;
    padding-bottom: 0;
    height: 51px;
    line-height: 51px;
    font-size: 30px;
  }

  > .tit {
    line-height: 51px;
    font-size: 18px;
    font-weight: bold;
    color: #008cff;
  }
}
</style>
