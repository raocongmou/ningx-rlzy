<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!auditVisible">
        <div class="formBox topForm infoPage">
          <div class="formBox-title">
            <span>{{ infoTitle }}-月度绩效考评表</span>
            <div>
              <el-button @click="backList" type="defalut" size="small">返回</el-button>
            </div>
          </div>
          <el-form ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'" size="small"
            label-width="123px">
            <el-row :gutter="0">
              <el-col :span="6">
                <el-form-item prop="year1" label="年度">
                  <el-input v-model="infoForm.year1" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="month1" label="月度">
                  <el-input v-model="infoForm.month1" :disabled="contentFirmEqualIs || disEmployeeNameAndMonth1"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="员工姓名" prop="employeeName">
                  <el-select v-model="infoForm.employeeName" filterable remote reserve-keyword
                    :disabled="contentFirmEqualIs || disEmployeeNameAndMonth1" :remote-method="findEmployeeByName" placeholder="请输入关键词"
                    :loading="userByNameLoading" @change="changeEmployeeName" ref="employeeRef" clearable>
                    <el-option :label="option.employeeName" :value="option.employeeName"
                      v-for="(option, i) in userByNames" :key="i"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="部门名称" prop="deptName">
                  <el-input disabled v-model="infoForm.deptName"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="0">
              <el-col :span="6">
                <el-form-item label="KPA占比(%)" prop="kpaPercent">
                  <el-input v-model="infoForm.kpaPercent" @change="changePercent" :disabled="contentFirmEqualIs">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="isShowScoreInput">
                <el-form-item label="KPA分值" prop="kpaScore">
                  <el-input :disabled="true" v-model="infoForm.kpaScore"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="KPI占比(%)" prop="kpiPercent">
                  <el-input v-model="infoForm.kpiPercent" @change="changePercent" :disabled="contentFirmEqualIs">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="isShowScoreInput">
                <el-form-item label="KPI分值" prop="kpiScore">
                  <el-input :disabled="true" v-model="infoForm.kpiScore"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="0">
              <el-col :span="6" v-if="isShowScoreInput">
                <el-form-item label="得分" prop="score">
                  <el-input :disabled="true" v-model="infoForm.score"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="岗位" prop="post">
                  <el-input disabled v-model="infoForm.post"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="contentConfirmFlag" label="内容确认">
                  <el-select v-model="infoForm.contentConfirmFlag" disabled>
                    <el-option :label="option.codeValue" :value="option.codeId"
                      v-for="(option, index) in selectData.contentConfirmFlagList" :key="index">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="confirmFlag" label="得分确认">
                  <el-select v-model="infoForm.confirmFlag" disabled>
                    <el-option :label="option.codeValue" :value="option.codeId"
                      v-for="(option, index) in selectData.confirmFlagList" :key="index">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="0">
              <el-col 
                :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2' 
                || this.infoForm.auditStatus === 'YS' ? 'font-color-blue' 
                : this.infoForm.auditStatus === 'N' ? 'font-color-red' 
                : ''"
                :span="6">
                <el-form-item prop="auditStatus" label="审批状态">
                  <el-select v-model="infoForm.auditStatus" disabled>
                    <el-option :label="option.codeValue" :value="option.codeId"
                      v-for="(option, index) in selectData.auditStatusList" :key="index">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="auditName" label="审批人">
                  <el-input v-model="infoForm.auditName" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="auditDate" label="审批时间">
                  <el-date-picker value-format="yyyy-MM-dd" v-model="infoForm.auditDate" type="date" disabled>
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="assessmentGrade" label="考核等级">
                  <el-input v-model="infoForm.assessmentGrade" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="0">
              <el-col :span="6">
                <el-form-item prop="appealResult" label="申诉结果">
                  <el-input v-model="infoForm.appealResult" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="18">
                <el-form-item prop="remark" label="备注">
                  <el-input v-model="infoForm.remark" :disabled="contentFirmEqualIs"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="0" class="content-memo">
              <el-col :span="18">
                <el-form-item prop="contentMemo" label="员工反馈">
                  <el-input v-model="infoForm.contentMemo" :disabled="isEmployeeSelf"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <div class="table-box detailForm" style="margin-top: 0px">
          <el-tabs v-model="activeName" @tab-click="handleClick" type="card">
            <el-tab-pane name="KPI" label="KPI" :lazy="true">
              <el-table ref="multipleTableKPI" :data="infoForm.kpiItems" highlight-current-row :show-header="true"
                :class="[!this.isShowScoreInput ? 'is-show-score-class' : '']" size="mini" style="width: 100%"
                :summary-method="getSummaries" show-summary border @current-change="currentChange">
                <template v-for="col in KpiDetailData.columns">
                  <el-table-column v-if="col.hidden" :prop="col.prop" :type="col.type" :label="col.label"
                     :width="col.width" :align="col.align ? col.align : 'center'"
                    :minWidth="col.minWidth || ''" :formatter="col.formatter" :key="col.prop" :disabled="true"
                    class="required" />
                </template>
              </el-table>
            </el-tab-pane>
            <el-tab-pane name="KPA" label="KPA" :lazy="true">
              <el-table ref="multipleTableKPA" :data="infoForm.kpaItems" highlight-current-row :show-header="true"
                :class="[!this.isShowScoreInput ? 'is-show-score-class' : '']" size="mini" border style="width: 100%"
                :summary-method="getSummaries" show-summary @current-change="currentChange">
                <template v-for="col in KpaDetailData.columns">
                  <el-table-column v-if="col.hidden" :prop="col.prop" :type="col.type" :label="col.label"
                    :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
                    :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
                </template>
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </div>
        <!-- 审批情况 -->
        <div class="el-dialog-div3">
          <el-dialog :visible.sync="auditProcessDialog" width="200px">
            <!-- <el-button @click="backAuditProcess" type="defalut" size="small">返回</el-button> -->
            <table-card :cell-style="cellStyles" class="x-table-card--normal" border stripe size="small" :extraParam="form" btnGroup="refresh"
              row-class-name="text-center" header-cell-class-name="text-center" actionColumnWidth="80"
              :columns="auditMemoColumns" :getList="fetchDataAuditMemo" />
          </el-dialog>
        </div>
      </div>
    </transition>
  </the-page>
