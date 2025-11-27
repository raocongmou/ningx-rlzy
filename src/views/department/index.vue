<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="部门信息" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="部门编码" prop="deptCode">
                    <el-input
                      :maxlength="30"
                      v-model="form.deptCode"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="部门名称" prop="deptName">
                    <el-input
                      :maxlength="30"
                      v-model="form.deptName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="部门类型" prop="deptType">
                    <el-input
                      :maxlength="30"
                      v-model="form.deptType"
                    ></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="6">
                  <el-form-item label="部门状态" prop="deptStatus">
                    <el-input
                      :maxlength="30"
                      v-model="form.deptStatus"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="text-align: right">
                <el-button @click="getData" type="primary" size="small"
                  >搜索</el-button
                >
                <el-button @click="resetForm" type="defalut" size="small"
                  >清除</el-button
                >
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="form"
          :extraBtns="btnGroup"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :columns="columns"
          height="360"
          :deleteList="deleteData"
          :getList="fetchData"
        >
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <department-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      >
      </department-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import * as api_hr from "@/api/hr/hrDepartmentController";
import DepartmentInfo from "./DepartmentInfo";
import XCollapseCard from "@/components/XCollapseCard";
export default {
  name: "reviewSetting",
  components: {
    DepartmentInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        // 放出来的字段
        reviewrType: "",
        status: "",
        createName: "",
        // 部门管理字段
        deptId: "",
        deptCode: "",
        deptName: "",
        abbrName: "",
        deptType: "",
        vendorNo: "",
        companyId: "",
        deptLevel: "",
        parentId: "",
        managerId: "",
        startDate: "",
        endDate: "",
        fullName: "",
        remark: "",
        createBy: "",
        createName: "",
        createTime: "",
        updateBy: "",
        updateName: "",
        // 放出来的字段
        updateTime: "",
        fromDate: "",
        toDate: "",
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
          prop: "deptCode",
          label: "部门编码",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "deptName",
          label: "部门名称",
          minWidth: "130",
          align: "center",
        },
        // { prop: "abbrName", label: "简称", minWidth: "100", align: "center" },
        {
          prop: "deptType",
          label: "部门类型",
          formatter: (row, column, cellValue, index) => {
            return { 1: '职能部门',2: '业务部门' }[cellValue]
          },
          minWidth: "100",
          align: "center",
        },
        {
          prop: "managerId",
          label: "管理员",
          minWidth: "100",
          align: "center",
        },

        {
          prop: "startDate",
          label: "启用日期",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "endDate",
          label: "终止日期",
          minWidth: "100",
          align: "center",
        },
        { prop: "fullName", label: "全称", minWidth: "130", align: "center" },
        { prop: "remark", label: "备注", minWidth: "100", align: "center" },
        {
          prop: "createName",
          label: "创建人",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "createTime",
          label: "创建时间",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "updateName",
          label: "更新人",
          minWidth: "100",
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
  methods: {
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    // 用户管理
    fetchData: api_hr.getDepartmentList,
    deleteData: api_hr.delDepartment,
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
