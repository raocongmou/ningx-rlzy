<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="申诉管理信息" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="部门编码" prop="deptCode">
                    <el-input :maxlength="30" v-model="form.deptCode"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="部门名称" prop="deptName">
                    <el-input :maxlength="30" v-model="form.deptName"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="部门类型" prop="deptType">
                    <el-input :maxlength="30" v-model="form.deptType"></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="6">
                  <el-form-item label="部门状态" prop="deptStatus">
                    <el-input :maxlength="30" v-model="form.deptStatus"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="text-align: right">
                <el-button @click="getData" type="primary" size="small">搜索</el-button>
                <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card 
          :cell-style="cellStyles" 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          highlight-current-row
          stripe 
          size="small" 
          :extraParam="form"
          :extraBtns="btnGroup" 
          @extraBtnAction="handleToolBtnClick" 
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange" 
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData"
          btnGroup="refresh" 
          row-class-name="text-center" 
          header-cell-class-name="text-center" 
          :columns="columns" 
          :deleteList="deleteData" 
          :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <assessment-appeal-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid"
        :optype="optype"></assessment-appeal-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
  import {
    getAssessmentAppealList,
    delAssessmentAppea,
  } from "@/api/hr/hrAssessmentAppealController";
  import AssessmentAppealInfo from "./AssessmentAppealInfo";
  import { cellStyle } from "@/utils/cellStyle";
  import { mapGetters } from "vuex";
  import XCollapseCard from "@/components/XCollapseCard";

  export default {
    name: "AssessmentAppeal",
    components: {
      AssessmentAppealInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        queryParams: {
          ownerId: "", 
        },
        form: {
          applicantSign: "",
          applicantSignDate: "",
          auditBy: "",
          auditDate: "",
          auditName: "",
          auditStatus: "",
          auditorSign: "",
          auditorSignDate: "",
          baseEntry: "",
          baseType: "",
          checkerSign: "",
          checkerSignDate: "",
          content: "",
          createBy: "",
          createName: "",
          createTime: "",
          deptId: "",
          deptName: "",
          description: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          employeeId: "",
          employeeName: "",
          employeeSign: "",
          employeeSignDate: "",
          fromDate: "",
          isAgree: "",
          managerSign: "",
          managerSignDate: "",
          oid: "",
          post: "",
          remark: "",
          result: "",
          toDate: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          userId: "",
          ownerId: "",
        },
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoPageVisible: false,
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
        ],
        columns: [
        {
            prop: "auditStatus",
            label: "审批状态",
            minWidth: "100",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请审批"
                : row.auditStatus == "S"
                  ? "已申请"
                : row.auditStatus == "D1"
                  ? "审批后修改"
                  : row.auditStatus == "UP"
                    ? "上报"
                    : row.auditStatus == "Y"
                      ? "确认"
                      : row.auditStatus == "N"
                        ? "驳回"
                        : "未申请审批";
            },
          },
          {
            prop: "employeeName",
            label: "员工姓名",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "deptName",
            label: "部门名称",
            minWidth: "130",
            align: "center",
          },
          { prop: "post", label: "岗位", minWidth: "100", align: "center" },
          {
            prop: "content",
            label: "申诉内容",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "employeeSign",
            label: "申诉人签字",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "employeeSignDate",
            label: "申诉人签字日期",
            minWidth: "110",
            align: "center",
          },

          {
            prop: "applicantSignDate",
            label: "申诉日期",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "result",
            label: "申诉调查结果",
            minWidth: "110",
            align: "center",
          },
          {
            prop: "auditorSign",
            label: "调查人签字",
            minWidth: "130",
            align: "center",
          },
          {
            prop: "auditorSignDate",
            label: "调查人签字日期",
            minWidth: "110",
            align: "center",
          },

          {
            prop: "checkerSign",
            label: "复核人签字",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "checkerSignDate",
            label: "复核人签字日期",
            minWidth: "110",
            align: "center",
          },
          {
            prop: "isAgree",
            label: "同意调查结果",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "description",
            label: "申诉人意见",
            minWidth: "100",
            align: "center",
          },

          {
            prop: "applicantSign",
            label: "申请人签字",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "managerSign",
            label: "考核人签字",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "managerSignDate",
            label: "考核人签字日期",
            minWidth: "110",
            align: "center",
          },

          {
            prop: "createName",
            label: "创建人",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "createTime",
            label: "创建日期",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "updateName",
            label: "更新人",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "updateTime",
            label: "更新日期",
            minWidth: "100",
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
      ...mapGetters(["userInfo"])
    },
    created() {
      this.queryParams = Object.assign(this.queryParams, {
        ...this.$route.query,
      });
      this.form.ownerId = this.queryParams.ownerId;
      // 如果是待办事项过来 ,隐藏增删改按钮
      if (this.form.ownerId !== "") {
        for (let item of this.btnGroup) {
          if (item.key !== 'View') {
            item.isShowBtn = false;
          }
        }
      } else {
        for (let item of this.btnGroup) {
          if (item.key !== 'View') {
            item.isShowBtn = false;
          }
        }
      }
    },
    methods: {
      cellStyles: cellStyle, 
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      // 用户管理
      fetchData: getAssessmentAppealList,
      deleteData: delAssessmentAppea,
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
          } else {
            this.$alert("请选择一条数据","提示", { 
              confirmButtonText: "确定",
              type: 'warning' 
            });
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

  ::v-deep {
    .el-table {
      tbody {
        tr {
          height: 30px !important;
          padding: 0 !important;

          td {
            padding: 0 !important;

            .cell {
              height: 30px !important;
              line-height: 30px !important;
            }
          }
        }
      }
    }
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
          /* height: 0px; */
          border-bottom: none;
        }

        .el-form {
          .el-row {
            .el-col {
              .el-form-item {
                margin-top: 30px;

                .el-form-item__label {
                  width: 70px !important;
                  line-height: 20px !important;
                }

                .el-form-item__content {
                  margin-left: 70px !important;

                  .el-textarea__inner {
                    border: 1px solid #e6dede !important;
                    text-align: left !important;
                    min-height: 120px !important;
                    overflow-y: scroll !important;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
</style>