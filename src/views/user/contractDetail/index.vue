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
          :row-key="getRowKeys"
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
        <el-dialog :visible.sync="salaryInfoVisible" width="800px" :title="infoTitle">
          <div style="text-align: right;">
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
                <el-col :span="8">
                  <el-form-item label="合同号" prop="contractNo">
                    <el-input 
                      disabled
                      v-model="infoForm.contractNo" 
                      type="text" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="合同开始日期" prop="contractStartDate">
                    <el-date-picker 
                      v-model="infoForm.contractStartDate" 
                      type="date" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="合同结束日期" prop="contractEndDate">
                    <el-date-picker 
                      v-if="isShowPicker"
                      v-model="infoForm.contractEndDate" 
                      type="date" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd"
                    />
                    <el-date-picker 
                      v-else
                      :value="getValidTo" 
                      type="date" 
                      :disabled="true"
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="备注" prop="remark">
                    <el-input 
                      v-model="infoForm.remark" 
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
  addContract, 
  getEmployeeContractInfo, 
  delContract, 
  getList,
  updateContract,
  getEmployeeContractNo
} from "@/api/hr/contractRcd";
import { dateFormat } from "@/utils";
import { mapGetters } from "vuex";

export default {
  name: "ContractEmployee",
  props: {
    employeeIdSun: {
      type: String,
      default: ""
    },
    grandpa: {
      type: Object,
      default: () => ({})
    },
    parentEmployeeId: {
      type: String,
      default: ""
    },
    parentInfoType: {
      type: String,
      default: ""
    }
  },
  data() {
    const h = this.$createElement;
    return {
      salaryVisible: true,
      salaryInfoVisible: false,
      // 选项框select
      selectData: {
        type: Object,
        defalut: () => ({
          deptNameList: { type: Array, defalut: () => [] }, //部门名称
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
        contractStartDate: "",//合同开始日期
        contractEndDate: "",//合同结束日期
        createBy: "",
        createName: "",
        createTime: "",
        employeeId: "",//
        id: "",//
        updateBy: "",
        updateName: "",
        updateTime: "",
        remark: ""
      },
      infoOid: "",
      infoPageVisibleKey: "",
      optype: "Add",
      btnGroup: [
        { 
          key: "View", label: "查阅", type: "primary", icon: "el-icon-view", 
          isShowBtn: true 
        },
        {
          key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",
          isShowBtn: true
        },
        {
          key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
          isShowBtn: true
        },
        {
          key: "ImportExcel", label: "导入Excel", type: "warning", icon: "el-icon-download",
          isShowBtn: true
        },
      ],
      columns: [
        // {
        //   prop: "serialNo",
        //   label: "合同次数",
        //   minWidth: "60",
        //   align: "center",
        // },
        {
          prop: "contractNo",
          label: "合同号",
          minWidth: "60",
          align: "center",
        },
        // {
        //   prop: "employeeName",
        //   label: "姓名",
        //   minWidth: "60",
        //   align: "center",
        // },
        {
          prop: "contractStartDate",
          label: "合同开始日期",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "contractEndDate",
          label: "合同结束日期",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "remark",
          label: "备注",
          minWidth: "160",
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
        { key: "Delete", label: "删除" }
      ],
    };
  },
  computed: {
    ...mapGetters(["userInfo"]),
    getRowKeys(row) {
      return row.id;
    },
    getValidTo() {
      let validTo = "";
      if(this.grandpa.employmentMode === "无固定期限劳动合同") {
        this.infoForm.contractEndDate = "9999-12-31";
        validTo = "9999-12-31";
      } else {
        this.infoForm.contractEndDate = "";
        validTo = "";
      }
      return validTo;
    },
    isShowPicker() {
      if(this.grandpa.employmentMode !== '无固定期限劳动合同') {
        return true;
      } else {
        return false;
      }
    },
    infoTitle() {
      if(this.optype === "Add") {
        return "新增";
      } else if(this.optype === "Update") {
        return "修改"
      } else if(this.optype === "View") {
        return "查阅";
      }
    }
  },
  created() {
    console.log('parentInfoForm', this.grandpa.employmentMode);
    this.infoForm.createBy = this.userInfo.userId;
    this.infoForm.createName = this.userInfo.realName;
    this.infoForm.employeeCode = this.grandpa.employeeCode;
    this.infoForm.deptCode = this.grandpa.deptCode;
    this.infoForm.deptId = this.grandpa.deptId;
    this.infoForm.deptName = this.grandpa.deptName;
    this.infoForm.employeeId = this.grandpa.employeeId;
    this.infoForm.employeeName = this.grandpa.employeeName;
    this.infoForm.createTime =  dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
    this.infoForm.adjustDate =  dateFormat(new Date(), "yyyy-MM-dd");
    if(this.employeeIdSun !== "") {
      this.form.employeeId = this.employeeIdSun;
    }
    this.getData();
  },
  methods: {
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
    handleDelete(row) {
      this.$confirm("是否删除本行记录？", "提示", {
        type: "warning",
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      }).then((res) => {
        if(res === "confirm") {
          delContract({ id: row.id }).then(res => {
            if(res.code === 1) {
              this.getData();
            }
          })
        }
      })
    },
    getData() {
      if(this.$refs.tableCard !== undefined) {
        this.$refs.tableCard.query();
      }
    },
    getDataDetail() {
      if (this.rowData.id !== "") {
        getEmployeeContractInfo({ id: this.rowData.id }).then(res => {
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
    async showInfoPage(key) {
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
      const { 
        data: { 
          contractNo, 
          employeeCode,
          pre,
          serialNo 
        } 
      } = await getEmployeeContractNo({employeeId: this.grandpa.employeeId});
      this.infoForm.contractNo = contractNo;
      // this.infoForm.contractNo = pre + '-0' + serialNo;
      this.salaryInfoVisible = true;
    },
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
    endDateMoreStartDate() {
      // 合同开始日期
      let validStartDate = Date.parse(new Date(this.infoForm.contractStartDate));
      let validEndDate = Date.parse(new Date(this.infoForm.contractEndDate));
      if(validEndDate > validStartDate) {
        return true;
      } 
      this.$alert("您选择的合同开始日期不能大于合同结束日期,请重新选择合同日期", "提示", {
        type: "warning",
        confirmButtonText: "确认"
      })
      return false;
    },
    // 保存
    handleSave() {
        this.$confirm('确认保存?', '保存', { type: 'warning' })
          .then(res => {
            if(res === "confirm") {
              this.$refs.infoForm.validate((valid, errorFiled) => {
                if (valid && this.endDateMoreStartDate()) {
                  if (this.optype === "Add") {
                    this.$emit("changeValidDate", { 
                      contractStartDate: this.infoForm.contractStartDate,
                      contractEndDate: this.infoForm.contractEndDate
                    });
                    // 新增保存
                    addContract(this.infoForm).then((res) => {
                      if (res) {
                        this.$message({
                          type: "success",
                          message: "合同记录保存成功!",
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
                  else if (this.optype === "Update") {
                    // 初始化 更新时间
                    this.infoForm["updateTime"] = dateFormat(
                      new Date(),
                      "yyyy-MM-dd HH:mm:ss"
                    );
                    this.infoForm.updateBy = this.infoForm.createBy;
                    this.infoForm.updateName = this.infoForm.createName;
                    // 修改/保存
                    updateContract(this.infoForm).then((res) => {
                      if (res.data) {
                        this.$message({
                          type: "success",
                          message: "修改成功!",
                        });
                        for (let key in this.infoForm) {
                          this.infoForm[key] = res.data[key];
                        }
                        this.getData();
                      } else {
                        this.$message({
                          type: "error",
                          message: "保存失败!",
                        });
                      }
                    });
                  }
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
        width: 1200px !important;
        top: 20% !important;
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
