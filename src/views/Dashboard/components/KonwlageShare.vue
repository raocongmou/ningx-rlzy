<template>
  <div class="card-box" style="">
    <div class="card-header">
      <span class="left-span">
        <i class="zhishi" />
        <span>知识分享</span>
      </span>
    </div>
    <el-scrollbar class="card-body" wrap-style="overflow-x:hidden;">
      <ul class="news-list">
        <li
          v-for="(item,index) in knowledgeShareData"
          :key="index"
          class="news-list-item"
          @click="handleView(item)"
        >
          <div class="news-list-item__txt">{{ item.publishTime }}</div>
          <div class="news-list-item__tit"><span><i class="icon-xinxi"></i>{{ item.newsTitle }}</span></div>
        </li>
        <li v-if="knowledgeShareData.length === 0" style="color: #aaa; text-align: center; padding-top: 100px">
          暂无数据
        </li>
      </ul>
    </el-scrollbar>
    <news-detail ref="newsDetail" title="知识分享详情"></news-detail>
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
    knowledgeShareData: {
      type: Array,
      default () {
        return []
      }
    }
  },
  methods: {
    handleView (item) {
      this.$refs.newsDetail.open(item)
    }
  }
}
</script>

<style lang="scss" scoped>
.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  min-height: 200px;

  &-item {
    margin: 0;
    padding: 0;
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
      line-height: 50px;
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
