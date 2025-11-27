<template>
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <table-card
          ref="tableCard"
          class="x-table-card--normal td5"
          border
          stripe
          size="small"
          :extraBtns="btnGroup"
          :extraParam="form"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          :getList="fetchData"
          :deleteList="deleteData"
          />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <hr360-assessment-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :year1="year1"
        @commitParentEvent="receiveSonProps"
        :optype="optype"
        />
    </transition>
  </div>
</template>
<script>
  import Hr360AssessmentInfo from "./Hr360AssessmentInfo";
  import {
    getHr360AssessmentListByAuditor,
    delHr360Assessment
  } from "@/api/hr/hr360AssessmentController";
  import { mapGetters } from "vuex";

  export default {
    name: "Hr360Assessment",
    components: {
      Hr360AssessmentInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        year1: '',
        infoPageVisible: false,
        form: {
          userId: "",
          ownerId: "",
        },
        queryParams: {
          ownerId: "", 
        },
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit", isShowBtn: true },
          // { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus", isShowBtn: true }
        ],
        columns: [
          {
            prop: "isActive",
            label: "提交状态",
            minWidth: "80",
            align: "center",
            formatter(row) {
              return row.isActive == 0
                ? "未提交"
                : row.isActive == 1
                  ? "已提交" : "未提交";
            },
          },
          {
            prop: "year1",
            label: "年度",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "auditorName",
            label: "评分人",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "employeeNames",
            label: "被评分员工",
            minWidth: "320",
            align: "center",
          },
          {
            prop: "createName",
            label: "创建人",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "createTime",
            label: "创建时间",
            minWidth: "120",
            align: "center",
          },
        ],
        rowData: {},
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
      };
    },
    computed: {
      ...mapGetters(['userInfo'])
    },
    created() {
      this.form.userId = this.userInfo.userId;
      this.queryParams = Object.assign(this.queryParams, {
        ...this.$route.query,
      });
      this.form.ownerId = this.queryParams.ownerId;
    },
    methods: {
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      fetchData: getHr360AssessmentListByAuditor,
      deleteData: delHr360Assessment,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 新增
      showInfoPage(key) {
        if (key !== "Add") {
          if (this.rowData.oid) {
            this.infoOid = this.rowData.oid;
            this.year1 = this.rowData.year1;
          } else {
            this.$alert("请选择一条数据", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
            return;
          }
        } else {
          this.infoOid = "";
        }
        this.optype = key;
        this.infoPageVisibleKey = new Date().getTime();
        this.infoPageVisible = true;
      },
      // 修改
      handleUpdate() {
        this.optype = "edit";
        this.infoPageVisible = true;
      },
      handleToolBtnClick(key) {
        this.showInfoPage(key);
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
      receiveSonProps(e) {
        this.infoOid = e;
      }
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
                td:nth-child(5) {
                  text-align: left;
                }
              }
            }
          }
        }
      }
    }
    /* .el-table.td5 {
      tbody {
        tr {
          td:nth-child(5) {
            text-align: left;
          }
        }
      }
    } */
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
