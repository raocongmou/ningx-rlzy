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
          :extraParam="form"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          :getList="fetchData"
          />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getTaskList } from "@/api/hr/hrAnnualAssessmentController";
  import { mapGetters } from "vuex";
  // "actorId": 0,
  // "auditBy": "string",
  // "auditDate": "2022-01-06T05:58:53.117Z",
  // "auditMemo": "string",
  // "auditName": "string",
  // "auditStatus": "string",
  // "createBy": "string",
  // "createName": "string",
  // "createTime": "2022-01-06T05:58:53.117Z",
  // "deptId": "string",
  // "docEntry": "string",
  // "docNo": "string",
  // "docTitle": "string",
  // "docType": "string",
  // "employeeId": "string",
  // "employeeName": "string",
  // "id": "string",
  // "isActive": 0,
  // "month1": 0,
  // "ownerId": "string",
  // "ownerName": "string",
  // "ownerType": "string",
  // "parentTaskId": "string",
  // "priority": 0,
  // "processDefId": "string",
  // "processId": "string",
  // "score": 0,
  // "taskId": "string",
  // "taskName": "string",
  // "userId": "string",
  // "year1": 0
  // processId 流程主键
  // docEntry 业务主键
  // docNo 业务号
  // docTitle 业务单据抬头
  // docType 业务单据类型
  // priority 优先级
  // year1 考核年度
  // month1 考核月份
  // deptId 部门id
  // employeeId 业务员id
  // employeeName 业务员名称
  // processDefId 流程定义主键
  // taskId 流程定义节点名称
  // actorId 节点序号
  // taskName 流程定义节点名称
  // parentTaskId 上一个流程定义节点
  // ownerId 拥有人id
  // ownerName 拥有人名称
  // ownerType 拥有人类型
  // auditName 当前审批人名称
  // auditBy 当前审批人
  // auditDate 当前审批日期
  // auditMemo 审批同意/不同意填写的备注
  // auditStatus 当前审批状态
  // score 得分
  // isActive 节点是否已执行完

  export default {
    name: "AnnualAssessmentQuery",
    data() {
      const h = this.$createElement;
      return {
        viewVisible: true,
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoPageVisible: false,
        form: {
          userId: ""
        },
        columns: [
          {
            prop: "year1",
            label: "年度",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "deptName",
            label: "部门",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeCode",
            label: "员工编码",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeName",
            label: "员工",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score",
            label: "得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "auditMemo",
            label: "审批意见",
            minWidth: "6000",
            align: "center",
          }
        ],
        rowData: {},
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
        viewItem: []
      };
    },
    computed: {
      ...mapGetters(['userInfo'])
    },
    created() {
      this.form.userId = this.userInfo.userId;
    },
    methods: {
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      fetchData: getTaskList,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      handleActions(key, row) {
        this["handle" + key](row);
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
    /* .el-card.x-table-card.x-table-card--normal.td5.is-always-shadow {
      .el-card__body {
        .x-table-card__body {
          .el-table__body {
            tbody {
              tr {
                td:nth-child(4) {
                  text-align: left;
                }
              }
            }
          }
        }
      }
    } */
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
