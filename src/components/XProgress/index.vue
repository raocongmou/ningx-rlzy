<template>
  <div class="x-progress-box">
    <p class="tip-text">{{tipItem.text}}</p>
    <el-progress :key="index" :percentage="tipItem.percentage" :status="tipItem.status"></el-progress>
    <slot name="extraTip"></slot>
  </div>
</template>
<script>
export default {
  name: 'XProgress',
  props: {
    tipObj: {
      type: Array,
      default: () => [
        { text: '正在检查倒挂', percentage: 0, status: '' },
        { text: '正在校验数据逻辑', percentage: 50, status: '' },
        { text: '正在申报', percentage: 100, status: 'success' },
      ]
    }
  },
  data () {
    return {
      index: 0,
      status: 'success',
      tipItem: {
        text: '正在处理',
        percentage: 0,
        status: '',
      }
    }
  },
  methods: {
    setTipIndex (index) {
      if (typeof index !== 'number') { return }
      if (this.tipObj.length >= (index + 1)) {
        this.tipItem.percentage = this.tipObj[index].percentage
        this.tipItem.status = this.tipObj[index].status || ''
        this.tipItem.text = this.tipObj[index].text
      }
    },
    mockReq () {
      const self = this
      for (let i = 0; i < self.tipObj.length; i++) {
        // self.setTipIndex(i)
        (function (i) {
          setTimeout(function () {
            self.setTipIndex(i)
          }, 2000)
        })(i)
      }
    },
    done () {
      self.tipItem.percentage = 100
      self.tipItem.status = 'success'
    }
  },
  created () {
    const self = this
    this.setTipIndex(this.index)
    var aa = setInterval(function () {
      self.index++
      if (self.index > (self.tipObj.length - 1)) {
        clearInterval(aa)
      } else {
        self.setTipIndex(self.index)
      }
    }, 3000)
  }
}
</script>
<style lang="scss" scoped>
.x-progress-box {
  position: absolute;
  background-color: #f5f5f5;
  width: 200px;
  padding: 10px;
  color: #333;
  top: 50%;
  left: 50%;
  margin-left: -80px;
  margin-top: -80px;
  border: 1px solid #d3d4d3;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .tip-text {
    font-size: 14px;
    color: #333;
    line-height: 1.5em;
    text-align: center;
  }
  .el-progress-bar {
    padding-right: 24px;
    margin-right: -26px;
  }
}
</style>