</template>
<script>
  import {
    getEmployeeAssessmentInfo,
    addEmployeeAssessment,
    updateEmployeeAssessment,
    getPostList,
    resultList,
    fileAudit,
    updateConfirmFlag,
    updateContentConfirmFlag,
    getScoreNews,
    fileAuditFail
  } from "@/api/hr/hrEmployeeAssessmentController";
  import {
    getAssessmentStandardList2,
    delAssessmentStandard,
    getAssessmentStandardListByPost,
  } from "@/api/hr/hrAssessmentStandardController";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import KpiDetailData from "./EmployeeAssessmentKpiDetailData.js";
  import KpaDetailData from "./EmployeeAssessmentKpaDetailData.js";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import { fileApply } from "@/api/hr/hrEmployeeAssessmentController";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import { getEmployeeScheduleInfoByMonth1 } from "@/api/hr/hrEmployeeScheduleController";

  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import Vue from "vue";
  import changeAuditStatus from '@/views/employeeSchedule/changeAuditStatus';

  export default {
    name: "EmployeeAssessmentInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "",
      },
      infoFormProps: {
        type: Object,
        default: () => ({})
      },
      // activeNameProp: {
      //   type: String,
      //   defalut: ""
      // } 
    },
    data() {
      return {
        // 是否超出该考核等级人数
        isMoreAssessmentGrade: false,
        auditMemo: "",
        auditProcessDialog: false,
        auditMemoDialog: false,
        KpiDetailData: KpiDetailData(this),
        KpaDetailData: KpaDetailData(this),
        // 审批意见
        auditForm: {
          auditMemo: ""
        },
        form: {
          docEntry: "",
          docType: "",
        },
        kpiWeight: 0,
        kpaWeight: 0,
        kpiWeightTotal: 0,
        kpaWeightTotal: 0,
        kpiScoreTotal: 0,
        kpaScoreTotal: 0,
        // 申诉表显示/隐藏
        auditVisible: false,
        isWorkPlanShow: false,
        workPlanRes: [],
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            appealStatusList: { type: Array, default: () => [] }, //申诉状态
            confirmFlagList: { type: Array, default: () => [] }, //得分确认
            auditStatusList: { type: Array, default: () => [] }, //审批状态
            contentConfirmFlagList: { type: Array, default: () => [] }, //内容确认
          }),
        },
        // 响应式数据处理
        kpiRes: [],
        kpaRes: [],
        // tab选项卡活跃状态的名字
        tabName: "",
        activeName: "KPI",
        // 是否展示合计行
        showSummary: false,
        // 岗位名称
        postLists: null,
        valRes: [],
        valRes1: [],
        newDetail: {},
        selectedRow: [],
        assessmentDialog: false,
        workPlanDialog: false,
        currentRowKey: null,
        baseDetail: {
          assessmentId: "",
          assessmentMode: "", //计算方式/交付要求
          assessmentType: "", //类型
          content: "", //考核内容
          dataSource: "", //数据来源
          description: "", //项目界定/指标说明
          itemIndex: null, //项目序号
          itemName: "", //项目名称
          itemType: "", //项目类型
          score: null, //得分
          serialNo: null, //行号
          weight: null, //分值
          id: "", //
          docEntry: "", //主键id
          remark: "", //备注
        },
        // 小计自定义字段
        total: null,
        infoForm: {
          assessmentGrade: "",//考核等级
          contentMemo: "",//员工反馈
          appealFlag: "",
          appealResult: "",
          appealStatus: "",
          confirmFlag: "",//得分确认
          contentConfirmFlag: "",//内容确认
          deptId: "", //部门
          deptName: "", //部门名称
          docEntry: "", //单据号
          docNo: "", //单据号
          userId: "",
          year1: null, //考核年度
          month1: null, //考核月份
          docTitle: "", //备注
          employeeId: null, //员工
          employeeName: "", //员工姓名
          employeeSign: "", //业务人签字
          employeeSignDate: "", //业务员签字日期
          kpaPercent: null, //kpa占比
          kpaScore: null, //kpa分值
          kpiPercent: null, //kpi占比
          kpiScore: null, //kpi分值
          managerSign: "", //管理人签字
          managerSigndate: "", //管理人签字日期
          post: "", //岗位
          score: null, //得分
          createBy: "", //创建人
          createName: "", //创建人
          createTime: "", //创建时间
          updateBy: "", //更新人
          updateName: "", //更新人
          updateTime: "", //更新时间
          fromDate: "", //
          toDate: "", //
          remark: "",//备注
          targetEntry: "",
          targetType: "",
          oid: "", //
          auditBy: "", //审批人
          auditName: "", //审批人
          auditDate: "", //审批时间
          auditStatus: "", //审批状态
          kpiItems: [], //
          kpaItems: [], //
        },
        filterForm: {
          post: "",
          itemType: "",
        },
        workPlanForm: {
          year1: null,
          month1: null,
          employeeId: "",
        },
        userByNames: [],
        userByNameLoading: false,
        infoType: this.optype,
        rules: {
          // year1: [{ required: true, message: "年度不能为空", trigger: "change" }],
        },
        kpiDetailFormRules: {
          itemName: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入项目名称",
              trigger: "blur",
            },
            { max: 30, message: "项目名称最大输入长度为30字符", trigger: "blur" },
          ],
          assessmentMode: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入计算方式",
              trigger: "blur",
            },
            {
              max: 50,
              message: "计算方式最大输入长度为50字符",
              trigger: "blur",
            },
          ],
          description: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入项目界定",
              trigger: "blur",
            },
            { max: 50, message: "项目界定最大输入长度为50字符", trigger: "blur" },
          ],
          content: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入考核内容",
              trigger: "blur",
            },
            {
              max: 300,
              message: "考核内容最大输入长度为300字符",
              trigger: "blur",
            },
          ],
          dataSource: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入数据来源",
              trigger: "blur",
            },
            { max: 50, message: "数据来源最大输入长度为50字符", trigger: "blur" },
          ],
        },
        kpaDetailFormRules: {
          itemName: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入项目名称",
              trigger: "blur",
            },
            { max: 30, message: "项目名称最大输入长度为30字符", trigger: "blur" },
          ],
          assessmentMode: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入计算方式",
              trigger: "blur",
            },
            {
              max: 50,
              message: "计算方式最大输入长度为50字符",
              trigger: "blur",
            },
          ],
          content: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入考核内容",
              trigger: "blur",
            },
            {
              max: 300,
              message: "考核内容最大输入长度为300字符",
              trigger: "blur",
            },
          ],
          dataSource: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入数据来源",
              trigger: "blur",
            },
            { max: 50, message: "数据来源最大输入长度为50字符", trigger: "blur" },
          ],
        },
        // 得分和分值建议在修改时来进行判空校验
        weight: [
          {
            validator: this.validateCommon,
            required: true,
            message: "请输入分值建议",
            trigger: "blur",
          },
          { max: 10, message: "分值最大输入长度为10字符", trigger: "blur" },
        ],
        score: [
          {
            validator: this.validateCommon,
            required: true,
            message: "请输入得分",
            trigger: "blur",
          },
          { max: 10, message: "分值最大输入长度为10字符", trigger: "blur" },
        ],
        // 得分和分值建议在修改时来进行判空校验(结束)
        stepList: [],
        dataList: [],
        // 考核项目路由字段
        columns: [
          {
            label: "行号",
            type: "index",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "itemType",
            label: "项目类型",
            minWidth: "80",
            align: "center",
            formatter(row) {
              return row.itemType === "KPI"
                ? "KPI"
                : row.itemType === "KPA"
                  ? "KPA"
                  : null;
            },
          },
          {
            prop: "itemName",
            label: "项目名称",
            minWidth: "180",
            width: "180px",
            align: "center",
          },
          {
            prop: "assessmentMode",
            label: "计算方式",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "description",
            label: "项目界定",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "content",
            label: "考核标准",
            minWidth: "350",
            align: "center",
          },
          {
            prop: "weight",
            label: "分值建议",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "dataSource",
            label: "数据来源",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "remark",
            label: "备注",
            minWidth: "150",
            align: "center",
          },
        ],
        columnsWorkPlan: [
          {
            label: "工作计划",
            prop: "scheduleName",
            minWidth: "450",
            align: "center",
          },
        ],
        columnsWorkPlan2: [
          {
            label: "行号",
            type: "index",
            minWidth: "50",
            align: "center",
          },
          {
            label: "工作计划",
            prop: "scheduleName",
            minWidth: "450",
            align: "center",
          },
        ],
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
            prop: "auditDate",
            label: "审批时间",
            minWidth: "120",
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
                      : row.auditStatus == "Y"
                        ? "确认"
                        : row.auditStatus == "Y2"
                          ? "确认(无需审批)"
                          : row.auditStatus == "N"
                            ? "驳回"
                            : "未申请审批";
            },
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
        KPI: "",
        KPA: "",
        newWorkPlan: "",
        newWorkPlanRes: "",
        // 传值给申诉表
        parentDocEntry: "",
        parentDeptName: "",
        parentDeptId: "",
        parentPostName: "",
        parentEmployeeName: "",
        parentEmployeeId: "",
        parentAppealStatus: "",
        // 自组件回调处理pageSize和pageNum不保存当前状态值
        pageData: {
          pageSize: 50,
          pageNum: 1,
        },
        // 实时得分
        newScore: null
      };
    },
    // 解决申诉回来表格高度不刷新问题
    watch: {
      auditVisible: {
        handler(newVal, oldVal) {
          if (newVal == false) {
            if (this.activeName == "KPI") {
              const newArr = this.infoForm.kpiItems.map((e) => e);
              this.infoForm.kpiItems = [];
              setTimeout((_) => {
                this.infoForm.kpiItems = newArr;
              }, 0);
            } else if (this.activeName == "KPA") {
              const newArr = this.infoForm.kpaItems.map((e) => e);
              this.infoForm.kpaItems = [];
              setTimeout((_) => {
                this.infoForm.kpaItems = newArr;
              }, 0);
            }
            // 申诉后返回刷新数据
            this.getData();
          }
        },
        immediate: true,
      },
      "infoForm.score": {
        handler(newVal, oldVal) {
          this.newScore = newVal;
        },
        immediate: true,
      }
    },
    created() {
      this.computeScore();
      this.getData();
      this.getSelectData();
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.kpiPercent = 50;
      this.infoForm.kpaPercent = 50;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.month1 = dateFormat(new Date(), "MM");
      this.infoForm.auditStatus = "D";
      //页面进来时就计算高度
      this.handleDataRefreshHeightCount(this.activeName);
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return (
          { Add: "新增", Update: "修改", View: "查阅", Audit: "审批" }[
          this.infoType
          ] || ""
        );
      },
      activeNameProp() {
        return this.activeName;
      },
      // 审批情况
      isAuditProcss() {
        return this.infoForm.auditStatus === "D";
      },
      isShowAuditProcess() {
        return this.infoForm.employeeId !== this.userInfo.userId;
      },
      // 是否禁用得分、内容确认按钮
      //当内容确认状态是N时不允许登陆人=员工的人点击,
      //只允许登陆人=录入人的人点击，这时我会把N改成O
      //当确认状态是O时只允许登陆人=员工的人提交，
      //这时会把状态从N改成Y
      isContentDisabled() {
        if (this.infoForm.contentConfirmFlag === "N") {
          if (this.userInfo.userId === this.infoForm.employeeId) {
            return true;
          } else if (this.userInfo.userId === this.infoForm.createBy) {
            return false;//N --->  O  N改成了O
          }
        }
        if (this.infoForm.contentConfirmFlag === "O") {
          if (this.userInfo.userId === this.infoForm.employeeId) {
            return false;
          } else if (this.userInfo.userId === this.infoForm.createBy) {
            return true;
          }
        }
        if (this.infoForm.contentConfirmFlag === "Y") {
          return true;
        }
      },
      isShowContentBtn() {
        if (this.infoType === "Add" || this.infoType === "Audit") {
          return false;
        } else {
          return true;
        }
      },
      // 得分确认前提,审批状态==确认 && 内容确认==确认
      isScoreDisabled() {
        if (this.infoForm.auditStatus === "Y" && this.infoForm.contentConfirmFlag === "Y"
          || this.infoForm.auditStatus === "Y2" && this.infoForm.contentConfirmFlag === "Y") {
          // 无论审批状态是Y或Y2 且 内容确认为Y时，只要得分确认为Y就不让得分确认按钮点击
          if (this.infoForm.confirmFlag === "Y") {
            return true;
          }
          return false;
        }

        return true;
      },
      isShowScoreBtn() {
        if (this.infoType !== 'Add' && this.infoType !== 'Audit') {
          if (this.infoForm.employeeId === this.userInfo.userId) {
            // if (this.infoForm.auditStatus === "Y" || this.infoForm.auditStatus === "Y2") {
            //   return true;
            // }
            return true;
          }
        } else {
          return false;
        }
      },
      // 根据审批状态判断
      //1.做内容确认时不用看到[申请审批]按钮
      isApplyDisabled() {
        if (this.infoForm.auditStatus === "S") {
          return false;
        }
        // else if(this.infoForm.appealStatus === "Y") {
        //   return true;
        // }
        if (this.infoForm.contentConfirmFlag === "N" || this.infoForm.auditStatus === "D" || this.infoForm.auditStatus === "D1" || this.infoForm.auditStatus === "N") {
          if (this.infoForm.confirmFlag !== "Y") {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      },
      // 申诉按钮是否显示
      isShowAppealBtn() {
        if (this.infoForm.employeeId === this.userInfo.userId) {
          if (this.infoType !== 'Add' && this.infoType !== 'Audit') {
            if (this.infoForm.auditStatus === "Y") {
              return true;
            }
          }
        }
      },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S";
      },
      isShowApplyBtn() {
        if (this.infoForm.employeeId === this.userInfo.userId || this.infoType === "Add" || this.infoType === "Audit") {
          return false;
        } else {
          return true;
        }
      },
      // 处理内容确认=是时控制
      contentFirmEqualIs() {
        if (this.infoForm.contentConfirmFlag === "O") {
          return true;
        }
      },
      // 员工姓名单独控制
      disEmployeeNameAndMonth1() {
        if(this.infoType !== "Add") {
          return true;
        }
      },
      // 员工反馈控制
      isEmployeeSelf() {
        if (this.infoForm.employeeId === this.userInfo.userId && this.infoType === "Update") {
          return false;
        } else {
          return true;
        }
      },
      // 主表得分在员工登陆且审批状态为不确认时要隐藏起来
      isShowScoreInput() {
        if (this.infoForm.employeeId === this.userInfo.userId) {
          if (this.infoForm.auditStatus === "Y") {
            return true;
          } else {
            return false;
          }
        } else {
          return true;
        }
      }
    },
    methods: {
      cellStyles: cellStyle,
      // 处理分页状态不保存bug
      currentPageNumChange(val) {
        this.pageData.pageNum = val;
      },
      pageSizeChange(val) {
        this.pageData.pageSize = val;
      },
      getAssessmentGrade(scores) {
        if (90 < scores && scores <= 100) {
          return "A";
        } else if (80 < scores && scores <= 90) {
          return "B";
        } else if (70 <= scores && scores <= 80) {
          return "C";
        } else if (60 <= scores && scores < 70) {
          return "D";
        } else if (scores < 60 && scores > 0) {
          return "E"
        } else {
          return null;
        }
      },
      // 获取考核等级处理函数
      async getScoreNews() {
        const { data: res } = await getScoreNews({
          deptId: this.infoForm.deptId,
          year1: this.infoForm.year1,
          docEntry: this.infoForm.docEntry
        });
        res.filter(item => {
          if (item.grade == this.getAssessmentGrade(this.newScore)) {
            if (item.baseNumber < item.assessmentNumber + 1) {
              this.isMoreAssessmentGrade = item.baseNumber < item.assessmentNumber + 1;
            } else {
              this.isMoreAssessmentGrade = false;
              // 如果baseNumber > assessmentNumber，将this.getAssessmentGrade(this.newScore)
              // 返回值赋值给assessmentGrade
              this.infoForm.assessmentGrade = this.getAssessmentGrade(this.newScore);
            }
          }
        })
        if (this.isMoreAssessmentGrade == true) {
          this.$alert("考核等级为" + item.grade + "级的人数已经用完，请重新打分。", "提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return;
        }
      },
      // 获取审批情况列表数据
      fetchDataAuditMemo: getfileTaskList,
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      // 审批情况弹窗
      // backAuditProcess() {
      //   this.auditProcessDialog = false;
      // },
      addAuditProcess() {
        this.form.docType = "employeeAssessment";
        this.form.docEntry = this.infoForm.docEntry;
        this.auditProcessDialog = true;
      },
      // 清除表格复选框选中状态
      clearTableChecked() {
        this.$refs.workPlanTableCard2.clearSelection();
      },
      isClearTableChecked() {
        if (this.workPlanDialog == false) {
          this.clearTableChecked();
        }
      },
      // 申诉
      auditClick() {
        this.parentDocEntry = this.infoForm.docEntry;
        this.parentDeptName = this.infoForm.deptName;
        this.parentDeptId = this.infoForm.deptId;
        this.parentPostName = this.infoForm.post;
        this.parentEmployeeName = this.infoForm.employeeName;
        this.parentEmployeeId = this.infoForm.employeeId;
        this.parentAppealStatus = this.infoForm.appealStatus;
        this.auditVisible = true;
      },
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      //审批
      async doApply() {
        const res = await getUserTaskInfo({
          docType: "employeeAssessment",
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId,
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工' + this.infoForm.employeeName + '的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo);
            }).catch(() => { })
        }
      },
      async doBack() {
        const res = await getUserTaskInfo({
          docType: "employeeAssessment",
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId,
        });
        if (res.data && res.data.length) {
          this.$confirm('是否驳回员工' + this.infoForm.employeeName + '的申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id, this.auditMemo);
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
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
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
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
        }

        this.getData();
      },
      //申请审批
      commitApply() {
        this.computeScore();
        if (this.validateDetailKpa() &&
          this.validateDetailKpi() &&
          this.validateScoreIsNull() &&
          this.changePercent() &&
          this.validateScore() &&
          this.validKpiAndKpaPercent()
        ) {
          updateEmployeeAssessment(this.infoForm).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            } else {
              this.$message({
                type: "error",
                message: "信息有误!",
              });
            }
          });
          return fileApply({
            docEntry: this.infoForm.docEntry,
          }).then(res => {
            changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
            changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
            changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
            changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
            if (res.code == 1) {
              this.$message.success('申请' + res.message);
            }
            this.getData();
          })
        } else {
          // return this.$message.info("得分为空，无法执行操作")
        }
      },
      // 得分确认
      async scoreConfirmBtn() {
        const res = await updateConfirmFlag({
          docEntry: this.infoForm.docEntry,
        });
        if (res.code == 1) {
          this.$message.success('提交' + res.message);
        }
        this.getData();
      },
      // 内容确认
      async contentConfirmBtn() {
        const res = await updateContentConfirmFlag({
          docEntry: this.infoForm.docEntry,
        })
        if (res.code == 1) {
          this.$message.success('提交' + res.message);
        }
        this.getData();
        if (this.infoForm.contentConfirmFlag === "Y") {
          this.infoType = "View";
          this.optype = "View";
        }
        this.getData();
      },
      // 第一个表格处理从表数据返回给this.dataList
      workPlanData() {
        return new Promise((resolve) => {
          resolve(getEmployeeScheduleInfoByMonth1(this.workPlanForm));
        }).then((res) => {
          // 过滤审批状态为审批同意通过的
          if (res.data.auditStatus === "Y") {
            return this.dataList = res.data.thisItems;
          }

        });
      },
      // 点击展开调取工作计划
      addWorkPlanDialog() {
        this.workPlanForm.year1 = "";
        this.workPlanForm.month1 = "";
        this.workPlanForm.employeeId = "";
        this.workPlanForm.year1 = this.infoForm.year1;
        this.workPlanForm.month1 = this.infoForm.month1;
        this.workPlanForm.employeeId = this.infoForm.employeeId;
        this.workPlanDialog = true;
        this.$refs.workPlanTableCard.query();
      },
      // tab选项卡点击事件处理函数
      async handleClick(tab) {
        this.activeName = tab.name;
        this.handleDataRefreshHeightCount(this.activeName);
      },
      //处理数据刷新高度计算
      handleDataRefreshHeightCount(activeNameVal) {
        if (activeNameVal === "KPA") {
          const newArr = this.infoForm.kpaItems.map((e) => e);
          this.infoForm.kpaItems = [];
          setTimeout((_) => {
            this.infoForm.kpaItems = newArr;
          }, 0);
        }
        if (activeNameVal === "KPI") {
          const newArr = this.infoForm.kpiItems.map((e) => e);
          this.infoForm.kpiItems = [];
          setTimeout((_) => {
            this.infoForm.kpiItems = newArr;
          }, 0);
        }
      },
      fetchData: getAssessmentStandardList2,
      addAssessmentKpi() {
        this.filterForm.post = this.infoForm.post;
        this.filterForm.itemType = "KPI";
        this.assessmentDialog = true;
        this.$refs.tableCard.query();
      },
      addAssessmentKpa() {
        this.filterForm.post = this.infoForm.post;
        this.filterForm.itemType = "KPA";
        this.assessmentDialog = true;
        this.$refs.tableCard.query();
      },
      // 全选处理函数
      handleTableSelectionChange(val) {
        this.newDetail = val;
      },
      handleWorkPlanTableSelectionChange(val) {
        this.newWorkPlan = val;
      },
      // 添加工作计划到项目名称
      addWorkPlan() {
        this.newWorkPlan.forEach(e => {
          let arr = e.scheduleName;
          this.baseDetail.itemName = arr;
          if (this.activeName === "KPI") {
            this.baseDetail.itemType = "KPI";
            let newArrKPI = Object.assign({}, this.baseDetail);
            this.infoForm.kpiItems.push(newArrKPI);
            const resKPI = new Map();
            this.infoForm.kpiItems = this.infoForm.kpiItems.filter(item => !resKPI.has(item.itemName) && resKPI.set(item.itemName, 1));
          }
          if (this.activeName === "KPA") {
            this.baseDetail.itemType = "KPA";
            let newArrKPA = Object.assign({}, this.baseDetail);
            this.infoForm.kpaItems.push(newArrKPA);
            const resKPA = new Map();
            this.infoForm.kpaItems = this.infoForm.kpaItems.filter(item => !resKPA.has(item.itemName) && resKPA.set(item.itemName, 1));
          }
        })
        // 添加完成,关闭对话框
        this.workPlanDialog = false;
        this.clearTableChecked();
      },
      // 添加调用考核库的数据
      addAssessmentDetail() {
        this.newDetail.forEach((e) => {
          if (this.activeName === "KPI") {
            let item = this.infoForm.kpiItems.filter((item) => {
              return item.assessmentId === e.assessmentId;
            });
            if (item.length == 0) {
              // 生成序号
              let itemIndex = 0;
              // for (let i = 0; i < this.infoForm.kpiItems.length; i++) {
              for (let i = this.infoForm.kpiItems.length - 1; i >= 0; i--) {
                if (e.itemType === this.infoForm.kpiItems[i].itemType) {
                  itemIndex = this.infoForm.kpiItems[i].itemIndex;
                }
              }

              let newDetail = Object.assign({}, this.baseDetail);
              newDetail.assessmentId = e.assessmentId;
              newDetail.assessmentMode = e.assessmentMode;
              newDetail.assessmentType = e.assessmentType;
              newDetail.description = e.description;
              newDetail.content = e.content;
              newDetail.dataSource = e.dataSource;
              newDetail.itemIndex = itemIndex + 1;
              newDetail.itemName = e.itemName;
              newDetail.itemType = e.itemType;
              newDetail.weight = e.weight;
              newDetail.score = null;
              // if (e.itemType === 'KPI') {
              if (this.infoForm.kpiItems.length === 0) {
                this.infoForm.kpiItems.push(newDetail);
              } else {
                this.infoForm.kpiItems.push(newDetail);
                // this.infoForm.kpiItems.splice(itemIndex, 0, newDetail);
              }
              // }
              // if (e.itemType === 'KPA') {
              //   this.infoForm.items.push(newDetail)
              // }
            }
          } else if (this.activeName === "KPA") {
            let item = this.infoForm.kpaItems.filter((item) => {
              return item.assessmentId === e.assessmentId;
            });

            if (item.length == 0) {
              // 生成序号
              let itemIndex = 0;
              // for (let i = 0; i < this.infoForm.kpaItems.length; i++) {
              for (let i = this.infoForm.kpaItems.length - 1; i >= 0; i--) {
                if (e.itemType === this.infoForm.kpaItems[i].itemType) {
                  itemIndex = this.infoForm.kpaItems[i].itemIndex;
                }
              }

              let newDetail = Object.assign({}, this.baseDetail);
              newDetail.assessmentId = e.assessmentId;
              newDetail.assessmentMode = e.assessmentMode;
              newDetail.assessmentType = e.assessmentType;
              newDetail.description = e.description;
              newDetail.content = e.content;
              newDetail.dataSource = e.dataSource;
              newDetail.itemIndex = itemIndex + 1;
              newDetail.itemName = e.itemName;
              newDetail.itemType = e.itemType;
              newDetail.weight = e.weight;
              newDetail.score = null;
              // if (e.itemType === 'KPI') {
              if (this.infoForm.kpaItems.length === 0) {
                this.infoForm.kpaItems.push(newDetail);
              } else {
                // this.infoForm.kpaItems.splice(itemIndex, 0, newDetail);
                this.infoForm.kpaItems.push(newDetail);
              }
            }
          }
        });
        // const res = new Map();
        // this.infoForm.items = this.infoForm.items.filter(item => !res.has(item.assessmentId) && res.set(item.assessmentId, 1));
        this.assessmentDialog = false;
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getEmployeeAssessmentInfo({ docEntry: this.oid }).then((res) => {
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
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (
                valid &&
                this.validateDetailKpa() &&
                this.validateDetailKpi()
              ) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  addEmployeeAssessment(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      this.oid = res.data.docEntry;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                }
                else if (this.infoType === "Update") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.infoForm.createBy;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 调用考核等级函数
                  // 如果分值建议、得分校验成功 再进行修改保存操作
                  if (this.infoForm.createBy === this.userInfo.userId &&
                    this.infoForm.contentConfirmFlag === "Y" &&
                    (this.infoForm.auditStatus !== "Y" || this.infoForm.auditStatus !== "Y2") &&
                    this.infoForm.confirmFlag !== "Y"
                  ) {
                    if (this.validateScore() && this.changePercent() && this.validateScoreIsNull() && this.validKpiAndKpaPercent() && this.getScoreNews()) {
                      // 修改/保存
                      updateEmployeeAssessment(this.infoForm).then((res) => {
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
                      });
                    } else {
                      return false;
                    }
                  } else {
                    // 修改/保存
                    updateEmployeeAssessment(this.infoForm).then((res) => {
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
                    });
                  }
                }
              }
            })
          })
      },
      //高级搜索(远程搜索)
      async findEmployeeByName(employeeName) {
        if (!employeeName) {
          this.userByNames = [];
          return;
        }
        this.userByNameLoading = true;
        const res = await getEmployeeListByName({ employeeName: employeeName });
        if (res.data && res.data.length) this.userByNames = res.data;
        this.userByNameLoading = false;
      },
      // 级联选择(部门名称和岗位随员工姓名改变而改变)
      async changeEmployeeName(val) {
        const result1 = this.userByNames.find(
          (item) => item.employeeName === val
        );
        if (val !== "") {
          this.infoForm.deptName = result1.deptName;
          this.infoForm.employeeName = result1.employeeName;
          this.infoForm.employeeId = result1.employeeId;
          this.infoForm.deptId = result1.deptId;
          this.infoForm.post = result1.post;
          // 调用考核项目带出kpi或kpa项目
          const { data: res } = await getAssessmentStandardListByPost(
            result1.post
          );
          //返回checkFlag结果为Y的数据
          const isCheckFlag_Y = res.filter(item => item.checkFlag === "Y");
          this.kpiRes = isCheckFlag_Y.filter((item) => item.itemType === "KPI");
          this.kpaRes = isCheckFlag_Y.filter((item) => item.itemType === "KPA");
          this.infoForm.kpiItems = [];
          this.kpiRes.forEach((e) => {
            let obj = e;
            let newDetails = Object.assign({}, this.baseDetail, obj);
            this.infoForm.kpiItems.push(newDetails);
          });
          this.infoForm.kpaItems = [];
          this.kpaRes.forEach((e) => {
            let obj = e;
            let newDetails = Object.assign({}, this.baseDetail, obj);
            this.infoForm.kpaItems.push(newDetails);
          });
          // }
        } else {
          this.infoForm.deptName = "";
          this.infoForm.post = "";
          this.infoForm.kpiItems = [];
          this.infoForm.kpaItems = [];
        }
      },
      // 新增api明细
      addDetailKpi() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.kpiItems) {
            this.infoForm.kpiItems = [];
          }
          if (this.validateDetailKpi()) {
            this.baseDetail.itemType = "KPI";
            let newDetail2 = Object.assign({}, this.baseDetail);
            this.infoForm.kpiItems.push(newDetail2);
          }
        }
      },
      // 新增api明细
      addDetailKpa() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.kpaItems) {
            this.infoForm.kpaItems = [];
          }
          if (this.validateDetailKpa()) {
            this.baseDetail.itemType = "KPA";
            let newDetail2 = Object.assign({}, this.baseDetail);
            this.infoForm.kpaItems.push(newDetail2);
          }
        }
      },
      // 清空kpi表格
      clearDetailKpi() {
        if (!(this.infoType === "View")) {
          this.infoForm.kpiItems = [];
        }
        this.infoForm.kpiScore = 0;
        this.infoForm.kpaScore = 0;
      },
      // 清空kpa表格
      clearDetailKpa() {
        if (!(this.infoType === "View")) {
          this.infoForm.kpaItems = [];
        }
        this.infoForm.kpiScore = 0;
        this.infoForm.kpaScore = 0;
      },
      // 删除kpi明细
      deleteDetailKpi() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要删除的明细");
            this.$alert("请选择要删除的明细！", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            this.$confirm(
              "确认要删除所选数据？" + this.currentRowKey.itemName,
              "删除",
              { type: "warning" }
            )
              .then(() => {
                this.infoForm.kpiItems.splice(
                  this.infoForm.kpiItems.indexOf(this.currentRowKey),
                  1
                );
              })
              .catch(() => { });
          }
          this.computeScore();
        }
      },
      // 删除kpa明细
      deleteDetailKpa() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要删除的明细");
            this.$alert("请选择要删除的明细！", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            this.$confirm(
              "确认要删除所选数据？" + this.currentRowKey.itemName,
              "删除",
              { type: "warning" }
            )
              .then(() => {
                this.infoForm.kpaItems.splice(
                  this.infoForm.kpaItems.indexOf(this.currentRowKey),
                  1
                );
              })
              .catch(() => { });
          }
          this.computeScore();
        }
      },
      // 复制kpi
      copyDetailKpi() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要复制的明细");
            this.$alert("请选择要复制的明细！", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            if (this.validateDetailKpi()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.kpiItems.push(obj);
            }
          }
        }
      },
      // 复制kpa
      copyDetailKpa() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要复制的明细");
            this.$alert("请选择要复制的明细！", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            if (this.validateDetailKpa()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.kpaItems.push(obj);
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
      validateDetailKpi() {
        if (this.infoForm.kpiItems && this.infoForm.kpiItems.length > 0) {
          for (let item of this.infoForm.kpiItems) {
            let ruleKeys = Object.keys(this.kpiDetailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.kpiDetailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
      },
      validateDetailKpa() {
        if (this.infoForm.kpaItems && this.infoForm.kpaItems.length > 0) {
          for (let item of this.infoForm.kpaItems) {
            let ruleKeys = Object.keys(this.kpaDetailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.kpaDetailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
      },
      validKpiAndKpaPercent() {
        if (this.infoForm.kpiPercent === null || this.infoForm.kpaPercent === null) {
          this.$message.error("请输入kpi占比/kpa占比!");
          return false;
        }
        return true;
      },
      validateScoreIsNull() {
        // // kpi/kpa得分校验
        if (this.infoForm.contentConfirmFlag === "Y") {
          const hasKPIScore = this.infoForm.kpiItems.find(item => {
            return item.score === null || item.score === "";
          })
          const hasKPAScore = this.infoForm.kpaItems.find(item => {
            return item.score === null || item.score === "";
          })
          // kpi/kpa分值建议校验
          const hasKPIWeight = this.infoForm.kpiItems.find(item => {
            return item.weight === null || item.weight === "";
          })
          const hasKPAWeight = this.infoForm.kpaItems.find(item => {
            return item.weight === null || item.weight === "";
          })
          if (this.infoForm.kpiItems !== 0) {
            if ((hasKPIScore && hasKPIScore.length !== 0) || (hasKPIWeight && hasKPIWeight.length !== 0)) {
              this.$message.error("请输入KPI为数字类型的得分或分值建议");
              return false;
            }
          }
          return true;
          if (this.infoForm.kpaItems !== 0) {
            if ((hasKPAScore && hasKPAScore.length !== 0) || (hasKPAWeight && hasKPAWeight.length !== 0)) {
              this.$message.error("请输入KPA为数字类型的得分或分值建议");
              return false;
            }
          }
          return true;
        }
        return true;
      },
      validateScore() {
        var that = this;
        var kpiScores = that.infoForm.kpiItems,
          kpaScores = that.infoForm.kpaItems;
        // 初始化得分和分值
        that.kpiWeightTotal = 0;
        that.kpiScoreTotal = 0;
        that.kpaWeightTotal = 0;
        that.kpaScoreTotal = 0;
        that.kpiWeight = 0;
        that.kpaWeight = 0;
        if (kpiScores.length > 0) {
          that.kpiWeight = kpiScores
            .map((item) => item.weight)
            .reduce((total = 0, num) => {
              return Number(total) + Number(num);
            });
        }
        if (kpaScores.length > 0) {
          that.kpaWeight = kpaScores
            .map((item) => item.weight)
            .reduce((total = 0, num) => {
              return Number(total) + Number(num);
            });
        }
        // 检查得分是不是比分值大
        for (var i = 0; i < that.infoForm.kpiItems.length; i++) {
          that.kpiWeightTotal += Number(that.infoForm.kpiItems[i].weight);
          that.kpiScoreTotal += Number(that.infoForm.kpiItems[i].score);
        }
        for (var j = 0; j < that.infoForm.kpaItems.length; j++) {
          that.kpaWeightTotal += Number(that.infoForm.kpaItems[j].weight);
          that.kpaScoreTotal += Number(that.infoForm.kpaItems[j].score);
        }
        function checkKpiAndKpaWeightEqual100(kpiWeight, kpaWeight, that) {
          if (kpiWeight !== 100 || kpaWeight !== 100) {
            that.$alert(`当前KPI分值建议和KPA分值建议分别为: ${kpiWeight}、${kpaWeight}, KPI/KPA的分值建议必须等于100`, "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
            // that.$message.info(`当前KPI分值建议和KPA分值建议分别为: ${kpiWeight}、${kpaWeight}, KPI/KPA的分值建议必须等于100`);
            return false;
          }
          return true;
        }
        // 
        function checkScoreAndWeight(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) {

          function checkWeightVSScore(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) {
            if (
              that.infoForm.kpiItems.length !== 0 && that.infoForm.kpaItems.length !== 0
            ) {
              if
                (
                Number(kpiScoreTotal) + Number(kpaScoreTotal) >
                Number(kpiWeightTotal) + Number(kpaWeightTotal)
              ) {
                // that.$message.info("得分比分值建议大");
                that.$alert("得分比分值建议大", "提示", {
                  confirmButtonText: "确定",
                  type: 'warning'
                })
                return false;
              }
              return true;
            }
            return true;
          }
          function checkWeightVSScoreKpiOrKpa(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) {
            if (that.infoForm.kpiItems.length !== 0) {
              if (Number(kpiScoreTotal) > Number(kpiWeightTotal)) {

                // kpiScoreTotal = 0;
                // kpiWeightTotal = 0;
                // that.$message.info("kpi得分比kpi分值建议大");
                that.$alert("kpi得分比kpi分值建议大", "提示", {
                  confirmButtonText: "确定",
                  type: 'warning'
                })
                return false;
              }
            }
            if (that.infoForm.kpaItems.length !== 0) {
              if (Number(kpaScoreTotal) > Number(kpaWeightTotal)) {
                // that.$message.info("kpa得分比kpa分值建议大");
                that.$alert("kpa得分比kpa分值建议大", "提示", {
                  confirmButtonText: "确定",
                  type: 'warning'
                })
                return false;
              }
            }
            return true;
          }
          function checkKpiOrKpaNotEqual0(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) {
            if (that.infoForm.kpiItems.length !== 0) {
              if (Number(kpiScoreTotal) === 0) {
                // that.$message.info("kpi的得分不能为0!");
                that.$alert("kpi的得分不能为0", "提示", {
                  confirmButtonText: "确定",
                  type: 'warning'
                })
                return false;
              }
            }
            if (that.infoForm.kpaItems.length !== 0) {
              if (Number(kpaScoreTotal) === 0) {
                // that.$message.info("kpa的得分不能为0!");
                that.$alert("kpa的得分不能为0", "提示", {
                  confirmButtonText: "确定",
                  type: 'warning'
                })
                return false;
              }
            }
            return true;
          }
          // 如果得分和分值建议的比较为True、kpi/kpa的得分不为0和KPI/KPA的分值建议必须等于100时  返回True
          if (!checkWeightVSScore(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) ||
            !checkKpiOrKpaNotEqual0(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that) ||
            !checkWeightVSScoreKpiOrKpa(kpiWeightTotal, kpaWeightTotal, kpiScoreTotal, kpaScoreTotal, that)) {
            return false;
          }
          return true;
        }
        if (!checkScoreAndWeight(that.kpiWeightTotal, that.kpaWeightTotal, that.kpiScoreTotal, that.kpaScoreTotal, that) ||
          !checkKpiAndKpaWeightEqual100(that.kpiWeight, that.kpaWeight, that)) {
          return false;
        }
        return true;
      },
      computeScore() {
        let kpiScores = this.infoForm.kpiItems,
          kpaScores = this.infoForm.kpaItems;
        if (kpiScores.length === 0) {
          this.infoForm.kpiScore = 0;
        } else {
          this.infoForm.kpiScore = kpiScores
            .map((item) => item.score)
            .reduce((total, num) => {
              return Number(total) + Number(num);
            }, 0);
        }

        if (kpaScores.length === 0) {
          this.infoForm.kpaScore = 0;
        } else {
          this.infoForm.kpaScore = kpaScores
            .map((item) => item.score)
            .reduce((total, num) => {
              return Number(total) + Number(num);
            }, 0);
        }
        // }
        // 计算得分
        if (this.infoForm.kpaPercent && this.infoForm.kpiPercent) {
          this.infoForm.score =
            (this.infoForm.kpaPercent / 100) * this.infoForm.kpaScore +
            (this.infoForm.kpiPercent / 100) * this.infoForm.kpiScore;
        } else {
          this.infoForm.score = 0;
        }
      },
      changePercent() {
        // 计算得分
        if (
          this.infoForm.kpaPercent &&
          this.infoForm.kpiPercent &&
          Number(this.infoForm.kpiPercent) + Number(this.infoForm.kpaPercent) !== 100
        ) {
          // this.$message.info("KPI占比和KPA占比总和必须等于100%!");
          this.$alert("KPI占比和KPA占比总和必须等于100%!", "提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return false;
        } else {
          if (this.infoForm.kpaPercent && this.infoForm.kpiPercent) {
            this.infoForm.score =
              (this.infoForm.kpaPercent / 100) * this.infoForm.kpaScore +
              (this.infoForm.kpiPercent / 100) * this.infoForm.kpiScore;

          } else {
            this.infoForm.score = 0;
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
      // Assessment返回
      backAssessment() {
        this.assessmentDialog = false;
      },
      // 工作计划返回按钮
      backWorkPlan() {
        this.workPlanDialog = false;
      },
      //小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `小计`;
            return;
          }
          const values = data.filter(
            (item) => item.itemType === "KPI" || item.itemType === "KPA"
          );
          const values_values = values.map((item) =>
            Number(item[columns.property])
          );
          if (!values_values.every((value) => isNaN(value))) {
            if (columns.property === "score" || columns.property === "weight") {
              sums[index] = values_values.reduce((prev, curr) => {
                const value = Number(curr);
                if (!isNaN(value)) {
                  return Number(prev) + Number(curr);
                } else {
                  return Number(prev);
                }
              }, 0);
              sums[index] += 0;
            } else {
              sums[index] = null;
            }
          }
        });
        return sums;
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: "auditStatus",
          }),
          selectApi.getStandardCode({
            codeName: "appealStatus",
          }),
          selectApi.getStandardCode({
            codeName: "confirmFlag",
          }),
          selectApi.getStandardCode({
            codeName: "contentConfirmFlag",
          })
        ]);
        this.selectData = {
          auditStatusList: results[0].data,
          appealStatusList: results[1].data,
          confirmFlagList: results[2].data,
          contentConfirmFlagList: results[3].data,
        };
      },
    }
  }
</script>
<style lang="scss" scoped>
  .formBox-title {
    div {
      .el-button:nth-child(2) {
        margin-right: 50px;
      }
    }
  }

  ::v-deep {

    /* 员工反馈样式 */
    .el-row.content-memo {
      .el-col {
        .el-form-item {
          .el-form-item__label {
            color: rgba(0, 0, 255) !important;
          }

          .el-input__inner {
            color: rgba(0, 0, 255) !important;
          }
        }
      }
    }

    .el-form-item__label {
      width: 123px !important;
    }

    .el-form-item__content {
      margin-left: 123px !important;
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
      tbody {

        tr {
          td {
            .cell {

              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  color: #000 !important;
                  text-align: left;
                }
              }
            }
          }

          td:nth-child(1),
          td:nth-child(2),
          td:nth-last-child(2),
          td:nth-last-child(3) {

            .cell {

              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  text-align: center !important;
                }
              }
            }
          }
        }
      }
    }

    /* 设置单元格的样式 */
    .el-table.is-show-score-class {
      tbody {

        tr {
          td {
            .cell {

              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  color: #000 !important;
                  text-align: left;
                }
              }
            }
          }

          td:nth-last-child(3) {
            .cell {

              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  text-align: left !important;
                }
              }
            }
          }

          td:nth-child(1),
          td:nth-child(2),
          td:nth-last-child(2) {

            .cell {

              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  text-align: center !important;
                }
              }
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

    .el-dialog-div {
      .el-dialog {
        width: 1800px !important;
      }
    }

    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
          height: 0px;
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
        width: 1000px !important;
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
        padding-left: 300px;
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