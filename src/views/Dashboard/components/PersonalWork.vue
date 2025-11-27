<template>
  <div class="card-box">
    <div class="card-header">
      <span class="left-span">
        <i class="work"/>
        <span class="tit">个人工作</span>
      </span>
      <span class="right-span" style="display: flex;align-items: center;justify-content:flex-end">
        <div style="width: 20%">月份</div>
        <el-date-picker
          v-model="form.date"
          :editable="true"
          value-format="yyyy-MM"
          type="month"
          style="width:60%"
        ></el-date-picker>
      </span>
    </div>
    <div class="card-body" style="padding-bottom: 0">
      <el-row :gutter="40">
        <el-col :sm="24" :lg="8">
          <div class="num-block">
            <div class="main-box">
              <h3>{{ data.orderSum || 0 }}</h3>
              <span>订单维护数</span>
            </div>
            <div class="dingdan bg"></div>
          </div>
        </el-col>
        <el-col :sm="24" :lg="8">
          <div class="num-block">
            <div class="main-box">
              <h3>{{ data.dclSum || 0 }}</h3>
              <span>报关申请数</span>
            </div>
            <div class="baoguanApply bg"></div>
          </div>
        </el-col>
        <el-col :sm="24" :lg="8">
          <div class="num-block">
            <div class="main-box">
              <h3>{{ data.entrySum || 0 }}</h3>
              <span>报关数</span></div>
            <div class="baoguanNum bg"></div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import { dateFormat } from '@/utils'
export default {
  props: {
    data: {
      type: Object,
      default: () => ({
        'orderSum': 0,
        'dclSum': 0,
        'entrySum': 0
      })
    }
  },
  data () {
    return {
      form: {
        date: dateFormat(new Date(), 'yyyy-MM')
      }
    }
  },
  watch: {
    'form.date' () {
      // console.log('choosed date=',this.form.date)
      this.$emit('resendRequest', this.form.date)
    }
  }
}
</script>
<style lang="scss" scoped>
  .mini-select {
    width: 120px;
    height: 30px;
  }

  .num-block {
    position: relative;
    margin-bottom: 20px;
    padding: 10px 20px;
    height: 140px;
    background: linear-gradient(90deg, #F4EBEB 0%, #FFFFFF 100%);
    border-radius: 4px;
    box-shadow: 0 4px 8px 0 rgba(116, 71, 78, 0.12);

    .main-box {
      position: absolute;
      bottom: 0;
      right: 0;
      z-index: 99;

      padding: 10px 20px;
      width: 100%;
      height: 100%;
    }

    .bg {
      width: 100%;
      height: 100%;
      position: absolute;
      bottom: 0;
      right: 0;
      z-index: 1;
      background-repeat: no-repeat;
      background-position: bottom right;
      background-size: cover;

      &.dingdan {
        background-image: url('~@/assets/theme-zc/img/item-bg1.png');
      }

      &.baoguanApply {
        background-image: url('~@/assets/theme-zc/img/item-bg2.png');
      }

      &.baoguanNum {
        background-image: url('~@/assets/theme-zc/img/item-bg3.png');
      }
    }

    h3 {
      margin: 0;
      padding-top: 20px;
      padding-bottom: 10px;
      line-height: 1;
      font-size: 48px;
      font-weight: bold;
      font-style: italic;
      color: #fff;
      border-bottom: 1px solid #eee;
    }

    span {
      display: inline-block;
      padding-top: 10px;
      font-size: 14px;
      font-weight: bold;
      color: #fff;
    }
  }
</style>
