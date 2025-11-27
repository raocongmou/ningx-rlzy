<template>
  <el-dialog 
    title="年终述职打分维护"
    width="80%"
    :visible.sync="parentOuterVisible"
    @close="closeOuterDia"
  >
  <!-- width="50%" -->
    <el-dialog  
      width="1000px"
      style="margin-top: 10%;"
      :title="infoTitle"
      :visible.sync="innerVisible"
      append-to-body
    >
      <div class="form-wrap">
        <el-form label-width="auto" :disabled="optype === 'View'" :model="form" ref="form" :rules="rules" size="small" inline label-position="left" :hide-required-asterisk="true">
          <el-row>
            <el-col :span="8">
              <el-form-item label="姓名" prop="employeeName">
                <el-select  
                  style="width: 92%;" 
                  v-model="form.employeeName" 
                  filterable 
                  remote 
                  reserve-keyword
                  :remote-method="findEmployeeByName"
                  placeholder="请输入关键词" 
                  :loading="userByName3Loading" 
                  @change="changeEmployeeName" 
                  clearable
                >
                  <el-option :label="option.employeeName" :value="option.employeeName"
                    v-for="(option, i) in userByNames3" :key="i"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="员工编码" prop="employeeCode">
                <el-input 
                  v-model="form.employeeCode"
                  disabled
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="部门" prop="deptName">
                <el-input 
                  v-model="form.deptName"
                  disabled
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="一级分级主管" prop="ownerName">
                <el-select 
                  v-model="form.ownerName" 
                  filterable 
                  remote 
                  reserve-keyword 
                  :remote-method="findOwnerName"
                  :loading="ownerNameLoading" 
                  @change="changeOwnerName"
                  style="width: 92%;"
                  placeholder="请输入关键词" 
                >
                  <el-option 
                    :label="option.groupName" 
                    :value="option.groupName" 
                    v-for="(option, i) in userByNames"
                    :key="i" 
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="用户类型" prop="ownerType">
                <el-select v-model="form.ownerType" style="width: 92%;">
                  <!-- @change="changeUserType" -->
                  <el-option :label="option.codeValue" :value="option.codeId" v-for="(option,index) in userTypeList"
                    :key="index">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="一级打分占比(%)" prop="ownerPercent">
                <el-input 
                  type="text"
                  v-model="form.ownerPercent"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="二级领导" prop="ownerName2">
                <el-select 
                  v-model="form.ownerName2" 
                  filterable 
                  remote 
                  reserve-keyword 
                  :remote-method="findOwnerName2"
                  :loading="ownerName2Loading" 
                  @change="changeOwnerName2"
                  style="width: 92%;"
                  placeholder="请输入关键词" 
                >
                  <el-option 
                    :label="option.groupName" 
                    :value="option.groupName" 
                    v-for="(option, i) in userByNames2"
                    :key="i" 
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="用户类型2" prop="ownerType2">
                <el-select v-model="form.ownerType2"  style="width: 92%;">
                  <!-- @change="changeUserType2" -->
                  <el-option :label="option.codeValue" :value="option.codeId" v-for="(option,index) in userTypeList2"
                    :key="index">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="二级打分占比(%)" prop="ownerPercent2">
                <el-input 
                  type="text"
                  v-model="form.ownerPercent2"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input 
                  type="text"
                  v-model="form.remark"
                  style="width: 448%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleSave" type="primary" size="small">保存</el-button>
        <!-- <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button> -->
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </span>
    </el-dialog>
    <table-card
      class="x-table-card--normal" 
      border 
      ref="tableCard"
      stripe
      size="small" 
      :fit="true"
      :extraBtns="btnGroup"
      btnGroup="refresh,delete"
      :min-height="600"
      :paginationParam="pageData"
      row-class-name="text-center"
      header-cell-class-name="text-center" 
      :columns="columns2"
      :getList="fetchData" 
      :deleteList="deleteData"
      @currentChange="handleCurrentChange"
      @extraBtnAction="handleToolBtnClick"
    />
  </el-dialog>
</template>

<script>
  import { 
  addAnnualAssessmentModel, 
  getAnnualAssessmentModelList, 
  delAnnualAssessmentModel, 
  deleteByList, 
  updateAnnualAssessmentModel, 
  getList, 
  getAnnualAssessmentModelInfo
} from "@/api/hr/annualAssessmentModel";
import * as api from '@/api/hr/dataControl.js';
import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";

