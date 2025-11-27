<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-内部客户</span>
        <div>
          <el-button
            type="primary"
            size="small"
            @click="addAuditMemo"
            :disabled="isConfirmDisabled"
            v-if="infoType === 'Audit'">
            审批
          </el-button> 
          <el-button
            type="primary"
            size="small"
            :disabled="isAuditProcss"
            @click="addAuditProcess">
            审批情况
          </el-button>
          <el-button
            type="primary"
            :disabled="applyDisabled"
            v-if="isShowApplyBtn"
            size="small"
            @click="commitApply">
            申请审批
          </el-button>
          <el-button v-if="infoType !== 'Audit'" type="warning" size="small" @click="employeeFilter">自动筛选</el-button>
          <el-button 
            v-if="infoType !== 'Audit'"  
            type="primary" 
            size="small" 
            :disabled="isPublishDis"
            @click="publishBtn"
          >
            发布
          </el-button>
          <!-- <el-button  type="primary" size="small" @click="addEmployeeNameList">添加员工</el-button> -->
          <el-button   v-if="infoType === 'Add'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="18">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" placeholder="请选择日期时间" v-model="infoForm.auditDate" type="date"
                disabled>
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2'
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue'
            : this.infoForm.auditStatus === 'N' ? 'font-color-red'
            : ''"
            :span="6">
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table 
        :data="infoForm.items" 
        highlight-current-row 
        :show-header="true" 
        ref="detailForm" 
        border
        @current-change="currentChange" 
        size="mini" 
        style="width: 100%;">
        <!-- <el-table-column label="360度考核模板明细"> -->
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        <!-- </el-table-column> -->
        <el-table-column  
          label="操作"
          width="80"
          align="center"
        >
        <template slot-scope="scope">
          <el-button 
            @click.native.prevent="updateEmployeeList(scope.$index, infoForm.items)"
            type="text"
            size="small">
            修改
          </el-button>
        </template>
        </el-table-column>
      </el-table>
    </div>
    <el-dialog
      :visible.sync="employeeDialog"
      width="60%"
      :title="this.parentForm.employeeName + '内部客户列表'"
    >
      <role-user
        v-if="employeeDialog"
        :infoData="currentRole"
        :parentEmployeeId="parentEmployeeId"
        :parentForm="parentForm"
        :closeDialog="closeEmployeeDialog"
      >
      </role-user>
    </el-dialog>
    <!-- 审批意见 -->
    <div class="el-dialog-div2">
      <el-dialog :visible.sync="auditMemoDialog" width="200px">
        <el-button type="primary" size="small" @click="doApply">确认</el-button>
        <el-button type="primary" size="small" @click="doBack">驳回</el-button>
        <el-button @click="backAuditMemo" type="defalut" size="small">返回</el-button>
        <el-form>
          <el-row>
            <el-col :span="24">
              <el-form-item prop="auditMemo" label="审批意见">
                <el-input type="textarea" v-model="auditForm.auditMemo" @change="auditMemoChange" maxlength="500">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
    </div>
    <!-- 审批情况 -->
    <div class="el-dialog-div3">
      <el-dialog :visible.sync="auditProcessDialog" width="200px">
        <!-- <el-button @click="backAuditProcess" type="defalut" size="small">返回</el-button> -->
        <table-card
        :cell-style="cellStyles"
        class="x-table-card--normal"
        border
        stripe
        size="small"
        :extraParam="form"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        actionColumnWidth="80"
        :columns="auditMemoColumns"
        :getList="fetchData"
        />
        <!--
        /> -->
      </el-dialog>
    </div>
  </div>
