<template>
  <!-- <the-page> -->
  <div> 
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="月度计划信息查询" :default-visible="true">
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
                  :class="this.form.auditStatus === 'Y' || this.form.auditStatus === 'Y2' 
                  || this.form.auditStatus === 'YS' ? 'font-color-blue' 
                  : this.form.auditStatus === 'N' ? 'font-color-red' 
                  : ''"
                  :span="6"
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
          :cell-style="cellStyles" 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small"
          :checkFirstAfterRefresh="true" 
          :extraParam="form" 
          :extraBtns="btnGroup" 
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange" 
          :btnGroup="isShowDeleteAndRefresh" 
          row-class-name="text-center"
          header-cell-class-name="text-center" 
          @pageSizeChange="pageSizeChange" 
          @currentPageNumChange="currentPageNumChange" 
          :paginationParam="pageData"
          actionColumnWidth="160px" 
          :columns="columns" 
          :showSelection="isHasOwnerId"
          :defaultCkFirstItem="!isHasOwnerId"
          @selectionChange="selectionChange"
          height="360"
          :deleteList="deleteData" 
          :getList="fetchData"
        />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <employee-schedule-info 
        @handleCancel="infoPageVisible = false" 
        v-if="infoPageVisible" :oid="infoOid"
        :transformPropsData="transformPropsData"
        :parentEmployeeId="parentEmployeeId" 
        :parentDeptId="parentDeptId" 
        :parentDeptName="parentDeptName"
        :parentPost="parentPost" 
        :parentEmployeeName="parentEmployeeName" 
        :optype="optype" 
      />
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
  import EmployeeScheduleInfo from "./EmployeeScheduleInfo";
  import { getEmployeeInfo } from "@/api/hr/hrEmployeeController";
  import XCollapseCard from "@/components/XCollapseCard";
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import {
    getEmployeeAssessmentList,
    deleteEmployeeAssessmentList,
    fileBatAudit
  } from "@/api/hr/hrEmployeeScheduleController";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import { isUserMenuControl } from "@/api/hr/ccpMenuController"; 
  import { getUserTaskLists } from "@/api/hr/hrFileProcessController";

  export default {
    name: "EmployeeSchedule",
    components: {
      EmployeeScheduleInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          })
        },
        isHasOwnerId: false,
        selectionVals: [],
        docEntryArr: [],//选中行的docEntry集合 
        isAdd: false,
        isDelete: false,
        isUpdate: false,
        isShowDeleteAndRefresh: "refresh,delete",
        // 传值初始化
        parentEmployeeId: "",
        parentDeptId: "",
        parentDeptName: "",
        parentPost: "",
        parentEmployeeName: "",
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
          },
          {
            key: "Copy", label: "复制", type: "primary", icon: "el-icon-copy",
            isShowBtn: true
          },
          { key: "BatchAudit", label: "批量审批", type: "primary", icon: "el-icon-plus", isShowBtn: true },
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
            label: "考核年份",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "month1",
            label: "考核月度",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "employeeName",
            label: "员工姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "post",
            label: "岗位",
            minWidth: "150",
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
            minWidth: "150",
            align: "center",
          },
          {
            prop: "updateTime",
            label: "更新时间",
            minWidth: "150",
            align: "center",
          },
          // {
          //   prop: "auditDate",
          //   label: "审批时间",
          //   minWidth: "150",
          //   align: "center",
          // },
        ],
        rowData: {},
        // 自组件回调处理pageSize和pageNum不保存当前状态值
        pageData: {
          pageSize: 50,
          pageNum: 1,
        },
        transformPropsData: []
      };
    },
    computed: {
      ...mapGetters(["userInfo"]),
    }, 
    mounted() {
      this.getSelectData();
    },
    created() {
      this.form.userId = this.userInfo.userId;
      this.queryParams = Object.assign(this.queryParams, {
        ...this.$route.query,
      });
      this.form.ownerId = this.queryParams.ownerId;
      // 如果是待办事项过来 ,隐藏增删改按钮
      if (this.form.ownerId !== "") {
        this.isHasOwnerId = true;
        this.isShowDeleteAndRefresh = "refresh"
        for (let item of this.btnGroup) {
          if (item.key !== 'View' && item.key !== "BatchAudit") {
            item.isShowBtn = false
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
    // 缓存触发时对table重排避免布局错乱bug
    activated() {
      if (this.$refs.tableCard) {
        this.$refs.tableCard.doLayout();
      }
    },
    methods: {
      // 多选表格事件处理
      selectionChange(i) {
        this.selectionVals.push(...i);
      },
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
        return isUserMenuControl("HR_EmployeeSchedule_Add");
      },
      getReturnDelete() {
        return isUserMenuControl("HR_EmployeeSchedule_Delete");
      },
      getReturnUpdate() {
        return isUserMenuControl("HR_EmployeeSchedule_Update");
      },
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      fetchData: getEmployeeAssessmentList,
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
          if (key === "Update") {
            if (this.rowData.auditStatus !== "D" && this.rowData.auditStatus !== "N") {
              this.$alert("除未审批状态,其余状态均不可修改信息!","提示", { 
                confirmButtonText: "确定",
                type: 'warning' 
              });
              key = "View";
            }
          }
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
      //批量审批
      doApply() {
        getUserTaskLists(
          this.docEntryArr.join(","),
          "employeeSchedule",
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
      handleCurrentChange(row) {
        this.rowData = row;
      },
      // 获取员工信息接口取到相关信息
      async getEmployeeData() {
        const { data: res } = await getEmployeeInfo({ employeeId: this.userInfo.userId })
        this.parentEmployeeId = res.employeeId;
        this.parentDeptId = res.deptId;
        this.parentDeptName = res.deptName;
        this.parentPost = res.post;
        this.parentEmployeeName = res.employeeName;
      },
      handleCopy(key) {
        this.getEmployeeData();
      },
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