export default {
  name: "AnnualAssessmentModel",
  props: {
    parentOuterVisible: {
      type: Boolean,
      default: false
    },
    parentInfoForms: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      // 分级主管
      innerVisible: false,
      rowData: {},
      rules: {},
      userTypeList: [
        { codeId: 'user', codeValue: '用户' },
        { codeId: 'role', codeValue: '角色' }
      ],
      userTypeList2: [
        { codeId: 'user', codeValue: '用户' },
        { codeId: 'role', codeValue: '角色' }
      ],
      form: {
        deptCode: "",
        deptId: "",
        deptName: "",
        employeeCode: "",
        employeeId: "",
        employeeName: "",
        remark: "",
        id: "",
        oid: "",
        ownerId: "",
        ownerId2: "",
        ownerName: "",
        ownerName2: "",
        ownerPercent: null,
        ownerPercent2: null,
        ownerType: "",
        ownerType2: ""
      },
      userByNames: [],
      userByNames2: [],
      userByNames3: [],
      ownerNameLoading:false,
      ownerName2Loading:false,
      userByName3Loading:false,
      optype: "Add",
      btnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
        { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",isShowBtn: true },
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",isShowBtn: true },
      ],
      columns2: [
        {
          prop: "deptName",
          label: "部门",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "employeeName",
          label: "姓名",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "ownerName",
          label: "一级分级主管",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "ownerPercent",
          label: "一级打分占比",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "ownerName2",
          label: "二级领导",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "ownerPercent2",
          label: "二级打分占比",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "remark",
          label: "备注",
          minWidth: "120",
          align: "center",
        }
      ],
      pageData: {
        pageSize: 100,
        pageNum: 1,
      },
    }
  },
  computed: {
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
    console.log('this.parentInfoForms', this.parentInfoForms);
  },
  methods: {
    fetchData: getList,
    deleteData: delAnnualAssessmentModel,
    // 返回
    backList() {
      this.innerVisible = false;
    },
    // changeUserType(val) {
    //   this.userByNames = []
    //   this.form.ownerId = ''
    //   this.form.ownerName = ''
    // },
    // changeUserType2(val) {
    //   this.userByNames2 = []
    //   this.form.ownerId2 = ''
    //   this.form.ownerName2 = ''
    // },
    closeOuterDia() {
      // this.$emit("update:visible", false);
      this.$emit("handleCloseDia", false);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if (this.rowData.oid) {
          this.employeeIdSon = this.rowData.employeeId;
          this.parentInfoForms = this.rowData;
          this.salaryType = this.rowData.salaryType;
          this.getData(this.rowData.id);
        } else {
          this.$alert("请选择一条数据","提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return;
        }
      } else {
        this.form = {};
        // this.form.deptCode = this.parentInfoForms.deptCode;
        // this.form.deptId = this.parentInfoForms.deptId;
        // this.form.deptName = this.parentInfoForms.deptName;
        // this.form.employeeCode = this.parentInfoForms.employeeCode;
        // this.form.employeeId = this.parentInfoForms.employeeId;
        this.form.ownerType = "user";
        this.form.ownerType2 = "role";
        // this.form.employeeName = this.parentInfoForms.employeeName;
      }
      this.optype = key;
      // this.infoPageVisibleKey = new Date().getTime();
      this.innerVisible = true;
    },
    // 修改、查阅时获取数据
    getData(id) {
      if (id) {
        getAnnualAssessmentModelInfo({ AnnualAssessmentModelId: id }).then(res => {
          if (res.data) {
            for (let key in this.form) {
              this.form[key] = res.data[key];
            }
          }
        });
      }
    },
    getDatas() {
      this.$refs.tableCard.query();
    },
    // 保存
    handleSave() {
      this.$confirm('确认保存' + '?', '保存', { type: 'warning' })
      // this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
        .then(() => {
          this.$refs.form.validate((valid, errorFiled) => {
            if (valid) {
              if (this.optype === 'Add') {
                addAnnualAssessmentModel(this.form).then(res => {
                  if (res) {
                    this.$message({
                      type: 'success',
                      message: '保存成功!'
                    })
                    for (let key in this.form) {
                      this.form[key] = res.data[key];
                    }
                    this.optype = 'Update';
                    this.oid = res.data.oid;
                    this.innerVisible = false;
                    this.getDatas();
                  } else {
                    this.$message({
                      type: 'error',
                      message: '保存失败!'
                    })
                  }
                })
              } else if (this.optype === 'Update') {
                updateAnnualAssessmentModel(this.form).then(res => {
                  if (res.data) {
                    this.$message({
                      type: 'success',
                      message: '修改成功!'
                    });
                    for (let key in this.form) {
                      this.form[key] = res.data[key];
                    }
                    this.innerVisible = false;
                    this.getDatas();
                  } else {
                    this.$message({
                      type: 'error',
                      message: '保存失败!'
                    })
                  }
                })
              }
            }
          })
        })
    },
    async findOwnerName(userName) {
      if (!userName) {
        this.userByNames = []
        return
      }
      this.ownerNameLoading = true
      const res = await api.getUserListByName({ userName: userName, userType: this.form.ownerType })
      if (res.data && res.data.length) this.userByNames = res.data
      this.ownerNameLoading = false
    },
    async findOwnerName2(userName) {
      if (!userName) {
        this.userByNames2 = []
        return
      }
      this.ownerName2Loading = true
      const res = await api.getUserListByName({ userName: userName, userType: this.form.ownerType2 })
      if (res.data && res.data.length) this.userByNames2 = res.data
      this.ownerName2Loading = false
    },
    //高级搜索(远程搜索)
    async findEmployeeByName(employeeName) {
      if (!employeeName) {
        this.userByNames3 = [];
        return;
      }
      this.userByName3Loading = true;
      const res = await getEmployeeListByName({ employeeName: employeeName });
      if (res.data && res.data.length) this.userByNames3 = res.data;
      this.userByName3Loading = false;
    },
    changeOwnerName(val) {
      const item = this.userByNames.find(item => item.groupName === val)
      this.form.ownerId = item.groupId
    },
    changeOwnerName2(val) {
      const item = this.userByNames2.find(item => item.groupName === val)
      this.form.ownerId2 = item.groupId
    },
    // 级联选择(部门名称和岗位随员工姓名改变而改变)
    async changeEmployeeName(val) {
      const result1 = this.userByNames3.find((item) => item.employeeName === val);
      if (val !== "") {
        this.form.deptName = result1.deptName;
        this.form.deptCode = result1.deptCode;
        this.form.deptId = result1.deptId;
        this.form.employeeName = result1.employeeName;
        this.form.employeeId = result1.employeeId;
        this.form.id = result1.id;
        this.form.employeeCode = result1.employeeCode;
      } 
      else {
        this.form.deptName = "";
        this.form.deptName = "";
        this.form.deptCode = "";
        this.form.deptId = "";
        this.form.id = "";
        this.form.employeeName = "";
        this.form.employeeId = "";
        this.form.employeeCode = "";
      }
    },
  }
}
</script>