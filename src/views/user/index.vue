<template>
  <div>
  <!-- <the-page> -->
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="员工信息" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="部门名称" prop="deptId">
                    <el-select v-model="form.deptId" clearable>
                      <el-option
                        :label="option.fullName"
                        :value="option.deptId"
                        v-for="(option, index) in selectData.deptNameList"
                        :key="index"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="员工编码" prop="employeeCode">
                    <el-input
                      :maxlength="20"
                      v-model="form.employeeCode"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="员工姓名" prop="employeeName">
                    <el-input
                      :maxlength="20"
                      v-model="form.employeeName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="职务" prop="title">
                    <el-input :maxlength="20" v-model="form.title"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="员工状态" prop="employeeStatus">
                    <x-filter-select
                      v-model="form.employeeStatus"
                      :list="localDataSource.employeeStatus"
                    >
                    </x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="18" style="text-align: right">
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
          class="x-table-card--normal"
          border
          stripe
          :fit="true"
          size="small"
          :extraParam="form"
          :extraBtns="btnGroup"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          btnGroup="refresh,delete,export,ExportExcel"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          :deleteList="deleteData"
          :exportList="exportData"
          @extraBtnAction="handleToolBtnClick"
          :getList="fetchData"
          @transformProps="transformProps"
          :rowDataList="rowDataList"
          :tHeader="tHeader"
          :filterVal="filterVal"
          :filename="filename"
        />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <user-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :employeeIdSon="employeeIdSon"
        :parentInfoForm="parentInfoForm"
        :optype="optype"
        :parentSalaryType="salaryType"
      />
    </transition>
    <annual-assessment-model 
      :parentOuterVisible="outerVisible"
      v-if="outerVisible"
      :parentInfoForms="parentInfoForms"
      @handleCloseDia="handleCloseDia"
    />
