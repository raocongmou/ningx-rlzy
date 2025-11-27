<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-年终奖</span>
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
          <upload-file
            class="ex-up-btn"
            ref="uploadEnterprise"
            :fileList="uploadData.fileList"
            @getFileData="getFileDataEnterprise"
            :uploadLabel="uploadData.uploadLabel"
            :uploadAcion="uploadData.uploadAcion"
            :requestData="uploadData.uploadParams"
            :showFileList="uploadData.showFileList">
            <span slot="uploadbar" />
          </upload-file>
          <el-button v-if="infoType !== 'Audit' && this.infoForm.auditStatus === 'D'" type="primary" size="mini" @click="calculateDetail">重新计算</el-button>
          <el-button v-if="infoType !== 'View' && infoType !== 'Audit'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="handleExport" type="primary" size="small">导出</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createName" label="创建人">
              <el-input disabled v-model="infoForm.createName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createTime" label="创建时间">
              <el-date-picker v-model="infoForm.createTime" disabled type="date" value-format="yyyy-MM-dd" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" placeholder="请选择日期时间" v-model="infoForm.auditTime" type="date"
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
      </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-tabs v-model="activeName" @tab-click="handleClick" type="card">
        <el-tab-pane label="总经理室" name="first" class="first-tab"  :lazy="true">
          <el-table
            :data="infoForm.items1"
            highlight-current-row
            :show-header="true"
            ref="detailForm"
            border
            :summary-method="getSummaries"
            show-summary
            @current-change="currentChange"
            size="mini"
            style="width: 100%;"
          >
            <el-table-column
              v-for="col in managerData.columns"
              :prop="col.prop"
              :type="col.type"
              :label="col.label"
              :width="col.width"
              :fixed="col.fixed"
              :align="col.align ? col.align : 'center'"
              :minWidth="col.minWidth || ''"
              :formatter="col.formatter"
              :key="col.prop"
              :disabled="true"
              class="required"
            />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="主管以上" name="second"
        class="second-tab"  :lazy="true">
                    <!-- <upload-file class="ex-up-btn" ref="uploadEnterprise" :fileList="uploadData.fileList"
                      @getFileData="getFileDataEnterprise" :uploadLabel="uploadData.uploadLabel"
                      :uploadAcion="uploadData.uploadAcion" :requestData="uploadData.uploadParams"
                      :beforeAvatarUpload="beforeAvatarUploadEmployeeBonus" :showFileList="uploadData.showFileList">
                      <span slot="uploadbar"></span>
                    </upload-file> -->
          <el-table
            :data="infoForm.items2"
            highlight-current-row
            :show-header="true"
            ref="detailForm"
            border
            :summary-method="getSummaries"
            show-summary
            max-height="450"
            @current-change="currentChange"
            size="mini"
            style="width: 100%;"
          >
            <el-table-column
              v-for="col in majorData.columns"
              :prop="col.prop"
              :type="col.type"
              :label="col.label"
              :width="col.width"
              :fixed="col.fixed"
              :align="col.align ? col.align : 'center'"
              :minWidth="col.minWidth || ''"
              :formatter="col.formatter"
              :key="col.prop"
              :disabled="true"
              class="required"
            />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="员工" name="third" class="third-tab"  :lazy="true">
          <el-table
            :data="infoForm.items3"
            highlight-current-row
            :show-header="true"
            ref="detailForm"
            max-height="550"
            border
            :summary-method="getSummaries"
            show-summary
            @current-change="currentChange"
            size="mini"
            style="width: 100%;"
          >
            <el-table-column
              v-for="col in employeeData.columns"
              :prop="col.prop"
              :type="col.type"
              :label="col.label"
              :width="col.width"
              :fixed="col.fixed"
              :align="col.align ? col.align : 'center'"
              :minWidth="col.minWidth || ''"
              :formatter="col.formatter"
              :key="col.prop"
              :disabled="true"
              class="required" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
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
        <table-card
        :cell-style="cellStyles"
        class="x-table-card--normal"
        ref="tableCard"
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
      </el-dialog>
    </div>
  </div>
