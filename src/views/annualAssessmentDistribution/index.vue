<template>
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <table-card 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small" 
          :extraBtns="btnGroup"
          :cell-style="cellStyles" 
          @extraBtnAction="handleToolBtnClick" 
          :extraParam="form"
          @currentChange="handleCurrentChange" 
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData" 
          :btnGroup="isShowDeleteAndRefresh"
          row-class-name="text-center" 
          header-cell-class-name="text-center" 
          :columns="columns"
          :getList="fetchData"
          :deleteList="deleteData"
          />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <annual-assessment-distribution-info 
        @handleCancel="infoPageVisible = false" 
        v-if="infoPageVisible" 
        :oid="infoOid" 
        @commitParentEvent="receiveSonProps"
        :optype="optype"
        />
    </transition>
  </div>
</template>
<script>
  import AnnualAssessmentDistributionInfo from "./AnnualAssessmentDistributionInfo";
  import {
    getAnnualAssessmentDistributionList,
    delAnnualAssessmentDistribution
  } from "@/api/hr/hrAnnualAssessmentDistributionController";
  import { mapGetters } from "vuex";
  import { isUserMenuControl } from "@/api/hr/ccpMenuController"; 
  import { cellStyle } from "@/utils/cellStyle";

  export default {
    name: "AnnualAssessmentDistribution",
    components: {
      AnnualAssessmentDistributionInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        infoPageVisibleKey: "",
        optype: "add",
        infoOid: "",
        infoPageVisible: false,
        form: {
          userId: "",
          ownerId: ""
        },
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit", isShowBtn: true },
          { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus", isShowBtn: true }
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
                    : row.auditStatus == "YS"
                      ? "确认(系统)"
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
            minWidth: "150",
            align: "center",
          },
          {
            prop: "auditName",
            label: "审批人",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "remark",
            label: "备注",
            minWidth: "150",
            align: "center",
          }
        ],
        rowData: {},
        pageData: {
          pageSize: 10,
          pageNum: 1,
        },
        queryParams: {
          ownerId: "",
        },
        isShowDeleteAndRefresh: "refresh,delete",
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
      if(this.queryParams.ownerId !== "") {
        this.parentOwnerId = this.queryParams.ownerId;
      } else {
        this.parentOwnerId = "";
      }
      this.form.ownerId = this.queryParams.ownerId;
      // // 如果是待办事项过来 ,隐藏增删改按钮
      if (this.form.ownerId !== "") {
        this.isHasOwnerId = true;
        this.isShowDeleteAndRefresh = "refresh"
        for (let item of this.btnGroup) {
          if (item.key !== 'View') {
            item.isShowBtn = false
          }
        }
      }
      else {
        this.getMenuList();
        for (let item of this.btnGroup) {
          if (item.key !== 'View') {
            item.isShowBtn = false;
          }
        }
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
        return isUserMenuControl("HR_AnnualAssessmentDist_Add");
      },
      getReturnDelete() {
        return isUserMenuControl("HR_AnnualAssessmentDist_Delete");
      },
      getReturnUpdate() {
        return isUserMenuControl("HR_AnnualAssessmentDist_Update");
      },
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      fetchData: getAnnualAssessmentDistributionList,
      deleteData: delAnnualAssessmentDistribution,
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
        if(this.form.ownerId !== "") {
          this.optype = "Audit";
        }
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