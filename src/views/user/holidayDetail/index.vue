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
                  <el-form-item label="请假类型" prop="leaveType">
                    <el-select v-model="infoForm.leaveType" clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="option in leaveTypeList" :key="option.codeValue">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="请假起始时间" prop="fromDate">
                    <el-date-picker 
                      v-model="infoForm.fromDate" 
                      type="date" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="请假结束时间" prop="toDate">
                    <el-date-picker 
                      v-model="infoForm.toDate" 
                      type="date" 
                      placeholder="选择日期时间" 
                      value-format="yyyy-MM-dd"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="创建人" prop="createName">
                    <el-input disabled v-model="infoForm.createName" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="创建时间" prop="createTime">
                    <el-date-picker 
                      v-model="infoForm.createTime" 
                      disabled
                      value-format="yyyy-MM-dd" 
                      type="date"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="更新人" prop="updateName">
                    <el-input disabled v-model="infoForm.updateName" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="更新时间" prop="updateTime">
                    <el-date-picker 
                      v-model="infoForm.updateTime" 
                      disabled
                      value-format="yyyy-MM-dd" 
                      type="date"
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
  addHoliday, 
  getHolidayInfo, 
  delHoliday, 
  getHolidayList,
  updateHoliday 
} from "@/api/hr/holiday";
import { dateFormat } from "@/utils";
import { mapGetters } from "vuex";
import { getStandardCode } from '@/api/hr/hrStandardCodeController';

export default {
  name: "RewardEmployee",
  props: {
    parentEmployeeId: {
      type: String,
      default: ""
    },
    grandpa: {
      type: Object,
      default: () => ({})
    },
    parentInfoType: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      leaveTypeList: [],
      salaryVisible: true,
      salaryInfoVisible: false,
      // form: {
      //   employeeId: this.grandpa.employeeId,
      // },
      rules: {},
      // 主表
      infoForm: {
        createBy: "",
        createName: "",
        createTime: "",
        employeeId: "",
        employeeName: "",
        fromDate: "",
        id: "",
        leaveType: "",
        oid: "",
        remark: "",
        serialNo: null,
        toDate: "",
        updateBy: "",
        updateName: "",
        updateTime: ""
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
          prop: "leaveType",
          label: "请假类型",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "fromDate",
          label: "请假起始时间",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "toDate",
          label: "请假结束时间",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "createName",
          label: "创建人",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "createTime",
          label: "创建时间",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "updateName",
          label: "更新人",
          minWidth: "60",
          align: "center",
        },
        {
          prop: "updateTime",
          label: "更新时间",
          minWidth: "60",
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
    infoTitle() {
      return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.optype] || ''
    },
    form() {
      console.log("this.grandpa.employeeId", this.parentEmployeeId);
      return {
        employeeId: this.parentEmployeeId
      }
    }
  },
  created() {
    // this.form.employeeId = this.parentEmployeeId;
    getStandardCode({
      codeName: 'leaveType'
    }).then(res => {
      this.leaveTypeList.push(...res.data);
    });
    console.log("this.optype", this.optype);
    if(this.optype === "Add") {
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.employeeId = this.grandpa.employeeId;
      this.infoForm.employeeName = this.grandpa.employeeName;
      this.infoForm.createTime =  dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
    }
    this.getData();
  },
  methods: {
    // 给定空函数getList
    getNullFun() {},
    changeDetail(e) {
      // if(e == '1') {
      //   this.infoForm.rewardFlag = '奖励';
      // } else if(e == '2') {
      //   this.infoForm.rewardFlag = '惩罚';
      // }
    },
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
    fetchData: getHolidayList,
    // 删除工资标准
    handleDelete(row) {
      this.$confirm("是否删除本行记录？", "提示", {
        type: "warning",
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      }).then((res) => {
        if(res === "confirm") {
          console.log("row", row);
          delHoliday(row.id).then(res => {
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
        getHolidayInfo({ id: this.rowData.id }).then(res => {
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
                    addHoliday(this.infoForm).then((res) => {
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
                    updateHoliday(this.infoForm).then((res) => {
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