</template>
<script>
  import RoleUser from "./components/roleUser/RoleUser";
  import { cellStyle } from "@/utils/cellStyle";
  import {
    getHr360AssessmentEmployeeInfo,
    addHr360AssessmentEmployee,
    updateHr360AssessmentEmployee,
    publishHr360AssessmentEmployee,
    getEmployeeList,
    fileApply,
    fileAudit,
    fileAuditFail,
    assessmentEmployeeFilter
  } from "@/api/hr/hr360AssessmentEmployeeController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import detailData from "./hr360AssessmentEmployeeDetail.js";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import { mapGetters } from "vuex";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import { dateFormat, debounce } from "@/utils";
  import { getDeptNameList } from '@/api/hr/hrDepartmentController';
  import { isUserMenuControl } from "@/api/hr/ccpMenuController";
  // import { getEmployeeList } from "@/api/hr/hrEmployeeController";

  export default {
    name: "Hr360AssessmentEmployeeInfo",
    components: {
      RoleUser
    },
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "",
      },
    },
    data() {
      return {
        auditProcessDialog: false,
        auditMemoDialog: false,
        // 审批意见
        auditForm: {
          auditMemo: ""
        },
        form: {
          docEntry: "",
          docType: ""
        },
        auditMemoColumns: [
          {
            prop: "auditName",
            label: "申请/审批人",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "taskName",
            label: "申请/审批流程",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "auditStatus",
            label: "状态",
            minWidth: "110",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请审批"
                : row.auditStatus == "S"
                  ? "已申请"
                  : row.auditStatus == "D1"
                    ? "审批后修改"
                    : row.auditStatus == "UP"
                      ? "上报"
                      : row.auditStatus == "YS"
                        ? "确认(系统)"
                      : row.auditStatus == "Y"
                        ? "确认"
                        : row.auditStatus == "N"
                          ? "驳回"
                          : "未申请审批";
            },
          },
          {
            prop: "auditDate",
            label: "审批时间",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "actorId",
            label: "节点",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "auditMemo",
            label: "审批意见",
            minWidth: "6000",
            align: "left",
          },

        ],
        detailData: detailData(this),
        userByNameLoading: false,
        formUserByNameLoading: false,
        parentEmployeeId: "",
        parentForm: {},
        userByNames: [],
        employeeDialog: false,
        currentRole: {},
        formUserByNames: [],
        employeeNameVal: "",
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, default: () => [] }, //部门
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          }),
        },
        baseDetail: {
          docEntry : '',
          docNo: '',
          docTitle: '' ,
          year1: null,
          employeeId: '',
          employeeCode: '',
          employeeName: '' ,
          deptId: '',
          deptName: '' ,
          post: '',
          voucherId: null ,
          assessmentTemplateId: '',
          auditors: '',
          remark: '',
          createName: '',
          createBy: '',
          createTime: '',
          updateName: null,
          updateBy: null,
          updateTime: null
        },
        // form: {
        //   deptId: "",
        //   employeeName: "",
        // },
        infoForm: {
          auditBy: "",//审批人
          auditName: "",//审批人
          auditDate: "",//审批时间
          auditStatus: "",//审批状态
          deptName: "",
          deptId: "",
          post: "",
          assessmentTemplateId: "",
          auditors: "",
          createBy: "",
          createName: "",
          createTime: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          employeeCode: "",
          employeeId: "",
          employeeName: "",
          oid: "",
          remark: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          year1: null,
          items: [],
        },
        actionColumns: [
          { key: "auditorManage", label: "修改内部客户" },
        ],
        infoType: this.optype,
        rules: {
          // salaryType: [
          //   { required: true, message: "薪酬类型不能为空", trigger: "change" },
          // ],
        },
        detailFormRules: {
          // post: [
          //   {
          //     validator: this.validateCommon,
          //     required: true,
          //     message: "请输入岗位",
          //     trigger: "blur",
          //   },
          //   { max: 50, message: "岗位最大输入长度为50字符", trigger: "blur" },
          // ]
        },
        stepList: [],
        updItem: [],
        employeeNameColumns: [
          {
            prop: "employeeName",
            label: "员工姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "deptName",
            label: "部门",
            minWidth: "120",
            align: "center",
          },
        ],
        isAction: true,
        count: 0
      };
    },
    watch: {
      employeeDialog: {
        handler(newVal, oldVal) {
          if(newVal === false) {
            this.getData();
          }
        },
        // immediate: false,
        deep: true
      },
      infoForm: {
        handler(newVal, oldVal) {
          if(newVal !== oldVal) {
            this.count++;
          }
        },
        immediate: false,
        deep: true
      }
    },
    computed: {
      ...mapGetters(["userInfo"]),
      // 发布按钮控制是否可以点击
      isPublishDis() {
        const items = this.infoForm.items;
        if(items && items.length && items[0].assessmentTemplateId) {
          return true;
        }
        return false;
      },
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅",Audit: "审批" }[this.infoType] || "";
      },
      // 审批情况
      isAuditProcss() {
        return this.infoForm.auditStatus === "D";
      },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S" && this.infoForm.auditStatus !== "UP";
      },
      // 申请审批
      isShowApplyBtn() {
        if (this.infoType === "Add" || this.infoType === "Audit") {
          return false;
        } else {
          return true;
        }
      },
      applyDisabled() {
        if (this.infoForm.auditStatus !== "D" && this.infoForm.auditStatus !== "N") {
          return true;
        } else if(this.infoForm.auditBy === this.userInfo.userId && this.infoForm.auditStatus === "N") {
          return true;
        } else {
          return false;
        }
      }
    },
    created() {
      this.getReturnUpdateEmployee();
      this.infoForm.auditStatus = "D";
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.form.docEntry = this.oid;
      this.form.docType = "assessmentEmployee";
      if (this.infoType === 'Add') {
        this.addEmployeeList()
      }
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      cellStyles: cellStyle,
      fetchData: getfileTaskList,
      // 修改内部客户
      async getReturnUpdateEmployee() {
        const {data: res} = await isUserMenuControl("HR_360AssessmentEmployee_UpdItem");
        if(res !== null) {
          this.updItem = res;
        } else {
          this.updItem.push(res);
        }
      },
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'assessmentEmployee',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工申请？',
          // this.$confirm('是否确认员工' + this.infoForm.employeeName + '的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo);
            }).catch(() => { })
        }
      },
      //否认
      async doBack() {
        const res = await getUserTaskInfo({
          docType: 'assessmentEmployee',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否驳回员工申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id, this.auditMemo)
            }).catch(() => { })
        }
      },
      // 确认API
      async doAudit(id, auditMemo) {
        if (id) {
          const res = await fileAudit({
            id,
            auditMemo
          });
          if (res.code == 1) {
            this.$message.success('提交' + res.message);
          }
          this.auditMemoDialog = false;
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          });
          this.auditMemoDialog = false;
        }

        this.getData();
      },
      // 驳回API
      async noConfirmClick(id, auditMemo) {
        if (id) {
          const res = await fileAuditFail({
            id,
            auditMemo
          });
          if (res.code == 1) {
            this.$message.success('驳回' + res.message);
          }
          this.auditMemoDialog = false;
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          });
          this.auditMemoDialog = false;
        }

        this.getData();
      },
      // 申请审批
      async commitApply() {
        if(this.isAction === false) {
          return;
        }
        // if(this.count > 1) {
        //   this.$alert("您当前页面的内容有改变，请您先保存再操作！", "提示", {
        //     type: "warning",
        //     confirmButtonText: "好的!"
        //   });
        //   return
        // }
        this.isAction = false;
        const res = await fileApply({ docEntry: this.infoForm.docEntry });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code == 1) {
          this.$message.success('申请' + res.message);
        }
        this.isAction = true;
      },
      addAuditProcess() {
        this.auditProcessDialog = true;
      },
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      closeEmployeeDialog() {
        this.employeeDialog = false;
      },
      // 修改内部客户
      updateEmployeeList(index, row) {
        if(this.updItem[0] === null) {
          this.$alert("您没有修改权限，不能修改！", "提示", {
            confirmButtonText: "确认",
            type: "warning"
          });
          return
        } else {
          this.parentEmployeeId = row[index].employeeId;
          this.parentForm = row[index];
          this.employeeDialog = true;
        }
      },
      // 发布按钮
      publishBtn: debounce(function () {
        this.$confirm("是否发布?", "提示",{
          type: "warning"
        }).then(async () => {
          const { code: code } = await publishHr360AssessmentEmployee(this.infoForm.docEntry);
          if(code && code == 1) {
            this.$message.success("发布成功!");
            this.infoType = "View";
            this.optype = "View";
          }
        })
      }, 500),
      // 自动筛选
      employeeFilter() {
        this.$confirm("是否自动生成内部客户?", "提示",{
          type: "warning"
        }).then(async () => {
          const res = await assessmentEmployeeFilter(this.infoForm);
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key];
            }
            this.$message({
              type: "success",
              message: "生成完毕!",
            });
          } else {
            this.$message({
              type: "error",
              message: "生成失败!",
            });
          }
        })
      },
      getEmployeeNameListData() {
        this.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      handleEmployeeNameChange(val) {
        this.employeeNameVal = val;
      },
      // 添加明细员工姓名
      // fetchDataEmployeeNameList: getEmployeeList,
      // 明细表的员工姓名添加
      async addEmployeeNameList() {
        // this.auditEmployeeNameDialog = true;
        const res = await getEmployeeList(
          this.userInfo.userId
          // employeeId: "d42b6829cbf611ebb3fa005056b1d65f"
          // employeeId: this.infoForm.employeeId
        );
        if(res.code == 1) {
          this.$message.success("生成内部客户成功!");
        }
      },
      async addEmployeeList() {
        const res = await getEmployeeList() ;
        // 取所有的tems
        this.infoForm.items = [];
        for (let item of res.data) {
          let baseDetail = Object.assign({}, this.baseDetail)
          baseDetail.employeeId = item.employeeId
          baseDetail.employeeCode = item.employeeCode
          baseDetail.employeeName = item.employeeName
          baseDetail.deptId = item.deptId
          baseDetail.deptName = item.deptName
          baseDetail.post = item.post
          this.infoForm.items.push(baseDetail);
        }
      },
      // 清除表格复选框选中状态
      // clearTableChecked() {
      //   this.$refs.tableCard.clearSelection();
      // },
      // isClearTableChecked() {
      //   if (this.auditEmployeeNameDialog == false) {
      //     this.clearTableChecked();
      //   }
      // },
      // addEmployeeNameToDetail() {
      //   this.employeeNameVal.forEach(e => {
      //     this.baseDetail.auditorName = e.employeeName;
      //     this.baseDetail.deptName = e.deptName;
      //     this.baseDetail.deptid = e.deptId;
      //     this.baseDetail.auditorCode = e.employeeCode;
      //     this.baseDetail.auditBy = e.employeeId;
      //     this.baseDetail.docEntry = e.docEntry;

      //     let newArrEmployeeName = Object.assign({}, this.baseDetail);
      //     this.infoForm.items.push(newArrEmployeeName);
      //     const res = new Map();
      //     this.infoForm.items = this.infoForm.items.filter(item => !res.has(item.auditorCode) && res.set(item.auditorCode, 1));

      //   })
      //   // 添加完成,关闭对话框
      //   this.auditEmployeeNameDialog = false;
      //   this.clearTableChecked();
      // },
      // 部门变化处理函数
      // async deptChange(val) {
      //   const { data: res } = await api_hr.getEmployeeCode(val);
      //   this.infoForm.employeeCode = res.employeeCode
      // },
      //高级搜索(远程搜索)
      async findEmployeeByName(employeeName) {
        if (!employeeName) {
          this.userByNames = [];
          return;
        }
        this.userByNameLoading = true;
        const res = await getEmployeeListByName({
          employeeName: employeeName
        });
        if (res.data && res.data.length) this.userByNames = res.data;
        this.userByNameLoading = false;
      },
      async findFormEmployeeByName(employeeName) {
        if (!employeeName) {
          this.formUserByNames = [];
          return;
        }
        this.formUserByNameLoading = true;
        const res = await getEmployeeListByName({
          employeeName: employeeName
        });
        if (res.data && res.data.length) this.formUserByNames = res.data;
        this.formUserByNameLoading = false;
      },
      // 级联选择(部门名称和岗位随员工姓名改变而改变)
      async changeEmployeeName(val) {
        const result1 = this.userByNames.find(
          (item) => item.employeeName === val
        );
        if (val !== "") {
          this.infoForm.employeeCode = result1.employeeCode;
          this.infoForm.employeeName = result1.employeeName;
          this.infoForm.employeeId = result1.employeeId;
          this.infoForm.deptName = result1.deptName;
          this.infoForm.deptId = result1.deptId;
          this.infoForm.post = result1.post;
        }
      },
      async changeFormEmployeeName(val) {
        const result1 = this.FormUserByNames.find(
          (item) => item.employeeName === val
        );
        if (val !== "") {
          this.form.employeeCode = result1.employeeCode;
          this.form.employeeName = result1.employeeName;
          this.form.employeeId = result1.employeeId;
        }
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getHr360AssessmentEmployeeInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            }
          });
        }
      },
      // 保存
      handleSave() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  addHr360AssessmentEmployee(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      // this.oid = res.data.oid;
                      this.$emit("commitParentEvent", res.data.oid)
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                    this.isAction = true;
                  });
                } else if (this.infoType === "Update") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateHr360AssessmentEmployee(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "修改成功!",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                    this.isAction = true;
                  });
                }
              }
            });
          })
          this.isAction = true;
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ]);
        this.selectData = {
          deptNameList: results[0].data,
          auditStatusList: results[1].data
        };
      },
      addDetail() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.items) {
            this.infoForm.items = [];
          }
          if (this.validateDetail()) {
            let newDetail = Object.assign({}, this.baseDetail);
            this.infoForm.items.push(newDetail);
          }
        }
      },
      clearDetail() {
        // 清空表格
        if (!(this.infoType === "View")) {
          this.infoForm.items = [];
        }
      },
      deleteDetail() {
        // 删除明细
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$alert("请选择要删除的明细", "提示", {
              confirmButtonText: "确认",
              type: "warning"
            })
          } else {
            this.infoForm.items.splice(
              this.infoForm.items.indexOf(this.currentRowKey),
              1
            );
          }
        }
      },
      copyDetail() {
        // 复制
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$alert("请选择要删除的明细", "提示", {
              confirmButtonText: "确认",
              type: "warning"
            })
          } else {
            if (this.validateDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.items.push(obj);
            }
          }
        }
      },
      validateCommon(rule, value, callback) {
        if (!value || value === "") {
          callback(new Error(rule.message || "错误"));
        }
        callback();
      },
      validateDetail() {
        if (this.infoForm.items && this.infoForm.items.length > 0) {
          for (let item of this.infoForm.items) {
            let ruleKeys = Object.keys(this.detailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.detailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow;
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate();
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  ::v-deep {
    /* 控制表格边框线条样式 */
    /* .el-table--group:after,
    {
      background-color: #000;
    }
    .el-table--group {
      border-color: #000;
    }
    .el-table td,
    .el-table th.is-leaf {
      border-bottom: 1px solid #000;
      border-right: 1px solid #000;
    }
    .el-table--border th,
    .el-table--border th.gutter:last-of-type {
      border-bottom: 1px solid #000;
    }
    .el-table--border td {
      border-top: 1px solid #000;
    }
    .el-table--border th {
      border-top: 1px solid #000 !important;
    }
    .el-table--border td,
    .el-table--border th {
      border-right: 1px solid #000 !important;
    } */
    /* 责任人样式 */
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
          /* height: 0px; */
          border-bottom: none;
        }

        .el-form {
          .el-row {
            .el-col {
              .el-form-item {
                margin-top: 30px;

                .el-form-item__label {
                  width: 70px !important;
                  line-height: 20px !important;
                }

                .el-form-item__content {
                  margin-left: 70px !important;

                  .el-textarea__inner {
                    border: 1px solid #e6dede !important;
                    text-align: left !important;
                    min-height: 120px !important;
                    overflow-y: scroll !important;
                  }
                }
              }
            }
          }
        }
      }
    }
    .el-card__body {
      padding: 0px;
    }

    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
      }
    }

    /* 申请审批按钮 */
    .formBox-title {
      display: flex;
      justify-content: space-between;
    }

    /* tab选项卡 */
    .el-tabs--card>.el-tabs__header .el-tabs__item {
      border-bottom: none;
      border-left: none;
    }

    .el-tabs__item.is-active {
      color: #fff;
      font-weight: 700;
      font-size: 18px;
      background-color: #409eff;
    }

    .el-tabs__item {
      color: #000;
      font-weight: 700;
      font-size: 16px;
      background-color: #fff;
    }

    .table-box {
      padding-top: 0px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    /* 设置单元格的样式 */
    .el-table {
      thead {
        tr {
          /* th:nth-child(1) {
            border-left: 1px solid #000 !important;
            z-index: 100;
          } */
          th:nth-child(6).is-leaf {
            /* border-bottom: none !important; */
            height: 43px !important;
          }
        }
      }
      tbody {
        /* tr:last-child {
          td {
            border-bottom: 1px solid #000 !important;
            z-index: 100;
          }
        } */
        /* tr:nth-child(1) {
          td:nth-child(6) {
            border-top: 1px solid #8080804d !important;
          }
        } */
        tr {
          /* td:nth-child(1) {
            border-left: 1px solid #000 !important;
            z-index: 100;
          } */
          td:nth-child(2),
          td:nth-child(3),
          td:nth-child(4) {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: center !important;
                }
              }
            }
          }
          td:nth-child(5) {
            .cell {
              text-align: left !important;
            }
          }
        }
      }
    }

    .el-table__body tr.current-row {
      &>td {
        background-color: rgba(225, 225, 225, 0.1) !important;
      }
    }
  }

  /* ::v-deep{}结束 */

  .infoPage {
    position: relative;
    top: 0;
    left: 0;
    z-index: 9;
  }
  
  .mannager-btns {
    float: right;
    margin-left: 10px;
  }

  .step-title-div {
    .step-title-span {
      line-height: 24px;
      vertical-align: bottom;
      display: inline-block;
      margin-right: 16px;
    }

    .stepTitle {
      font-size: 16px;
      color: #333;
      margin-right: 10px;
    }

    .stepNodeTitle {
      font-size: 16px;
      color: #409eff;
      margin-right: 10px;
    }

    .el-button--mini {
      padding: 4px 8px;
    }
  }

  .mannager-box {
    .label-span {
      font-size: 14px;
      display: inline-block;
    }

    .el-link {
      margin-left: 10px;
    }
  }

  .el-divider--horizontal {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .flowStep-box {
    padding: 10px 40px 40px 40px;

    .el-form {
      padding: 0;
    }
  }

  .empty-tip {
    padding: 0 20px 20px 20px;
  }

  .label-div {
    padding: 6px 0;

    p {
      margin: 0;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }

  .table-box {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        /* padding-left: 300px; */
        font-size: 14px;
      }

      .btn {
        float: left;
      }
    }
  }

  .btn {
    line-height: 22px;
    margin-top: 8px;
    font-weight: normal;
    padding: 0px 8px;
    background: #409EFF;
    color: #fff;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin-right: 12px;
    font-size: 12px;

    &:hover {
      background: #d5e1f2;
    }

    &.add {
      background: #409eff;
      color: white;

      &:hover {
        background: #3c65a4;
      }
    }
  }

  .table-infom {
    margin-top: 20px;
    font-size: 12px;

    table {
      width: 100%;
      border: 1px solid #c9c9c9;

      th {
        line-height: 32px;
        font-weight: bold;
        text-align: center;
        background: #e6e6e6;
        border-bottom: 1px solid #c9c9c9;
      }

      td {
        border-right: 1px solid #c9c9c9;
        border-bottom: 1px solid #c9c9c9;
        line-height: 28px;
      }

      .men-ber {
        width: 130px;
        text-align: center;
        background: #f3f3f3;
      }

      .men-cer {
        width: 130px;
        text-align: left;
        padding-left: 5px;
        background: #f3f3f3;
      }
    }
  }
</style>
