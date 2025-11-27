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
        <!-- <el-table 
        :data="infoForm"
        highlight-current-row 
        :show-header="true" 
        size="mini" 
        style="width: 100%"
        ref="detailForm" 
        @current-change="currentChange"
        >
          <el-table-column align="center">
            <el-table-column 
              v-for="col in this.columns" 
              :prop="col.prop" 
              :type="col.type" 
              :label="col.label"
              :width="col.width" 
              :align="col.align ? col.align : 'center'" 
              :minWidth="col.minWidth || ''"
              :formatter="col.formatter" 
              :key="col.prop" 
              :disabled="true" 
              class="required" 
            />
          </el-table-column>
        </el-table> -->
      </div>
    </transition>
    
    <div>
      <div class="el-dialog-div">
        <el-dialog :visible.sync="salaryInfoVisible" width="800px">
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
                  <el-form-item label="年份" prop="year1">
                    <el-input type="text" v-model="infoForm.year1" />
                  </el-form-item>
                </el-col>
                
                <el-col :span="8">
                  <el-form-item label="调薪月份" prop="adjustMonth">
                    <el-input type="text" v-model="infoForm.adjustMonth" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="系数" prop="factor">
                    <el-input type="text" v-model="infoForm.factor" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="月奖金基数" prop="monthBonusBase">
                    <el-input type="text" v-model="infoForm.monthBonusBase" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="年奖金基数" prop="yearBonusBase">
                    <el-input type="text" v-model="infoForm.yearBonusBase" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="调薪后月度工资" prop="salary">
                    <el-input type="text" v-model="infoForm.salary" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="月度奖金" prop="bonus">
                    <el-input type="text" v-model="infoForm.bonus" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="预计年收入" prop="estimateAnnualIncome">
                    <el-input type="text" v-model="infoForm.estimateAnnualIncome" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="调整日期" prop="adjustDate">
                    <el-date-picker 
                      v-model="infoForm.adjustDate" 
                      type="date" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd"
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
  addSalary, 
  updateSalary, 
  deleteSalary, 
  getSalaryInfo, 
  getSalaryList 
} from "@/api/hr/hrEmployeeController";
import { dateFormat } from "@/utils";
import { mapGetters } from "vuex";

export default {
  name: "SalaryEmployee",
  props: {
    parentEmployeeId: {
      type: String,
      default: ""
    },
    parentInfoType: {
      type: String,
      default: ""
    }
  },
  watch: {
    // salaryInfoVisible: {
    //   handler(newVal, oldVal) {
    //     if(newVal === false) {
    //       this.resetForm();
    //     }
    //   },
    //   immediate: true
    // }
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
        bonus: null,//月度奖金
        adjustDate: "",
        estimateAnnualIncome: null,//预计年收入
        adjustMonth: null,
        createBy: "",
        createName: "",
        createTime: "",
        employeeId: "",
        endMonth: null,
        factor: null,
        factorAdvnace: null,
        id: "",
        monthBonusBase: null,
        monthBonusBaseAdvance: null,
        oid: "",
        salary: null,
        startMonth: null,
        updateBy: "",
        updateName: "",
        updateTime: "",
        year1: null,
        yearBonusBase: null,
        yearBonusBaseAdvance: null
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
      ],
      columns: [
        {
          prop: "year1",
          label: "年份",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "adjustMonth",
          label: "调整月份",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "factor",
          label: "系数",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "monthBonusBase",
          label: "月奖金基数",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "yearBonusBase",
          label: "年奖金基数",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "salary",
          label: "调薪后月度工资",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "bonus",
          label: "月度奖金",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "estimateAnnualIncome",
          label: "预计年收入",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "adjustDate",
          label: "调整日期",
          minWidth: "120",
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
    ...mapGetters(["userInfo"])
  },
  created() {
    this.infoForm.createBy = this.userInfo.userId;
    this.infoForm.createName = this.userInfo.realName;
    this.infoForm.employeeId = this.parentEmployeeId;
    this.infoForm.createTime =  dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
    this.infoForm.adjustDate =  dateFormat(new Date(), "yyyy-MM-dd");
    if(this.parentEmployeeId !== "") {
      this.form.employeeId = this.parentEmployeeId;
    }
    this.getData();
  },
  methods: {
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
    // 给定空函数getList
    getNullFun() {

    },
    // 获取工资标准列表
    fetchData: getSalaryList,
    // 删除工资标准
    handleDelete(row) {
      this.$confirm("是否删除本行记录？", "提示", {
        type: "warning",
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      }).then((res) => {
        if(res === "confirm") {
          deleteSalary({ id: row.id }).then(res => {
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
        getSalaryInfo({ id: this.rowData.id }).then(res => {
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
                    // 新增保存
                    addSalary(this.infoForm).then((res) => {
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
                  else if (this.optype === "Update") {
                    // 初始化 更新时间
                    this.infoForm["updateTime"] = dateFormat(
                      new Date(),
                      "yyyy-MM-dd HH:mm:ss"
                    );
                    this.infoForm.updateBy = this.infoForm.createBy;
                    this.infoForm.updateName = this.infoForm.createName;
                    // 修改/保存
                    updateSalary(this.infoForm).then((res) => {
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