</template>
<script>
  import {
    getAnnualAssessmentDistributionInfo,
    addAnnualAssessmentDistribution,
    initEmployeeList,
    updateAnnualAssessmentDistribution,
    annualAssessmentDistributionCalculate,
    fileApply,
    fileAudit,
    fileAuditFail,
    importYearlyBonusInfo,
    exportToExcel,
  } from "@/api/hr/hrAnnualAssessmentDistributionController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import managerData from "./manager.js";
  import employeeData from "./employee.js";
  import majorData from "./major.js";
  import { mapGetters } from "vuex";
  import { dateFormat,moneyFormat,rMoneyFormat } from "@/utils";
  import { getDeptNameList } from '@/api/hr/hrDepartmentController';
  import { getEmployeeList } from "@/api/hr/hrEmployeeController";
  import changeAuditStatus from '@/views/employeeSchedule/changeAuditStatus';
  import getFormaterMoney from '@/views/annualAssessmentDistribution/hooks/getFormaterMoney';
  import getInitData from '@/views/annualAssessmentDistribution/hooks';
  import { cellStyle } from "@/utils/cellStyle";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import { getEmployeeList as getEmployeeListByName, getEmployeeInfo } from "@/api/hr/hrEmployeeController";
  import UploadFile from "@/components/UploadFile/index";
  import getDataItems from '@/views/annualAssessmentDistribution/hooks/getDataItems';

  export default {
    name: "AnnualAssessmentDistributionInfo",
    components: {
      UploadFile,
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
        isAction: true,
        // 审批弹窗变量
        auditMemoDialog: false,
        // 审批意见弹窗
        auditProcessDialog: false,
        // 审批意见
        auditForm: {
          auditMemo: ""
        },
        // table数据查询的额外参数
        form: {
          docEntry: "",
          docType: ""
        },
        // 总经理室
        managerData: managerData(this),
        //主管
        majorData: majorData(this),
        //员工
        employeeData: employeeData(this),
        uploadData: {
          // 上传文件参数配置
          fileList: [], // 上传的excel文件
          uploadLabel: "导入奖励金额",
          uploadAcion: "/api/ccp-system/upload/filePub/excel", // 智能导入的url路径
          showFileList: false, // 是否显示上传文件,
          uploadParams: {
            type: 2, // 1 船期价格导入  2 往来企业客户导入 3.。。。
          },
        },
        userByNameLoading: false,
        userByNames: [],
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          }),
        },
        baseDetail: {
          bonus: null,//年终可发放奖金(年终奖金 + 奖金金额)
          bonusPay: null,//年度应发奖金(年终绩效奖金比例)
          bonusRemain: null,//年度剩余可发放(年度应发奖金-(1-12)月应发奖金)
          bounsPaid: null,//1-12月已发奖金(取工资系统帐套数据(应发数))
          deptId: "",
          deptName: "",
          docEntry: "",
          employeeCode: "",
          employeeId: "",
          employeeName: "",
          factor: null,//当前系数
          factorAdvance: null,//调薪前系数
          id: "",
          increaseAmount: null,//同比增加金额
          lastIncome: null,//去年年收入
          monthBonusBase: null,//月度奖金基数
          post: "",
          remark: "",
          rewardMoney: null,//奖励金额
          salaryAdjustDate: "",//调薪日期
          salaryPaid: null,//1-12月已付工资
          salaryUnpaid: null,//年终年薪发放额
          scalePercent: null,//年终绩效奖金比例
          score: null,//年度绩效分
          serialNo: null,
          thisIncome: null,//当年年收入
          type1: "",//9-总经理室。1-部门经理。2-副经理。3-主管员工
          year1: null,//年度
          yearBounsBase: null,//年奖金基数
          yearEndBonus: null,//年终奖金
          yearlyBonus: null,//1-12月应发奖金(系数*奖金基数，如果有调薪，则分段计算)
          yearlySalary: null//年薪
        },
        infoForm: {
          auditBy: "",
          auditName: "",
          auditStatus: "",
          auditDate: "",
          createBy: "",
          createName: "",
          createTime: "",
          deptId: "",
          deptName: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          oid: "",
          remark: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          year1: null,
          items1: [],
          items2: [],
          items3: [],
        },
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
        stepList: [],
        activeName: "first"
      };
    },
    created() {
      if(this.infoType === "Add") {
        this.initEmployeeList();
        this.getEmployeeData();
      }
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.auditStatus = "D";
      this.form.docEntry = this.oid;
      this.form.docType = "AnnualAssessmentDistribution";
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅", Audit: "审批" }[this.infoType] || "";
      },
      // 审批情况
      isAuditProcss() {
        return this.infoForm.auditStatus === "D";
      },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S" && this.infoForm.auditStatus !== "UP";
      },
      // 申请审批(禁用)
      applyDisabled() {
        if (this.infoForm.auditStatus !== "D" && this.infoForm.auditStatus !== "N") {
          return true;
        } else if(this.infoForm.auditBy === this.userInfo.userId && this.infoForm.auditStatus === "N") {
          return true;
        } else {
          return false;
        }
      },
      // 申请审批(显示隐藏)
      isShowApplyBtn() {
        if (this.infoType === "Add" || this.infoType === "Audit") {
          return false;
        } else {
          return true;
        }
      },
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      // 不同状态自体颜色样式
      cellStyles: cellStyle,
      // 拿到表格数据
      fetchData: getfileTaskList,
      // 获取员工信息接口取到相关信息
      async getEmployeeData() {
        const { data: res } = await getEmployeeInfo({ employeeId: this.userInfo.userId });
        this.infoForm.deptId = res.deptId;
        this.infoForm.deptName = res.deptName;
      },
      // 申请审批
      async commitApply() {
        // if(this.isAction === false) {
        //   return;
        // }
        // this.isAction = false;
        const res = await fileApply({ docEntry: this.infoForm.docEntry });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code == 1) {
          this.$message.success('保存/申请' + res.message);
        }
        this.getData();
        // this.isAction = true;
      },
      getAuditData() {
        this.$refs.tableCard.query();
      },
      handleExport() {
        exportToExcel({docEntry: this.infoForm.docEntry})
      },
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'AnnualAssessmentDistribution',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo);
            }).catch(() => { })
        }
      },
      //否认
      async doBack() {
        const res = await getUserTaskInfo({
          docType: 'AnnualAssessmentDistribution',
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
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        if (id) {
          const res = await fileAudit({
            id,
            auditMemo
          });
          if (res.code == 1) {
            this.$message.success('保存/提交' + res.message);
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
        this.getAuditData();
        this.isAction = true;
      },
      // 驳回API
      async noConfirmClick(id, auditMemo) {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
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
        this.getAuditData();
        this.isAction = true;
      },
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      // 审批过程弹窗
      addAuditProcess() {
        this.auditProcessDialog = true;
      },
      // 监听审批意见改变录入后台
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      // 初始化新增数据
      async initEmployeeList() {
        const {data:res} = await initEmployeeList();
        if(res) {
          if(res.items1) {
            res.items1.forEach((item, index) => {
              getInitData(this, item, "items1");
            })
          }
          if(res.items2) {
            res.items2.forEach((item, index) => {
              getInitData(this, item, "items2");
            })
          }
          if(res.items3) {
            res.items3.forEach((item, index) => {
              getInitData(this, item, "items3");
            })
          }
        }
      },
      // 处理tabs切换
      handleClick({ name }, event) {
        this.activeName = name;
      },
      // 重新计算
      async calculateDetail() {
        // 传infoForm前将与金额相关的字段格式化为number类型的值
        getFormaterMoney(this, "items1");
        getFormaterMoney(this, "items2");
        getFormaterMoney(this, "items3");
        const res = await annualAssessmentDistributionCalculate(this.infoForm);
        if (res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[key];
          }
          this.$message.success("重新计算成功!");
        }
      },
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
          this.infoForm.auditBy = result1.employeeId;
          this.infoForm.auditName = result1.employeeName;
        }
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getAnnualAssessmentDistributionInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              // 读取明细与金额相关的字段进行格式化
              getDataItems(this, "items1");
              getDataItems(this, "items2");
              getDataItems(this, "items3");
            }
          });
        }
      },
      getFileDataEnterprise(data) {
        // 成功上传往来企业后处理,调用excel处理接口

        this.filePathEnterprise = data.fileUrl || "";
        this.$message.info("正在处理数据，请稍候");
        let paramsData = {};
        paramsData.filePath = this.filePathEnterprise;
        importYearlyBonusInfo(paramsData).then((res) => {
          this.errorMsg = res.message;
          this.showErrorEnterprise = true;
          if (res.code === 1) {
            for (let item of res.data) {
              if (item.type1 === '1') {
                for (let item2 of this.infoForm.items2) {
                  if (item.employeeName === item2.employeeName) {
                    item2.rewardMoney = item.rewardMoney
                    item2.lastIncome = item.lastIncome
                  }
                }
              }
              if (item.type1 === '4') {
                for (let item3 of this.infoForm.items3) {
                  if (item.employeeName === item3.employeeName) {
                    item3.rewardMoney = item.rewardMoney
                    item3.lastIncome = item.lastIncome
                  }
                }
              }
            }
          }
        });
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
                // 保存前将与金额相关的字段格式化为number类型的值
                getFormaterMoney(this, "items1");
                getFormaterMoney(this, "items2");
                getFormaterMoney(this, "items3");
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 新增保存
                  addAnnualAssessmentDistribution(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      this.$emit("commitParentEvent", res.data.docEntry)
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
                  updateAnnualAssessmentDistribution(this.infoForm).then((res) => {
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
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ]);
        this.selectData = {
          auditStatusList: results[0].data
        };
      },
      addDetail() {
        if (!(this.infoType === "View")) {
          if(this.activeName === "first") {
            if (!this.infoForm.items1) {
              this.infoForm.items1 = [];
            }
            // if (this.validateDetail()) {
              let newDetail = Object.assign({}, this.baseDetail);
              this.infoForm.items1.push(newDetail);
            // }
          } else if(this.activeName === "second") {
            if (!this.infoForm.items2) {
              this.infoForm.items2 = [];
            }
            // if (this.validateDetail()) {
              let newDetail = Object.assign({}, this.baseDetail);
              this.infoForm.items2.push(newDetail);
            // }
          } else {
            if (!this.infoForm.items3) {
              this.infoForm.items3 = [];
            }
            // if (this.validateDetail()) {
              let newDetail = Object.assign({}, this.baseDetail);
              this.infoForm.items3.push(newDetail);
            // }
          }
        }
      },
      clearDetail() {
        // 清空表格
        if (!(this.infoType === "View")) {
          if(this.activeName === "second") {
          this.infoForm.items2 = [];
          } else if(this.activeName === "first") {
            this.infoForm.items1 = [];
          } else {
            this.infoForm.items3 = [];
          }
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
            if(this.activeName === "first") {
              this.infoForm.items1.splice(
              this.infoForm.items1.indexOf(this.currentRowKey), 1);
            } else if(this.activeName === "second") {
              this.infoForm.items2.splice(
              this.infoForm.items2.indexOf(this.currentRowKey), 1);
            } else {
              this.infoForm.items3.splice(
              this.infoForm.items3.indexOf(this.currentRowKey), 1);
            }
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
            if(this.activeName === "first") {
              if (this.validateDetail()) {
                let obj = Object.assign({}, this.currentRowKey);
                obj.id = null;
                this.infoForm.items1.push(obj);
              }
            } else if(this.activeName === "second") {
              if (this.validateDetail()) {
                let obj = Object.assign({}, this.currentRowKey);
                obj.id = null;
                this.infoForm.items2.push(obj);
              }
            } else {
              if (this.validateDetail()) {
                let obj = Object.assign({}, this.currentRowKey);
                obj.id = null;
                this.infoForm.items3.push(obj);
              }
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
        if (this.infoForm.items1 && this.infoForm.items1.length > 0) {
          for (let item of this.infoForm.items1) {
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
      //总经理小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `小计`;
            return;
          }
          const values_values = data.map(item =>{
            if ( columns.property !== "employeeName"
              && columns.property !== "remark"
              && columns.property !== "score"
              && columns.property !== "factorAdvance"
              && columns.property !== "factor"
              && columns.property !== "scalePercent") {
              if(item[columns.property] == null) {
                item[columns.property] = 0;
              }
              return Number(String(item[columns.property]).replace(/,/g, ""))
            }
          });
          if (values_values.every((value) => !isNaN(value))) {
            sums[index] = values_values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return Number(prev) + Number(curr);
              } else {
                return Number(prev);
              }
            }, 0);
            sums[index] += 0;
            sums[index] = moneyFormat(sums[index].toFixed(2));
          }
        });
        return sums;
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
    /* 审批窗口样式 */
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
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
    .el-dialog-div3 {
      .el-dialog {
        width: 800px !important;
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
      /* border-left: none; */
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
      /* background-color: #fff; */
    }

    .table-box {
      padding-top: 0px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    .el-table {
      thead {
        tr {
          th {
            background-color: #F5F7FA !important;
            .cell {
              font-size: 14px !important;
            }
          }
        }
      }
    }

    /* 设置单元格的样式 */
    /* 总经理室tab的单元格样式 */
    .el-tab-pane.first-tab {
      .el-table {
        tbody {
          tr {

            td:nth-child(2) {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: center !important;
                  }
                }
              }
            }
            td:nth-child(3),
            td:nth-child(5),
            td:nth-child(4) {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: right !important;
                  }
                }
              }
            }
          }
        }
      }
    }
    /* 主管以上tab的单元格样式 */
    .el-tab-pane.second-tab {
      .el-table {
        thead {
          tr {
            th:nth-child(1).is-leaf,
            th:nth-child(2).is-leaf {
              height: 43px !important;
              /* border-bottom: none !important; */
              /* border-bottom: 1px solid #80804d !important; */
            }
          }
        }
        tbody {
          /* tr:nth-child(1) {
            td:nth-child(1),
            td:nth-child(2) {
              border-top: 1px solid #8080804d !important;
            }
          } */
          tr {
            td {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: right !important;
                  }
                }
              }
            }
            td:nth-child(2),
            td:nth-child(3),
            td:nth-child(8),
            td:nth-child(9),
            td:nth-child(4) {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: center !important;
                  }
                }
              }
            }
          }
        }
      }
    }
    /* 员工tab的单元格样式 */
    .el-tab-pane.third-tab {
      .el-table {
        thead {
          tr {
            th:nth-child(1),
            th:nth-child(2) {
              height: 43px !important;
            }
          }
        }
        tbody {
          tr {
            td {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: right !important;
                  }
                }
              }
            }
            td:nth-child(2),
            td:nth-child(7) {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: center !important;
                  }
                }
              }
            }
            td:last-child {
              .cell {
                .el-input.el-input--medium {
                  .el-input__inner {
                    text-align: left !important;
                  }
                }
              }
            }
          }
        }
      }
    }
    .el-table {
      tbody.has-gutter {
        tr {
          td:nth-child(n+2) {
            .cell {
              text-align: right !important;
              margin: 0 15px !important;
              font-weight: 600;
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
