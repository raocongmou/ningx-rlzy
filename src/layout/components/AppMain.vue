<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <keep-alive :include="cachedViews">
        <router-view :key="key" />
      </keep-alive>
    </transition>
    <iframe-page></iframe-page>

    <el-dialog
      id="copEntDialog"
      :show-close="false"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      title="当前账号没有录入企业基本信息,请录入"
      
      height="600px"
      width="80%"
      :modal-append-to-body="true"
    >
      <!-- :visible.sync="copEntAddVisible"-->
      <iframe
        style="border: none"
        id="copEntAdd"
        name="copEntAdd"
        :src="copEntAddIframeUrl"
        width="100%"
        height="520px"
      ></iframe>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="messageLogVisible"
      height="600px"
      width="800px"
      :modal-append-to-body="true"
    >
      <div slot="title">
        <span>{{ messageLogData.title }}</span>
        <span>{{ messageLogData.time }}</span>
      </div>
      <div class="messageLog-div" v-html="messageLogData.content"></div>
      <div slot="footer">
        <el-button @click="handleCloseMessageLog" type="primary" size="small"
          >永久关闭</el-button
        >
      </div>
    </el-dialog>
  </section>
</template>

<script>
import iframePage from "@/views/iframePage";
// import { getCopEnt } from "@/api/common";
// import { getNewRemindMessage } from "@/api/cop/remindMessage";
import { addRemindLog } from "@/api/cop/remindLog";

let msgTimeOutKey;
export default {
  name: "AppMain",
  components: {
    iframePage,
  },
  data() {
    return {
      // copEntAddVisible: false,
      messageLogVisible: false,
      messageLogData: {},
    };
  },
  computed: {
    isIframe() {
      return (
        this.$route.name.indexOf("BLS") === 0 || this.$route.name === "main"
      );
    },
    key() {
      return this.$route.name;
    },
    cachedViews() {
      return this.$store.state.tagsView.cachedViews;
    },
    copEntAddIframeUrl() {
      return `${this.$appConfig.iframeHost}/views/cop/copEnt/edit.html?sysType=${this.$appConfig.name}&optype=add&findCop=1&isSinglePage=1`;
    },
  },
  methods: {
    // 检查企业基本信息是否存在
    // checkCopEnt() {
    //   let params = {
    //     tradeCode: "",
    //     entName: "",
    //     copGbCode: "",
    //     customsCode: "",
    //     validFlag: "",
    //     updateTimeStart: "",
    //     updateTimeEnd: "",
    //     appId: "1",
    //     pageSize: "10",
    //     pageNumber: "0",
    //     sort: "", 
    //     sortOrder: "asc",
    //   };
    //   // getCopEnt(params).then((res) => {
    //   //   if (res.data) {
    //   //     this.copEntAddVisible = res.data.length === 0;
    //   //   }
    //   // });
    // },
    setMsgLogTimeout() {
      let self = this;
      self.clearMsgLogTimeout();
      msgTimeOutKey = setTimeout(() => {
        self.getMsgLog();
      }, 60 * 1000);
    },
    clearMsgLogTimeout() {
      msgTimeOutKey && clearTimeout(msgTimeOutKey);
    },
    // getMsgLog() {
    //   if (this.$store.getters.token) {
    //     getNewRemindMessage()
    //       .then((res) => {
    //         if (res.data) {
    //           this.messageLogData = res.data;
    //           this.messageLogVisible = true;
    //           msgTimeOutKey && clearTimeout(msgTimeOutKey);
    //         } else {
    //           this.setMsgLogTimeout();
    //         }
    //       })
    //       .catch(() => {
    //         this.clearMsgLogTimeout();
    //       });
    //   }
    // },
    handleCloseMessageLog() {
      this.messageLogVisible = false;
      let data = {
        parentOid: this.messageLogData.oid,
      };
      addRemindLog(data)
        .then((res) => {
          this.setMsgLogTimeout();
        })
        .catch(() => {
          this.clearMsgLogTimeout();
        });
    },
  },
  created() {
    // this.checkCopEnt();
    // this.getMsgLog();
  },
  mounted() {},
  destroyed() {
    this.clearMsgLogTimeout();
  },
};
</script>

<style lang="scss" scoped>
.messageLog-div {
  overflow-x: scroll;
}

.app-main {
  /* 64= navbar  64  */
  height: calc(100vh - 64px);
  width: 100%;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
}

.fixed-header + .app-main {
  padding-top: 64px;
}

.hasTagsView {
  .app-main {
    /* 98 = navbar + tags-view = 64 + 34 */
    height: calc(100vh - 98px);
  }

  .fixed-header + .app-main {
    padding-top: 98px;
  }
}

.hasAppFooter {
  .app-main {
    /* 100 = navbar + app-footer = 64 + 36 */
    height: calc(100vh - 100px);
  }

  .fixed-header + .app-main {
    padding-top: 64px;
  }
}

.hasTagsView.hasAppFooter {
  .app-main {
    /* 134 = navbar + tags-view + app-footer = 64 + 34 + 36 */
    height: calc(100vh - 158px);
  }

  .fixed-header + .app-main {
    padding-top: 98px;
  }
}

// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}

.pwdForm {
  .el-form-item {
    margin-bottom: 30px;
  }
}

.DayTip {
  font-weight: bold;
  color: red;
  padding: 0 5px;
}
</style>
