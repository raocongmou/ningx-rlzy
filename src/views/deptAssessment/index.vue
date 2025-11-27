<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="职能部门考评汇总表" :default-visible="true" @collapse="(_) => $refs.tableCard.doLayout()">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="年度" prop="year1">
                    <el-input :maxlength="30" v-model="form.year1"></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="6">
                  <el-form-item label="月度" prop="month1">
                    <el-input :maxlength="30" v-model="form.month1"></el-input>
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
          :extraParam="form" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small"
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
          :deleteList="deleteData" 
          :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <dept-assessment-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid"
        :optype="optype">
      </dept-assessment-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
  import * as api from "@/api/hr/employeeAssessmentVoucher.js";
  import { mapGetters } from "vuex";
  import { cellStyle } from "@/utils/cellStyle";
  import XCollapseCard from "@/components/XCollapseCard";
  import { isUserMenuControl } from "@/api/hr/ccpMenuController";
  import deptAssessmentInfo from "./deptAssessmentInfo";
  import { getDeptNameList } from "@/api/hr/hrDepartmentController";
  export default {
    name: "deptAssessment",
    components: { XCollapseCard, deptAssessmentInfo },
    data() {
      return {
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, defalut: () => [] }, //部门名称
          }),
        },
        isShowDeleteAndRefresh: "refresh,delete",
        form: {
          docEntry: "",
          docNo: '',
          deptId: "",
          deptName: "",
          employeeId: "",
          employeeName: "",
          year1: null,
          month1: null,
          auditName: "",
          auditBy: "",
          auditDate: '',
          userId: "",
          ownerId: "",
        },
        queryParams: {
          ownerId: "",
        },
        infoPageVisibleKey: "",
        optype: "add",
        infoPageVisible: false,
        btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          { key: "Add", label: "生成", type: "primary", icon: "el-icon-plus", isShowBtn: true },
        ],
        columns: [
          { type: "index", label: "序号", minWidth: "60", align: "center" },
          {
            prop: "auditStatus",
            label: "审批状态",
            minWidth: "150",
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
          { prop: "year1", label: "年度", minWidth: "100", align: "center" },
          { prop: "month1", label: "月度", minWidth: "100", align: "center" },
          { prop: "createTime", label: "创建时间", minWidth: "120", align: "center" },
          { prop: "auditName", label: "审批人", minWidth: "150", align: "center" },
          // { prop: "auditTime", label: "审批时间", minWidth: "120", align: "center" },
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
      this.form.employeeId = this.userInfo.userId;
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
      // 新增、修改、删除权限函数
      getMenuList() {
        Promise.all([
          this.getReturnDelete(),
          this.getReturnAdd(),
          // this.getReturnUpdate()
        ]).then(res => {
          this.$nextTick((_) => {
            if (res[0].data !== null) {
              this.isShowDeleteAndRefresh = "refresh,delete"
            } else {
              this.isShowDeleteAndRefresh = "refresh"
            }
            if (res[1].data !== null) {
              this.btnGroup[1].isShowBtn = true;
            } else {
              this.btnGroup[1].isShowBtn = false;
            }
            // if (res[2].data !== null) {
            //   this.btnGroup[1].isShowBtn = true;
            // } else {
            //   this.btnGroup[1].isShowBtn = false;
            // }
          })
        });
      },
      // 新增、修改、删除权限函数
      getReturnAdd() {
        return isUserMenuControl("HR_DeptAssessment_Add");
      },
      getReturnDelete() {
        return isUserMenuControl("HR_DeptAssessment_Delete");
      },
      // getReturnUpdate() {
      //   return isUserMenuControl("HR_DeptAssessment_Update");
      // },
      cellStyles: cellStyle,
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      // 用户管理
      fetchData: api.getEmployeeAssessmentVoucherList,
      deleteData: api.deleteEmployeeAssessmentVoucherList,
      getData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
        this.form.deptId = "";
      },
      // 新增
      showInfoPage(key) {
        if (key !== "Add") {
          // if (key === "Update") {
          //   if (this.rowData.auditStatus !== "D" && this.rowData.auditStatus !== "N") {
          //     this.$message({
          //       type: "warning",
          //       message: "除未审批状态,其余状态均不可修改信息!",
          //     });
          //     key = "View";
          //   }
          // }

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
      handleToolBtnClick(key) {
        this.showInfoPage(key);
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([getDeptNameList({})]);
        console.log(results[0].data);

        this.selectData = {
          deptNameList: results[0].data,
        };
      },
    },
    mounted() {
      this.getSelectData();
      this.getData();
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