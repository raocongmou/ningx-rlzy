<template>
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="salaryVisible">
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
          btnGroup="refresh"
          :actionColumns="actionColumns"
          actionColumnWidth="80px"
          @action="handleActions"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          :getList="parentInfoType !== 'Add' ? fetchData : this.getNullFun()"
        />
      </div>
    </transition>
    
    <div>
      <div class="el-dialog-div">
        <el-dialog :visible.sync="salaryInfoVisible" width="400px" :title="infoTitle">
          <div style="text-align: right; padding: 0 10px 0 10px;">
            <el-button v-if="this.optype !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
            <el-button @click="backUser" type="defalut" size="small">返回</el-button>
          </div>
          <div class="table-box detailForm" style="margin-top: 0px">
            <el-form 
              style="padding-bottom: 0;" 
              ref="infoForm" 
              :model="infoForm" 
              :disabled="this.optype === 'View'"
              :rules="rules" 
              label-width="100px" 
              size="small"
            >
              <el-row>
                <el-col :span="11">
                  <el-form-item label="调整前部门" prop="deptName">
                    <el-input 
                      type="text"
                      v-model="infoForm.deptName"
                      disabled
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整后部门" prop="newDeptName">
                    <el-select 
                      v-model="infoForm.newDeptName" 
                      cleable 
                      @change="changeNewDeptName"
                    >
                      <el-option 
                        :label="option.deptName" 
                        :value="option.deptName"
                        v-for="(option,index) in selectData.deptNameList" 
                        :key="index" 
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整前员工状态" prop="employeeStatus">
                    <el-select v-model="infoForm.employeeStatus" disabled>
                      <el-option :label="option.codeValue" :value="Number(option.codeId)"
                        v-for="option in selectData.employeeStatusList" :key="option.codeId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整后员工状态" prop="newEmployeeStatus">
                    <el-select v-model="infoForm.newEmployeeStatus" cleable>
                      <el-option :label="option.codeValue" :value="Number(option.codeId)"
                        v-for="option in selectData.employeeStatusList" :key="option.codeId" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整前计薪归属" prop="companyName">
                    <el-select v-model="infoForm.companyName" disabled>
                      <el-option :label="option.companyName" :value="option.companyName"
                        v-for="(option,index) in selectData.companyNameList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整后计薪归属" prop="newCompanyName">
                    <el-select v-model="infoForm.newCompanyName" cleable @change="changeNewCompanyName">
                      <el-option :label="option.companyName" :value="option.companyName"
                        v-for="(option,index) in selectData.companyNameList" :key="index" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整前入职日期" prop="hireDate">
                    <el-date-picker 
                      disabled
                      v-model="infoForm.hireDate" 
                      type="date" 
                      placeholder="选择日期" 
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整后入职日期" prop="newHireDate">
                    <el-date-picker 
                      v-model="infoForm.newHireDate" 
                      type="date" 
                      placeholder="选择日期" 
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整前岗位" prop="post">
                    <el-select disabled v-model="infoForm.post" clearable>
                      <el-option 
                        :label="option.postName" 
                        :value="option.postName" 
                        v-for="option in selectData.postList" 
                        :key="option.postName">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="调整后岗位" prop="newPost">
                    <el-select v-model="infoForm.newPost" clearable>
                      <el-option 
                        :label="option.postName" 
                        :value="option.postName" 
                        v-for="option in selectData.postList" 
                        :key="option.postName">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="变动日期" prop="docDate">
                    <el-date-picker 
                      v-model="infoForm.docDate" 
                      type="datetime" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd HH:mm:ss"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </el-dialog>
      </div>
    </div>
</div>
</template>

