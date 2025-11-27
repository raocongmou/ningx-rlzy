<template>
  <!-- <the-page> -->
    <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="月度绩效考核信息查询" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="年度" prop="year1">
                    <el-input v-model="form.year1" />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="月度" prop="month1">
                    <el-input v-model="form.month1" />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="员工姓名" prop="employeeName">
                    <el-input v-model="form.employeeName" />
                  </el-form-item>
                </el-col>
                <el-col 
                  :span="6"
                  :class="this.form.auditStatus === 'Y' || this.form.auditStatus === 'Y2' 
                  || this.form.auditStatus === 'YS' ? 'font-color-blue' 
                  : this.form.auditStatus === 'N' ? 'font-color-red' 
                  : ''"
                >
                  <el-form-item label="审批状态" prop="auditStatus">
                    <el-select v-model="form.auditStatus">
                      <el-option :label="option.codeValue" :value="option.codeId" 
                        v-for="(option,index) in selectData.auditStatusList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="24" style="text-align: right">
                  <el-button @click="getData" type="primary" size="small"
                    >搜索</el-button
                  >
                  <el-button @click="resetForm" type="defalut" size="small"
                    >清除</el-button
                  >
                </el-col>
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card 
          ref="tableCard" 
          :cell-style="cellStyles" 
          class="x-table-card--normal" 
          highlight-current-row
          border stripe size="small"
          :extraBtns="btnGroup" 
          :extraParam="form" 
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange" 
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData" 
          :btnGroup="isShowDeleteAndRefresh"
          row-class-name="text-center" 
          header-cell-class-name="text-center" 
          actionColumnWidth="80" 
          :noAutoLoad="false"
          :columns="columns" 
          :showSelection="isHasOwnerId"
          :defaultCkFirstItem="!isHasOwnerId"
          @selectionChange="selectionChange"
          height="360" 
          :deleteList="deleteData" 
          :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <employee-assessment-info 
        @handleCancel="infoPageVisible = false" 
        v-if="infoPageVisible" 
        :oid="infoOid"
        :ownerIdParent="ownerIdParent"
        :optype="optype" 
        :infoFormProps="infoFormProps"
      >
      </employee-assessment-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
  import EmployeeAssessmentInfo from "./EmployeeAssessmentInfo";
  import {
    getEmployeeAssessmentList,
    deleteEmployeeAssessmentList,
    fileBatAudit
  } from "@/api/hr/hrEmployeeAssessmentController";
  import { mapGetters } from "vuex";
  import XCollapseCard from "@/components/XCollapseCard";
  import Vue from "vue";
  import { debounce, dateFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { isUserMenuControl } from "@/api/hr/ccpMenuController";
  import { 
    getUserTaskLists, 
  } from "@/api/hr/hrFileProcessController";

  export default {
    name: "EmployeeAssessment",
    components: {
      EmployeeAssessmentInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        isHasOwnerId: false,
        selectionVals: [],
        docEntryArr: [],//选中行的docEntry集合 
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          })
        },
        isShowDeleteAndRefresh: "refresh,delete",
        form: {
          userId: "",
          ownerId: "",
          employeeName: "",
          year1: null,
          month1: null,
          auditStatus: "",
        },
        queryParams: {
          ownerId: "", 
        },
        ownerIdParent: "",
        score: null,
        kpiScore: null,
        kpaScore: null,
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoFormProps: {},//传值到月度绩效明细得分栏
        infoPageVisible: false,
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit", isShowBtn: true },
          { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus", isShowBtn: true },
          {
            key: "Copy", label: "复制", type: "primary", icon: "el-icon-copy",
            isShowBtn: true
          },
          { key: "BatchAudit", label: "批量审批", type: "primary", icon: "el-icon-plus", isShowBtn: true },
        ],
        // 岗位，职级，薪等，薪挡，工资，档差，系数，备注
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
                        : row.auditStatus == "YS"
                        ? "确认(系统)"
                        : row.auditStatus == "Y2"
                          ? "确认(无需审批)"
                          : row.auditStatus == "N"
                            ? "驳回"
                            : "未申请审批";
            },
          },
          {
            prop: "appealResult",
            label: "申诉结果",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "contentConfirmFlag",
            label: "内容确认",
            minWidth: "60",
            align: "center",
            formatter(row) {
              return row.contentConfirmFlag == "N"
                ? "未确认" : row.contentConfirmFlag == "O"
                  ? "是" : row.contentConfirmFlag == "T"
                  ? "不确认" : row.contentConfirmFlag == "Y"
                    ? "确认" : "未确认"
            },
          },
          {
            prop: "confirmFlag",
            label: "得分确认",
            minWidth: "60",
            align: "center",
            formatter(row) {
              return row.confirmFlag == "N"
                ? "未确认" : row.confirmFlag == "YS"
                ? "确认(系统)" : row.confirmFlag == "Y"
                  ? "确认" : "未确认"
            }
          },
          {
            prop: "year1",
            label: "年度",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "month1",
            label: "月度",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "employeeName",
            label: "员工姓名",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "kpaPercent",
            label: "KPA占比",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "kpaScore",
            label: "KPA分值",
            minWidth: "60",
            align: "center",
            formatter: (row) => {
              return ((row.auditStatus === "Y" || row.auditStatus === "Y2" || row.auditStatus === "YS") &&  row.employeeId === this.userInfo.userId) || row.employeeId !== this.userInfo.userId ? 
              row.kpaScore : "**"
            }
          },
          {
            prop: "kpiPercent",
            label: "KPI占比",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "kpiScore",
            label: "KPI分值",
            minWidth: "60",
            align: "center",
            formatter: (row) => {
              return ((row.auditStatus === "Y" || row.auditStatus === "Y2" || row.auditStatus === "YS") &&  row.employeeId === this.userInfo.userId) || row.employeeId !== this.userInfo.userId ? 
              row.kpiScore : "**"
            }
          },
          {
            prop: "score",
            label: "得分",
            minWidth: "60",
            align: "center",
            formatter: (row) => {
              return ((row.auditStatus === "Y" || row.auditStatus === "Y2" || row.auditStatus === "YS") &&  row.employeeId === this.userInfo.userId) || row.employeeId !== this.userInfo.userId ? 
              row.score : "**"
            }
          },
          {
            prop: "assessmentGrade",
            label: "考核等级",
            minWidth: "60",
            align: "center",
            formatter: (row) => {
              return row.auditStatus === "Y" || row.auditStatus === "Y2" || row.auditStatus === "YS" ? 
              row.assessmentGrade : "**"
            }
          },
          {
            prop: "managerSign",
            label: "管理人签字",
            minWidth: "70",
            align: "center",
          },
          {
            prop: "managerSigndate",
            label: "管理人签字日期",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "post",
            label: "岗位",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "createName",
            label: "创建人",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "createTime",
            label: "创建时间",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "updateTime",
            label: "更新时间",
            minWidth: "120",
            align: "center",
          },
          // {
          //   prop: "auditDate",
          //   label: "审批时间",
          //   minWidth: "120",
          //   align: "center",
          // },
        ],
        rowData: {},
        // 自组件回调处理pageSize和pageNum不保存当前状态值
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
      };
    },
    // watch: {
    //   infoPageVisible: {
    //     handler(n,o) {
    //       if(n == true) {
    //         this.$refs.tableCard.clearSelection();
    //         this.rowData = null;
    //       }
    //     }
    //   },
    //   immediate: true,
    //   deep: true
    // },
    computed: {
      ...mapGetters(["userInfo"]),
      // 主表得分在员工登陆且审批状态为不确认时要隐藏起来
      isShowScoreInput() {
        if (this.infoForm.employeeId === this.userInfo.userId) {
          if (this.infoForm.auditStatus === "Y") {
            return true;
          } else {
            return false;
          }
        } else {
          return true;
        }
      }
    },
    created() {
      this.getAuditStatusIsConfirm();
      this.form.userId = this.userInfo.userId;
      this.queryParams = Object.assign(this.queryParams, {
        ...this.$route.query,
      });
      this.form.ownerId = this.queryParams.ownerId;
      // 如果是待办事项过来 ,隐藏增删改按钮
      if (this.form.ownerId !== "") {
        this.isShowDeleteAndRefresh = "refresh";
        this.isHasOwnerId = true;
        for (let item of this.btnGroup) {
          if (item.key !== 'View' && item.key !== 'BatchAudit') {
            item.isShowBtn = false;
          }
        }
      }
      else {
        this.getMenuList();
        for (let item of this.btnGroup) {
          if (item.key !== 'View' && item.key !== 'Copy') {
            item.isShowBtn = false;
          }
        }
      }
    },
    mounted() {
      this.getSelectData();
    },
    methods: {
      selectionChange(i) {
        this.selectionVals.push(...i);
      },
      fetchData: getEmployeeAssessmentList,
      cellStyles: cellStyle,
      getMenuList() {
        Promise.all([
          this.getReturnDelete(),
          this.getReturnAdd(),
          this.getReturnUpdate()
        ]).then(res => {
          this.$nextTick((_) => {
            if (res[0].data !== null) {
              this.isShowDeleteAndRefresh = "refresh,delete"
            } else {
              this.isShowDeleteAndRefresh = "refresh"
            }
            if (res[1].data !== null) {
              this.btnGroup[2].isShowBtn = true;
            } else {
              this.btnGroup[2].isShowBtn = false;
            }
            if (res[2].data !== null) {
              this.btnGroup[1].isShowBtn = true;
            } else {
              this.btnGroup[1].isShowBtn = false;
            }
          })
        });
      },
      // 新增、修改、删除权限函数
      getReturnAdd() {
        return isUserMenuControl("HR_EmployeeAssessment_Add");
      },
      getReturnDelete() {
        return isUserMenuControl("HR_EmployeeAssessment_Delete");
      },
      getReturnUpdate() {
        return isUserMenuControl("HR_EmployeeAssessment_Update");
      },
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      async getAuditStatusIsConfirm() {
        const { data: res } = await getEmployeeAssessmentList({
          ownerId: this.queryParams.ownerId,
          userId: this.userInfo.userId
        })
      },
      deleteData: deleteEmployeeAssessmentList,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 新增
      showInfoPage(key) {
        if (key !== "Add") {
          this.infoFormProps = this.rowData;
          this.ownerIdParent = this.queryParams.ownerId;
          if(this.form.ownerId !== "") {
            console.log('this.rowData', this.rowData);
          }
          
          if (key === "Update") {
            // 如果申请审批状态=未申请审批、驳回申请审批、确认申请审批其中之一，
            // 进一步判断内容确认是否为确认并且得分确认不为确认时，才能进行修改主从表
            if (this.rowData.auditStatus !== "Y" && this.rowData.auditStatus !== "Y2" && this.rowData.auditStatus !== "YS") {
              if (this.rowData.employeeId === this.userInfo.userId) {
                // 待解决
                if (this.rowData.contentConfirmFlag === "Y") {
                  this.$alert("内容已确认员工本人不可再修改信息", "提示", {
                    confirmButtonText: "确定",
                    type: 'warning'
                  });
                  key = "View";
                } else {
                  key = "Update";
                }
              } else {
                key = "Update";
              }
            } else {
              this.$alert("审批状态已确认不可修改信息", "提示", {
                confirmButtonText: "确定",
                type: 'warning'
              })
              key = "View";
            }
          }
          // if(this.isHasOwnerId === true) {
          if (this.selectionVals && this.selectionVals.length !== 0) {
            if(key === "BatchAudit") {
              this.selectionVals.forEach(item => {
                this.docEntryArr.push(item.docEntry);
              })
              this.selectionVals = [];
              this.doApply();
              return
            }
            this.infoOid = this.rowData.oid;
          } else if(this.selectionVals === null) {
            this.$alert("请选择一条数据", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
            return;
          }
          if (this.rowData.oid) {
            this.infoOid = this.rowData.oid;
          } else {
            this.$alert("请选择一条数据","提示", { 
              confirmButtonText: "确定",
              type: 'warning' 
            })
            return;
          }
        } else {
          this.infoOid = "";
        }
        this.optype = key;
        if (this.form.ownerId !== "") {
          this.optype = "Audit";
        }
        this.infoPageVisibleKey = new Date().getTime();
        this.infoPageVisible = true;
      },
      //审批
      doApply() {
        getUserTaskLists(
          this.docEntryArr.join(","),
          "employeeAssessment",
        ).then(res => {
          const idListBat = res.data.map(item => {
            return item.id;
          })
          fileBatAudit({idList: idListBat.join(",")})
          .then(res => {
            if(res.code == 1) {
              this.$message.success("批量审批成功!");
            }
            this.getData();
          })
        })
      },
      // 修改
      handleUpdate() {
        this.optype = "edit";
        // 判断是否从待办事项进入
        if (this.form.ownerId != "") {
          this.optype = "audit";
        }
        this.infoPageVisible = true;
      },
      handleToolBtnClick(key) {
        this.showInfoPage(key);
        this.handleCopy("Copy");
      },
      handleCopy(key) {
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ])
        this.selectData = {
          auditStatusList: results[0].data
        }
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
    transition: all 0.5s;
  }

  .slide-enter,
  .slide-leave-active {
    opacity: 0;
    transform: translate3d(20px, 0, 0);
  }

  .isConfirm-color-blue {
    color: #409EFF;
  }

  ::v-deep {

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