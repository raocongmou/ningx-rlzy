<template>
  <div class="card-box">
    <div class="card-header">
      <span class="left-span">
        <i class="huizhang" />
        <span>排行</span>
      </span>
    </div>
    <div class="card-body">
      <div class="ranking-img">
        <div class="left-text">
          <span class="rank-num">{{ data.rank || 0 }}</span>
          <span class="rank-total">/ {{ data.total || 0 }}</span>
        </div>
        <div class="right-text">
          <p>恭喜你，击败了<span class="num-red">{{ percent }}</span>%的人</p>
          <p>继续加油哦</p>
          <p class="gray">当月在{{ data.dept }}中排名</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => ({ rank: 0, total: 0, dept: '' })
    }
  },
  data () {
    return {
      form: {
        date: '2020-11-27'
      }
    }
  },
  computed: {
    percent () {
      return this.data.total ? Math.floor((this.data.total - this.data.rank) / this.data.total * 100) : 0
    }
  }
}
</script>
<style lang="scss" scoped>
.ranking-img {
  position: relative;
  height: 140px;
  background-image: url('~@/assets/theme-zc/img/pane-bg1.png');
  background-repeat: no-repeat;
  background-size: 320px 140px;

  &::after {
    display: block;
    clear: both;
  }

  .left-text {
    width: 200px;
    text-align: center;
    /* font-family: "fx-led"; */
    font-family: "Microsoft YaHei";
    color: #e60023;

    .rank-num {
      display: inline-block;
      font-size: 100px;
      line-height: 1;
      font-weight: bold;
    }

    .rank-total {
      display: inline-block;
      padding-left: 5px;
      font-size: 18px;
      font-weight: bold;
    }
  }

  .right-text {
    position: absolute;
    top: 0;
    right: 0;
    height: 100%;
    text-align: right;
    font-size: 16px;
    color: #ec971e;

    .num-red {
      font-size: 20px;
      font-weight: bold;
      color: #e60023;
    }

    p.gray {
      color: #999;
      font-size: 14px;
      position: absolute;
      right: 0;
      bottom: 5px;
      margin: 0;
    }
  }
}
</style>
