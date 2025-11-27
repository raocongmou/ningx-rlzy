<template>
  <el-dialog
    :id="articleTop"
    class="news-detail-dialog"
    width="800px"
    top="5vh"
    append-to-body
    :title="title"
    :visible.sync="visible"
  >
    <article class="article">
      <header class="article-heading">
        <h1 class="article-title">{{ infoD.newsTitle }}</h1>
        <div class="article-meta">
          <span class="meta-item">发布人：{{ infoD.publishName }}</span>
          <span class="meta-item">时间1：{{ infoD.publishTime }}</span>
        </div>
      </header>
    </article>
    <el-backtop class="news-detail-backtop" :target="'#'+articleTop">
      <svg-icon icon-class="back-top-red" />
    </el-backtop>
  </el-dialog>
</template>
<script>
export default {
  props: {
    title: String
  },
  data () {
    return {
      visible: false,
      params: {
        id: ''
      },
      infoD: {
        newsTitle: '',
        publishName: '',
        publishTime: '',
        newsContent: ''
      },
      articleTop: 'articleTop' + (Math.random() * 10000 + '').slice(0, 4)
    }
  },
  computed: {
    valueHtml () {
      const div = document.createElement('div')
      div.innerHTML = this.infoD.newsContent
      return div.innerHTML
    }
  },
  methods: {
    open (params = {}) {
      this.visible = true
      this.infoD = params
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";

.news-detail-dialog::v-deep .el-dialog {
  margin-bottom: 5vh;
}

.news-detail-backtop {
  right: auto !important;
  margin-left: 800px !important;
}

.svg-icon {
  width: 1.2em;
  height: 1.2em;
  vertical-align: middle;
}

.article {
  /* margin-bottom: 48px; */
  padding: 0 48px;
  line-height: 1.75;
  color: #333;
}

.article-heading {
  padding: 10px 56px 16px;
  line-height: 1.45;
  text-align: center;
}

.article-title {
  margin: 0 0 10px;
  font-size: 28px;
}

.article-meta {
  font-size: 14px;
  color: #999;

  .meta-item + .meta-item {
    margin-left: 4em;
  }
}

.article-content::v-deep {
  font-size: 16px;
  line-height: 1.75;
  min-height: 360px;

  img {
    max-width: 75%;
  }

  p {
    margin-top: 0;
    margin-bottom: 1em;
  }

  a {
    color: $--color-primary;

    &:hover {
      text-decoration: underline;
    }
  }

  .resource-content {
    margin-top: 30px;

    a {
      display: block;
    }
  }
}
</style>
