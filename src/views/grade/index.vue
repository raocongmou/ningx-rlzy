<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <table-card ref="tableCard" class="x-table-card--normal" border stripe size="small" :extraBtns="btnGroup"
          @extraBtnAction="handleToolBtnClick" @currentChange="handleCurrentChange" @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange" :paginationParam="pageData" btnGroup="refresh,delete"
          row-class-name="text-center" header-cell-class-name="text-center" actionColumnWidth="80" :columns="columns"
          height="360" :deleteList="deleteData" :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <grade-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid" :optype="optype">
      </grade-info>
    </transition>
    <!-- </the-page> -->
  </div>
</template>
<script>
  import GradeInfo from "./GradeInfo";
  import {
    getSalaryStandardList,
    deleteSalaryStandardList,
  } from "@/api/hr/hrSalaryStandardController";

  export default {
    name: "Grade",
    components: {
      GradeInfo,
    },
    data() {
      const h = this.$createElement;
      return {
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
        // 岗位，职级，薪等，薪挡，工资，档差，系数，备注
        columns: [
          {
            prop: "salaryType",
            label: "薪酬类型",
            minWidth: "150",
            align: "center",
            formatter(row) {
              return row.salaryType == "year1"
                ? "年薪及参照年薪制"
                : row.salaryType == "month"
                  ? "管理岗位工资加绩效奖金制"
                  : row.salaryType == "year2"
                    ? "固定年收入制"
                    : row.salaryType == "month3"
                      ? "业务岗位工资加绩效奖金制"
                      : null;
            },
          },
          {
            prop: "docTitle",
            label: "备注",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "createName",
            label: "创建人",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "createTime",
            label: "创建时间",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "updateName",
            label: "更新人",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "updateTime",
            label: "更新时间",
            minWidth: "150",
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
    methods: {
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      fetchData: getSalaryStandardList,
      deleteData: deleteSalaryStandardList,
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
</style>