</div>
</template>
<script>
import * as api_hr from "@/api/hr/hrEmployeeController";
import UserInfo from "./UserInfo";
import localDataSource from "./localDataSource";
import XCollapseCard from "@/components/XCollapseCard";
import { getDeptNameList } from "@/api/hr/hrDepartmentController";
import { getPostName } from '@/api/hr/hrPostController';
import AnnualAssessmentModel from "./annualAssessmentModel";
// import * as selectApi from '@/api/hr/hrStandardCodeController'
export default {
  name: "User",
  components: {
    UserInfo,
    AnnualAssessmentModel,
    XCollapseCard,
  },
  data() {
    const h = this.$createElement;
    return {
      outerVisible: false,
      parentInfoForm: {},
      parentInfoForms: {},
      // formItem: {
      //   employeeId: "",
      //   type1: "",
      // },
      // rules: {
      //   type1: [{ required: true, message: "人员类型不能为空!", trigger: "blur" }],
      // },
      // 选项框select
      selectData: {
        type: Object,
        defalut: () => ({
          deptNameList: { type: Array, defalut: () => [] }, //部门名称
          postList: { type: Array, defalut: () => ([]) }, //岗位
        }),
      },
      form: {
        // 用户管理
        deptId: "",
        employeeCode: "",
        employeeName: "",
        employeeStatus: "",
        title: "",
        // grade: "",
      },
      infoOid: "",
      infoPageVisibleKey: "",
      optype: "add",
      infoPageVisible: false,
      // actionColumns: [
      // { key: "Classification", label: "人员分级" },
      // ],
      btnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
        { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",isShowBtn: true },
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",isShowBtn: true },
        { key: "GradeSupervisor", label: "分级主管", type: "primary", icon: "el-icon-user", isShowBtn: true}
      ],
      columns: [
        {
          prop: "employeeCode",
          label: "员工编码",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "employeeName",
          label: "员工姓名",
          minWidth: "120",
          align: "center",
        },
        { 
          prop: "post", 
          label: "岗位", 
          minWidth: "120", 
          align: "center",
          // formatter: (row, col, cell) => {
          //   let cellVal = null;
          //   this.selectData.postList.forEach(item => {
          //     if(item.postId === cell) {
          //       cellVal = item.postName;
          //     }
          //   });
          //   return cellVal;
          // } 
        },
        {
          prop: "deptName",
          label: "部门名称",
          minWidth: "150",
          align: "center",
        },
        { prop: "phone", label: "联系方式", minWidth: "180", align: "center" },
        {
          prop: "gender",
          label: "性别",
          minWidth: "80",
          align: "center",
          formatter(row) {
            return row.gender == "M"
              ? "男"
              : row.gender == "F"
              ? "女"
              : "未填写";
          },
        },
        {
          prop: "employeeStatus",
          label: "员工状态",
          minWidth: "80",
          align: "center",
          formatter(row) {
            return row.employeeStatus == 1
              ? "全职"
              : row.employeeStatus == 2
              ? "聘用"
              : row.employeeStatus == 3
              ? "兼职"
              : row.employeeStatus == 4
              ? "离职"
              : row.employeeStatus == 5
              ? "劳务派遣"
              : row.employeeStatus == 6
              ? "实习"
              : row.employeeStatus == 7
              ? "退休返聘"
              : null;
          },
        },
        {
          prop: "professional",
          label: "职称",
          minWidth: "310",
          align: "center",
        },
        {
          prop: "education",
          label: "学历",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "fullTime",
          label: "学历获取方式",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "graduateInstitution",
          label: "毕业学校",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "specialty",
          label: "专业",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "postType",
          label: "岗位类型",
          formatter(row) {
            return row.postType == "manger"
              ? "管理岗"
              : row.postType == "business"
              ? "业务岗"
              : null;
          },
          minWidth: "120",
          align: "center",
        },
        // { prop: "post", label: "岗位", minWidth: "310", align: "center" },
        {
          prop: "grade",
          label: "职级",
          minWidth: "100",
          align: "center",
          formatter(row) {
            return row.grade == 1
              ? "一级"
              : row.grade == 2
              ? "二级"
              : row.grade == 3
              ? "三级"
              : row.grade == 4
              ? "四级"
              : row.grade == 5
              ? "五级"
              : row.grade == 6
              ? "六级"
              : row.grade == 7
              ? "七级"
              : null;
          },
        },
        { prop: "salaryStandard", label: "工资标准", minWidth: "80", align: "center" },
        {
          prop: "salaryType",
          label: "薪酬模式",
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
          prop: "hireDate",
          label: "入职日期",
          minWidth: "120",
          align: "center",
        },
        { prop: "workYear", label: "司龄", minWidth: "120", align: "center" },
        {
          prop: "leaveDate",
          label: "离职日期",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "employmentMode",
          label: "用工方式",
          minWidth: "150",
          align: "center",
          resizable: true,
        },
      ],
      employeeIdSon: "",
      rowData: {},
      salaryType: "",
      localDataSource: localDataSource,
      // 自组件回调处理pageSize和pageNum不保存当前状态值
      pageData: {
        pageSize: 10,
        pageNum: 1,
      },
      rowDataList: [],
      tHeader: [],
      filterVal: [],
      filename: ""
    };
  },
  methods: {
    transformProps(props) {
      // 处理导出excel
      this.filterVal = ['order'];
      this.tHeader = ["序号"];
      this.rowDataList = [];
      this.filename = (this.form.deptName?this.form.deptName:'') + 
                      (this.form.employeeCode?this.form.employeeCode:'') +
                      (this.form.employeeName?this.form.employeeName:'') +
                      (this.form.title?this.form.title:'') 
                      + '用户管理';
      this.columns.forEach(item => {
        this.tHeader.push(item.label);
        this.filterVal.push(item.prop);
      })
      props.data.forEach((item, index) => {
        let baseDetail = Object.assign({});
        baseDetail.order = index + 1;
        this.columns.forEach(iten => {
          baseDetail[iten.prop] = item[iten.prop];
        })
        this.rowDataList.push(baseDetail);
      })
    },
    handleCloseDia(e) {
      this.outerVisible = e;
    },
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    // 用户管理
    // 获取用户列表
    fetchData: api_hr.getEmployeeList,
    // 删除用户
    deleteData: api_hr.delEmployee,
    // 导出
    exportData: api_hr.exportToExcel,
    getData() {
      this.$refs.tableCard.query();
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if(key === "GradeSupervisor") {
          this.parentInfoForms = this.rowData;
          this.outerVisible = true;
          return
        }
        if (this.rowData.oid) {
          this.infoOid = this.rowData.oid;
          this.employeeIdSon = this.rowData.employeeId;
          this.parentInfoForm = this.rowData;
          this.salaryType = this.rowData.salaryType;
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
    handleActions(key, row) {
      this["handle" + key](row);
    },
    // 人员分级
    // async handleClassification(row) {
    //   this.classicalVisible = true;
    //   this.formItem.employeeId = row.employeeId;
    //   this.formItem.type1 = row.type1;
    // },
    submitItem() {
      this.$refs.formItem.validate(async valid => {
        if (valid) {
          const res = await api_hr.updateEmployeeType1({
            employeeId: this.formItem.employeeId,
            type1: this.formItem.type1
          });
          if(res.code === 1) {
            this.$alert("修改成功!");
          }
          this.getData();
          // this.formItem.type1 = res.data.type1;
          this.classicalVisible = false;
        }
      })
    },
    changeDetailBank(e) {
      if(e == '1') {
        this.formItem.type1 = '经理';
      } else if(e == '2') {
        this.formItem.type1 = '副经理';
      } else if(e == '3') {
        this.formItem.type1 = '主管';
      } else if(e == '4') {
        this.formItem.type1 = '员工';
      } else if(e == '9') {
        this.formItem.type1 = '总经理室领导';
      }
    },
    closeDetail() {
      this.classicalVisible = false;
    },
    // 修改
    // handleUpdate() {
    //   this.optype = "edit";
    //   this.infoPageVisible = true;
    // },
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
    // 下拉框接口调用
    async getSelectData() {
      const results = await Promise.all([
        getDeptNameList({}),
        getPostName({}),
      ]);
      this.selectData = {
        deptNameList: results[0].data,
        postList: results[1].data,
      };
    },
  },
  mounted() {
    this.getData();
    this.getSelectData();
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated() {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.doLayout();
    }
  }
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