<script>
import { 
  addChange, 
  getEmployeeChangeInfo, 
  // delChange, 
  getList,
  // updateChange 
} from "@/api/hr/changeRcd";
import { dateFormat } from "@/utils";
import { mapGetters } from "vuex";
import localDataSource from "../localDataSource";
import { getPostName } from '@/api/hr/hrPostController';
import * as selectApi from '@/api/hr/hrStandardCodeController'
import { getCompanyNameList } from '@/api/hr/hrCompanyController';
import { getDeptNameList, getDepartmentList } from '@/api/hr/hrDepartmentController';

export default {
  name: "ChangeEmployee",
  props: {
    parentEmployeeId: {
      type: String,
      default: ""
    },
    grandpa: {
      type: Object,
      default: () => ({})
    },
    paramsProps: {
      type: Object,
      default: () => ({})
    },
    // deptNameProps: {
    //   type: String,
    //   defalut: ""
    // },
    parentInfoType: {
      type: String,
      default: ""
    }
  },
  data() {
    const h = this.$createElement;
    return {
      localDataSource: localDataSource,
      salaryVisible: true,
      salaryInfoVisible: false,
      // 选项框select
      selectData: {
        type: Object,
        defalut: () => ({
          deptNameList: { type: Array, defalut: () => [] }, //部门名称
          companyNameList: { type: Array, defalut: () => ([]) }, //公司名称
          postList: { type: Array, defalut: () => ([]) }, //岗位
          employeeStatusList: { type: Array, defalut: () => ([]) }, //员工状态
        }),
      },
      form: {
        employeeId: ""
      },
      rules: {},
      // 主表
      infoForm: {
        serialNo: null,//合同次数
        contractNo: "",//合同号
        employeeName: "",
        employeeCode: "",
        deptCode: "",
        deptId: "",
        deptName: "",
        docDate: "",
        companyId: "",
        companyName: "",
        newDeptId: "",//新的部门id
        newDeptCode: "",//新的部门编码
        newDeptName: "",//新的部门名称
        newCompanyId: "",//新的公司id
        newCompanyName: "",//新的公司名称
        employeeStatus: "",//调整前员工状态
        newEmployeeStatus: "",//调整后员工状态
        createBy: "",
        createName: "",
        createTime: "",
        employeeId: "",//
        id: "",//
        updateBy: "",
        updateName: "",
        updateTime: "",
        hireDate: "",
        newHireDate: "",
        newPost: "",
        post: "",
      },
      infoOid: "",
      infoPageVisibleKey: "",
      optype: "Add",
      btnGroup: [
        { 
          key: "View", label: "查阅", type: "primary", icon: "el-icon-view", 
          isShowBtn: true 
        },
        // {
        //   key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",
        //   isShowBtn: true
        // },
        {
          key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
          isShowBtn: true
        },
      ],
      columns: [
        {
          type: "index",
          label: "序号",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "deptName",
          label: "调整前部门",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "newDeptName",
          label: "调整后部门",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "employeeStatus",
          label: "调整前员工状态",
          minWidth: "100",
          align: "center",
          formatter: (row) => {
            const employeeStatusList = this.selectData.employeeStatusList?
            this.selectData.employeeStatusList:[];
            employeeStatusList.forEach(item => {
              if(item.codeId == row.employeeStatus) {
                row.employeeStatus = item.codeValue;
              }
            });
            return row.employeeStatus;
          }
        },
        {
          prop: "newEmployeeStatus",
          label: "调整后员工状态",
          minWidth: "100",
          align: "center",
          formatter: (row, col, cellVal) => {
            const employeeStatusList = this.selectData.employeeStatusList?
            this.selectData.employeeStatusList:[];
            employeeStatusList.forEach(item => {
              console.log("item", item);
              if(item.codeId == row.newEmployeeStatus) {
                row.newEmployeeStatus = item.codeValue;
              }
            });
            return row.newEmployeeStatus;
          }
        },
        {
          prop: "companyName",
          label: "调整前计薪归属",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "newCompanyName",
          label: "调整后计薪归属",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "hireDate",
          label: "调整前入职日期",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "newHireDate",
          label: "调整后入职日期",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "post",
          label: "调整前岗位",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "newPost",
          label: "调整后岗位",
          minWidth: "100",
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
          prop: "docDate",
          label: "变动日期",
          minWidth: "140",
          align: "center",
        },
      ],
      rowData: {},
      // 自组件回调处理pageSize和pageNum不保存当前状态值
      pageData: {
        pageSize: 5,
        pageNum: 1,
      },
      actionColumns: [
        // { key: "Delete", label: "删除" }
      ],
    };
  },
  computed: {
    ...mapGetters(["userInfo"]),
    infoTitle() {
      return { Add: "新增", Update: "修改", View: "查阅" }[this.optype];
    }
  },
  watch: {
    "infoForm.companyName": {
      handler: function(newVal, oldVal) {
        console.log('newVal companyName', newVal);
        console.log('oldVal companyName', oldVal);
      },
      immediate: true,
      deep: true
    },
  },
  created() {
    this.getSelectData();
    if(this.optype === "Add") {
      if(this.parentEmployeeId !== "") {
        this.form.employeeId = this.parentEmployeeId;
      }
      console.log('grandpa', this.grandpa);
      this.infoForm.docDate =  dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.deptName = this.grandpa.deptName;
      this.infoForm.deptId = this.grandpa.deptId;
      this.infoForm.deptCode = this.grandpa.deptCode;
      this.infoForm.employeeName = this.grandpa.employeeName;//姓名
      this.infoForm.employeeCode = this.grandpa.employeeCode;//编号
      this.infoForm.employeeId = this.grandpa.employeeId;//id
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.hireDate = this.grandpa.hireDate;
      this.infoForm.post = this.grandpa.post;
      this.infoForm.employeeId = this.parentEmployeeId;
      this.infoForm.employeeStatus = this.grandpa.employeeStatus;
    }
    this.getData();
  },
  updated() {
      this.infoForm.deptId = this.paramsProps.deptId;
      this.infoForm.deptName = this.paramsProps.deptName;
      this.infoForm.deptCode = this.paramsProps.deptCode;
      if(this.paramsProps && this.paramsProps.companyName) {
        this.infoForm.companyName = this.paramsProps.companyName;
      }
      this.infoForm.companyId = this.paramsProps.companyId;
  },
  methods: {
    // 计薪归属变动同时给相应的id赋值
    changeNewDeptName(e) {
      this.selectData.deptNameList.forEach(item =>　{
        if(item.deptName === e) {
          this.infoForm.newDeptId = item.deptId;
          this.infoForm.newDeptCode = item.deptCode;
        }
      })
    },
    changeNewCompanyName(e) {
      this.selectData.companyNameList.forEach(item =>　{
        if(item.companyName === e) {
          this.infoForm.newCompanyId = item.companyId;
        }
      })
    },
    // 下拉框接口调用
    async getSelectData() {
      const results = await Promise.all([
        getDeptNameList({}),
        getCompanyNameList({}),
        getPostName({}),
        selectApi.getStandardCode({
          codeName: 'employeeStatus'
        }),
      ])
      this.selectData = {
        deptNameList: results[0].data,
        companyNameList: results[1].data,
        postList: results[2].data,
        employeeStatusList: results[3].data,
      }
      results[1].data.forEach(item =>　{
        if(item.companyId === this.grandpa.companyId) {
          this.infoForm.companyName = item.companyName;
        }
      })
    },
    // 给定空函数getList
    getNullFun() {},
    handleActions(key, row) {
      this["handle" + key](row);
    },
    backUser() {
      this.salaryInfoVisible = false;
    },
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    // 获取列表
    fetchData: getList,
    // 删除工资标准
    // handleDelete(row) {
    //   this.$confirm("是否删除本行记录？", "提示", {
    //     type: "warning",
    //     confirmButtonText: "确定",
    //     cancelButtonText: "取消"
    //   }).then((res) => {
    //     if(res === "confirm") {
    //       delChange({ id: row.id }).then(res => {
    //         if(res.code === 1) {
    //           this.getData();
    //         }
    //       })
    //     }
    //   })
    // },
    getData() {
      if(this.$refs.tableCard !== undefined) {
        this.$refs.tableCard.query();
      }
    },
    getDataDetail() {
      if (this.rowData.id !== "") {
        getEmployeeChangeInfo({ id: this.rowData.id }).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key]
            }
          }
        });
      }
    },
    resetForm() {
      if(this.$refs.infoForm !== undefined) {
        this.$refs.infoForm.resetFields();
      }
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        console.log('Add', this.rowData.oid);
        if (this.rowData.oid && this.rowData.oid !== null && this.rowData.oid !== "" && this.rowData.oid !== undefined) {
          this.salaryType = this.rowData.salaryType;
          this.getDataDetail();
        } else {
          this.$alert("请选择一条数据","提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return;
        }
      } else {
        this.resetForm();
      }
      this.optype = key;
      // this.infoPageVisibleKey = new Date().getTime();
      this.salaryInfoVisible = true;
    },
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
    // 保存
    handleSave() { 
        this.$confirm('确认保存?', '保存', { type: 'warning' })
          .then(res => {
            if(res === "confirm") {
              this.$refs.infoForm.validate((valid, errorFiled) => {
                if (valid) {
                  if (this.optype === "Add") {
                    this.$emit("changeNewValues", { 
                      deptName: this.infoForm.newDeptName, 
                      deptId: this.infoForm.newDeptId, 
                      deptCode: this.infoForm.newDeptCode, 
                      companyName: this.infoForm.newCompanyName, 
                      companyId: this.infoForm.newCompanyId, 
                      hireDate: this.infoForm.newHireDate, 
                      post: this.infoForm.newPost, 
                      employeeStatus: this.infoForm.newEmployeeStatus, 
                    });
                    this.infoForm.createTime =  dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
                    // 新增保存
                    addChange(this.infoForm).then((res) => {
                      if (res) {
                        this.$message({
                          type: "success",
                          message: "保存成功!",
                        });
                        for (let key in this.infoForm) {
                          this.infoForm[key] = res.data[key];
                        }
                        this.optype = "Update";
                        this.getData();
                      } else {
                        this.$message({
                          type: "error",
                          message: "保存失败!",
                        });
                      }
                    });
                  } 
                  //#region 
                  // else if (this.optype === "Update") {
                  //   if(this.infoForm.newHireDate) {
                  //     this.$emit("changeNewValuesUpdate");
                  //   }
                  //   // 初始化 更新时间
                  //   this.infoForm["updateTime"] = dateFormat(
                  //     new Date(),
                  //     "yyyy-MM-dd HH:mm:ss"
                  //   );
                  //   this.infoForm.updateBy = this.infoForm.createBy;
                  //   this.infoForm.updateName = this.infoForm.createName;
                  //   // 修改/保存
                  //   updateChange(this.infoForm).then((res) => {
                  //     if (res.data) {
                  //       this.$message({
                  //         type: "success",
                  //         message: "修改成功!",
                  //       });
                  //       for (let key in this.infoForm) {
                  //         this.infoForm[key] = res.data[key];
                  //       }
                  //       this.getData();
                  //     } else {
                  //       this.$message({
                  //         type: "error",
                  //         message: "保存失败!",
                  //       });
                  //     }
                  //   });
                  // }
                  //#endregion
                }
              });
            }
          })
          this.salaryInfoVisible = false;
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
  ::v-deep {
    .el-dialog-div {
      .el-dialog {
        width: 800px !important;
        top: 20% !important;
        .el-col-11:nth-child(odd) {
          margin-right: 60px;
        }
        .el-form-item__label {
          text-align: left;
        }
      }
    }

    .table-box {
      .el-input__inner {
        border:1px solid #e6dcdc !important;
      }
    }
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
