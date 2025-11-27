<template>
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <table-card 
          ref="tableCard" 
          class="x-table-card--normal td5" 
          border stripe size="small" 
          :extraParam="form"
          :extraBtns="btnGroup" 
          @extraBtnAction="handleToolBtnClick" 
          @action="handleActions"
          :actionColumns="actionColumns"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange" 
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData"
          btnGroup="refresh,delete" 
          row-class-name="text-center" 
          header-cell-class-name="text-center"
          actionColumnWidth="150" 
          :columns="columns" 
          height="360" 
          :deleteList="deleteData" 
          :getList="fetchData"
          :showSelection="true"
          :defaultCkFirstItem="true"
          @selectionChange="selectionChange"
        />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <news-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid" :optype="optype" />
    </transition>
  </div>
</template>
<script>
  import NewsInfo from "./NewsInfo";
  import { 
    publishList, 
    getList, 
    unPublishList, 
    delNews 
  } from "@/api/hr/news";
  export default {
    name: "News",
    components: {
      NewsInfo,
    },
    data() {
      return {
        form: {
        },
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoPageVisible: false,
        btnGroup: [
          // { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          {
            key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
            isShowBtn: true
          },
          { key: "BatchPublish", label: "发布", type: "primary", icon: "el-icon-plus", isShowBtn: true },
          { key: "BatchCancelPublish", label: "取消发布", type: "primary", icon: "el-icon-minus", isShowBtn: true },
        ],
        columns: [
          {
            prop: "newsTitle",
            label: "消息标题",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "newsContent",
            label: "消息内容",
            minWidth: "1500",
            align: "center",
          },
          {
            prop: "publishFlag",
            label: "发布标志",
            minWidth: "80",
            align: "center",
            formatter(row) {
              return row.publishFlag == "Y" ? 
              "已发布" : row.publishFlag == "N" ? 
              "未发布" : "未发布";
            }
          },
          {
            prop: "publishName",
            label: "发布人",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "publishTime",
            label: "发布时间",
            minWidth: "120",
            align: "center",
          }
        ],
        rowData: {},
        // 自组件回调处理pageSize和pageNum不保存当前状态值
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
        selectionVals: [],
        actionColumns: [
          { key: "Update", label: "修改" },
          { key: "Delete", label: "删除" },
        ],
      };
    },
    methods: {
      handleActions(key, row) {
        this["handle" + key](row);
      },
      // 修改
      handleUpdate(row) {
        this.optype = "Update";
        this.infoOid = row.oid;
        this.infoPageVisible = true;
      },
      handleDelete(row) {
        this.$confirm("确定要删除该条消息?", "提示", {
          confirmButtonText: "确认",
          type: "warning"
        }).then(async(res) => {
          if(res == "confirm") {
            const res = await delNews(row.id);
            if(res.code == 1) {
              this.$alert("删除成功!");
              this.getData();
              return
            }
          }
        }).catch((err) => {
          if(err == "cancel") {
            this.$alert("您已取消删除操作!");
            return;
          }
        })
      },
      selectionChange(i) {
        this.selectionVals = [];
        this.selectionVals.push(...i);
      },
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      // 平台公司api列表获取/删除
      fetchData: getList,
      deleteData: delNews,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 新增
      async showInfoPage(key) {
        if (key !== "Add") {
          if(key === "BatchPublish") {
            if(this.selectionVals && this.selectionVals.length) {
              const mapIdList = this.selectionVals.map(item => {
                return item.id;
              });
              const res = await publishList([...mapIdList].join(","));
              if(res.code == 1) {
                this.$alert("批量发布成功!");
                this.selectionVals = [];
                this.getData();
                return;
              }
            } else {
              this.getAlert();
              return;
            }
          }
          if(key === "BatchCancelPublish") {
            if(this.selectionVals && this.selectionVals.length) {
              const mapIdList = this.selectionVals.map(item => {
                return item.id;
              });
              const res = await unPublishList([...mapIdList].join(","));
              if(res.code == 1) {
                this.$alert("批量取消发布成功!");
                this.selectionVals = [];
                this.getData();
                return;
              }
            } else {
              this.getAlert();
              return;
            }
          }
          if (this.rowData.oid) {
            this.infoOid = this.rowData.oid;
          } else {
            this.getAlert();
            return;
          }
        } else {
          this.infoOid = "";
        }
        this.optype = key;
        this.infoPageVisibleKey = new Date().getTime();
        this.infoPageVisible = true;
      },
      getAlert() {
        this.$alert("请选择一条数据", "提示", {
          confirmButtonText: "确定",
          type: 'warning'
        })
      },
      handleToolBtnClick(key) {
        this.showInfoPage(key);
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
    },
    // 缓存触发时对table重排避免布局错乱bug
    activated() {
      if (this.$refs.tableCard) {
        this.$refs.tableCard.doLayout();
      }
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .el-card.x-table-card.x-table-card--normal.td5.is-always-shadow {
      .el-card__body {
        .x-table-card__body {
          .el-table__body {
            tbody {
              tr {
                td:nth-child(3) {
                  text-align: left;
                }
              }
            }
          }
        }
      }
    }
    .el-table.td5 {
      tbody {
        tr {
          td:nth-child(3) {
            text-align: left;
          }
        }
      }
    }
  }
  .success-span {
    color: #67c23a;
  }

  .danger-span {
    color: #f56c6c;
  }

  .slide-enter-active,
  .slide-leave-active {
    transition: all 0s;
  }

  .slide-enter,
  .slide-leave-active {
    opacity: 0;
    transform: translate3d(20px, 0, 0);
  }
</style>