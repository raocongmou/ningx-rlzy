<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <!-- <div class="formBox topForm">
          
        </div> -->
        <table-card 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small" 
          :cell-style="cellStyles" 
          :extraParam="form"
          :extraBtns="btnGroup" 
          @extraBtnAction="handleToolBtnClick" 
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange" 
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData"
          :btnGroup="isShowDeleteAndRefresh" 
          row-class-name="text-center" 
          header-cell-class-name="text-center"
          :columns="columns" 
          height="360" 
          :deleteList="deleteData" 
          :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <annual-assessment-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid"
      @commitParentEvent="receiveSonProps"
        :optype="optype" />
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
  import * as api_hr from "@/api/hr/hrAnnualAssessmentController";
  import AnnualAssessmentInfo from "./AnnualAssessmentInfo";
  import { isUserMenuControl } from "@/api/hr/ccpMenuController";
  import XCollapseCard from "@/components/XCollapseCard";
  import { mapGetters } from "vuex";
  import { cellStyle } from "@/utils/cellStyle";

  export default {
    name: "AnnualAssessment",
    components: {
      AnnualAssessmentInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        isShowDeleteAndRefresh: "refresh,delete",
        form: {
          userId: "",
          ownerId: "",
          // employeeName: "",
          // year1: dateFormat(new Date(), "yyyy"),
          // month1: null,
          // auditStatus: "",
        },
        queryParams: {
          ownerId: "",
        },
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoPageVisible: false,
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          {
            key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",
            isShowBtn: true
          },
          {
            key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
            isShowBtn: true
          }
        ],
        columns: [
          {
            prop: "auditStatus", 
            label: "审批状态",
            minWidth: "80",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请"
                : row.auditStatus == "S"
                  ? "已申请"
                  : row.auditStatus == "UP"
                    ? "上报"
                    : row.auditStatus == "Y"
                      ? "确认"
                      : row.auditStatus == "N"
                        ? "驳回"
                        : "未申请";
            },
          },
          {
            prop: "year1",
            label: "年度",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeName",
            label: "员工姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "deptName",
            label: "部门",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "post",
            label: "岗位",
            minWidth: "120",
            align: "center",
          },
          // {
          //   prop: "type1",
          //   label: "岗位类型",
          //   minWidth: "120",
          //   align: "center",
          // },
          {
            prop: "score",
            label: "总得分",
            minWidth: "80",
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
          {
            prop: "updateName",
            label: "更新人",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "updateTime",
            label: "更新时间",
            minWidth: "120",
            align: "center",
          },
        ],
        rowData: {},
        // 自组件回调处理pageSize和pageNum不保存当前状态值
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
      };
    },
    computed: {
      ...mapGetters(["userInfo"]),
    },
    created() {
      this.form.userId = this.userInfo.userId;
      this.queryParams = Object.assign(this.queryParams, {
        ...this.$route.query,
      });
      this.form.ownerId = this.queryParams.ownerId;
      // 如果是待办事项过来 ,隐藏增删改按钮
      if (this.form.ownerId !== "") {
        this.isShowDeleteAndRefresh = "refresh"
        for (let item of this.btnGroup) {
          if (item.key !== 'View') {
            item.isShowBtn = false
          }
        }
      }
      else {
        this.getMenuList();
      }
    },
    methods: {
      cellStyles: cellStyle,
      // 新增、修改、删除权限函数
      getMenuList() {
        Promise.all([
          this.getReturnDelete(),
          this.getReturnAdd(),
          this.getReturnUpdate()
        ]).then(res => {
          this.$nextTick((_) => {
            console.log(res[0].data);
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
        return isUserMenuControl("HR_AnnualAssessment1_Add");
      },
      getReturnDelete() {
        return isUserMenuControl("HR_AnnualAssessment1_Delete");
      },
      getReturnUpdate() {
        return isUserMenuControl("HR_AnnualAssessment1_Update");
      },
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      // 平台公司api列表获取/删除
      fetchData: api_hr.getAnnualAssessmentList,
      deleteData: api_hr.delAnnualAssessment,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 新增
      showInfoPage(key) {
        if (key !== "Add") {
          if (key === "Update") {
            if (this.rowData.auditStatus !== "D" && this.rowData.auditStatus !== "N") {
              this.$alert("除未审批状态,其余状态均不可修改信息!","提示", { 
                confirmButtonText: "确定",
                type: 'warning' 
              });
              key = "View";
            }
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