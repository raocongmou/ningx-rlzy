<template>
  <div class="card-box">
    <div class="card-header only-card">
      <span class="left-span">
        <i class="broadcast" />
        <span>公告</span>
      </span>
    </div>
    <el-scrollbar class="card-body" wrap-style="overflow-x:hidden;">
      <!-- <transition name="slide" mode="out-in">
        <el-tabs v-model="activeName" @tab-click="handleClick" type="card">
          <el-tab-pane name="news1" label="消息公告1" :lazy="true"> -->
            <!-- <h5 class="title-item">消息发布</h5> -->
            <ul class="news-list">
              <li
                v-for="(item,index) in newsCardData"
                :key="index" 
                class="news-list-item"
                @click="handleView(item)"
              >
                <div class="news-list-item__tit"><span><i class="icon-xinxi"></i>{{ item.newsTitle }}</span></div>
              </li>
              <li v-if="newsCardData.length === 0" style="color: #aaa; text-align: center; padding-top: 100px">
                暂无数据
              </li>
            </ul>
          <!-- </el-tab-pane>
          <el-tab-pane name="news2" label="360考核预警" :lazy="true"> -->
            <!-- <h5 class="title-item"></h5> -->
            <div class="card-header only-card">
              <span class="left-span">
                <i class="daiban" />
                <span>合同到期预警</span>
              </span>
            </div>
            <ul class="news-list">
              <li
                v-for="(item,index) in contractData"
                :key="index" 
                class="news-list-item"
              >
                <div class="news-list-item__tit"><span><i class="icon-xinxi"></i>{{ item.newsTitle }}</span></div>
              </li>
              <li v-if="contractData.length === 0" style="color: #aaa; text-align: center; padding-top: 100px">
                暂无数据
              </li>
            </ul>
          <!-- </el-tab-pane>
        </el-tabs>
      </transition> -->
    </el-scrollbar>
    <news-detail ref="newsDetail" title="公告详情"></news-detail>
  </div>
</template>
<script>
import NewsDetail from './NewsDetail'

export default {
  name: 'newsCard',
  components: {
    NewsDetail
  },
  props: {
    newsCardData: {
      type: Array,
      default: () => ([])
    },
    contractData: {
      type: Array,
      default: () => ([])
    }
  },
  data() {
    return {
      activeName: "news1"
    }
  },
  created() {
    console.log('contractData', this.contractData);
  },
  methods: {
    handleView (item) {
      this.$refs.newsDetail.open(item)
    },
    handleClick() {
      console.log('handleClick');
    }
  }
}
</script>
<style lang="scss" scoped>
.title-item {
  font-size: 18px;
  color: #695656;
}
.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  /* min-height: 200px; */

  &-item {
    margin: 0;
    padding: 0;
    height: 35px;
    border-bottom: 1px dotted rgba(105, 86, 86, 0.5);
    color: #666;
    cursor: pointer;

    &:hover {
      color: #e60023;
    }

    span {
      max-width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
      line-height: 35px;
    }

    .ico {
      color: #e60023;
      display: inline-block;
      margin-right: 0.25em;
      font-size: 16px;
    }
  }

  .icon-xinxi {
    display: inline-block;
    vertical-align: middle;
    width: 20px;
    height: 20px;
    margin-right: 10px;
    background-position: center;
    background-repeat: no-repeat;
    background-image: url('../../../assets/img/dashboard/xinxi.png')
  }

  &-item__tit {
    overflow: hidden;
  }

  &-item__txt {
    float: right;
    width: 100px;
    text-align: right;
    font-size: 14px;
    color: #999;
    line-height: 50px;
  }
}

.card-body {
  padding-bottom: 0 !important;
  height: 220px;
}
</style>
