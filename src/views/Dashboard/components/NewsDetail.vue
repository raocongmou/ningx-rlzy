<template>
  <div>
    <el-dialog
      :id="articleTop"
      class="news-detail-dialog"
      width="1500px"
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
            <span class="meta-item">文件名：{{ infoD.fileName }}</span>
            <span class="meta-item">发布时间：{{ infoD.publishTime }}</span>
            <el-button class="meta-item" @click="btnView" type="primary" size="mini">预览文件</el-button>
            <el-button @click="btnDownload" type="primary" size="mini">下载文件</el-button>
            <!-- <span class="meta-item"></span> -->
          </div>
          <textarea disabled style="width: 100%; height: 100%;" rows="35" cols="30">消息内容：{{ infoD.newsContent }}</textarea>
          <!-- class="meta-p" -->
        </header>
        <!-- <section class="article-content">
          <div v-html="valueHtml" style="white-space: pre-wrap;" />
          <div class="resource-content" v-if="infoD.fileName">
            <b>【附件】：</b>
            <a class="link" :href="infoD.acmpFormFilePath" :download="infoD.fileName" target="_blank">{{ infoD.fileName }}</a>
          </div>
        </section> -->
      </article>
      <el-backtop class="news-detail-backtop" :target="'#'+articleTop">
        <svg-icon icon-class="back-top-red" />
      </el-backtop>
    </el-dialog>
    <!-- 在线预览pdf/png/jpg/gif等 -->
    <el-dialog
      title="查阅"
      center
      append-to-body
      destroy-on-close
      top="5vh"
      width="80vw"
      :visible.sync="dialogView"
    >
      <file-view v-if="dialogView" :params="rowData"></file-view>
    </el-dialog>
  </div>
</template>
<script>
import FileView from './fileView';
export default {
  props: {
    title: String
  },
  components: {
    FileView
  },
  data () {
    return {
      dialogView: false,//在线预览弹窗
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
    },
    btnView() {
      this.rowData = this.infoD;
      this.dialogView = true
    },
    btnDownload() {
      let fileUuid = this.infoD.fileUuid;
      if (fileUuid !== '') {
        window.location.href = '/api/tscp-filesystem/file/down/' + fileUuid;
      }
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
  padding: 10px 0px 16px;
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
.meta-p {
  text-align: left;
  color: #999;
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
