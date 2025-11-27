<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{infoTitle}}-年度考核</span>
        <div>
          <!-- <el-button 
            type="primary" 
            size="small" 
            :disabled="isAuditProcss"
            @click="addAuditProcess">
            审批情况
          </el-button> -->
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="70px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName"> 
              <el-input disabled v-model="infoForm.employeeName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="年度" prop="year1">
              <el-input disabled v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门" prop="deptName">
              <el-input disabled v-model="infoForm.deptName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
          <!-- <el-col :span="6" v-if="isEmployee"> -->
            <el-form-item label="岗位类型" prop="type1">
              <el-select disabled v-model="infoForm.type1">
                <el-option 
                  :label="option.text" 
                  :value="option.id"
                  v-for="option in localDataSource.type1" 
                  :key="option.id" 
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-input disabled v-model="infoForm.post" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName + '(%)'" prop="managerAuditPercent">
              <el-input 
                v-model="infoForm.managerAuditPercent" 
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName" prop="managerAuditScore">
              <el-input 
                v-model="infoForm.managerAuditScore" 
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName + '签名'" prop="managerAuditSign">
              <el-input disabled v-model="infoForm.managerAuditSign" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="总得分" prop="score">
              <el-input v-model="infoForm.score" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName + '(%)'" prop="checkerAuditPercent">
              <el-input 
                v-model="infoForm.checkerAuditPercent" 
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName" prop="checkerAuditScore">
              <el-input 
                v-model="infoForm.checkerAuditScore" 
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName + '签名'" prop="checkerAuditSign">
              <el-input disabled v-model="infoForm.checkerAuditSign" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="创建人" prop="createName">
              <el-input disabled v-model="infoForm.createName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建时间" prop="createTime">
              <el-date-picker v-model="infoForm.createTime" ref="createTime" autocomplete disabled
                value-format="yyyy-MM-dd" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="更新时间" prop="updateTime">
              <el-date-picker v-model="infoForm.updateTime" ref="updateTime" autocomplete disabled
                value-format="yyyy-MM-dd" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="更新人" prop="updateName">
              <el-input :maxlength="30" placeholder="请输入更新人" disabled v-model="infoForm.updateName" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row>
          <el-col :span="24">
            <el-form-item label="自我述职" prop="content">
              <el-input contenteditable="true" type="textarea" v-model="infoForm.content"/>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row>
          
          <el-col :span="6">
            <el-form-item label="自评" prop="performance">
              <el-checkbox-group 
                v-model="performanceLists"
                size="mini"
                :max="1">
                <!-- <el-checkbox v-for="(item,index) in performanceLists" :label="item" :key="index">{{item}}</el-checkbox> -->
                <el-checkbox label="胜任">胜任</el-checkbox>
                <el-checkbox label="基本胜任">基本胜任</el-checkbox>
                <el-checkbox label="不胜任">不胜任</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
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
            :span="6"
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2' 
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue' 
            : this.infoForm.auditStatus === 'N' ? 'font-color-red' 
            : ''"
          >
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24" class="remark">
            <el-form-item label="备注:">
            <!-- <el-form-item label="备注:" prop="remark"> -->
              <div>
                <p>1.评分标准参照绩效考核《1-1单项评分标准》执行</p>
                <p>2.员工如无直接上级，部门经理评分占100%。</p>
              </div>
              <!-- <el-input v-model="infoForm.remark" /> -->
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
      <!-- 审批情况 -->
      <!-- <div class="el-dialog-div3">
        <el-dialog :visible.sync="auditProcessDialog" width="200px">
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
          :columns="auditMemoColumns" 
          :getList="fetchData" 
          />
        </el-dialog>
      </div> -->
  </div>
</template>
<script>
  import * as api_hr from '@/api/hr/hrAnnualAssessmentController';
  import { getTime } from '@/utils/getCurrentTime';
  import localDataSource from './localDataSource';
  import { mapGetters } from 'vuex';
  import { cellStyle } from "@/utils/cellStyle";
  import { dateFormat } from '@/utils';
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  import changeAuditStatus from './changeAuditStatus';
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  // import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController"; 

  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: 'AnnualAssessmentInfo',
    props: {
      oid: {
        type: String,
        default: ''
      },
      optype: {
        type: String,
        default: 'add'
      }
    },
    data() {
      return {
        isEmployee: true,
        performanceLists: [],//自评
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          })
        },
        auditMemo: "",
        score: null,
        auditMemoDialog: false,
        auditProcessDialog: false,
        // 复核人数组
        isManager:["综合业务部经理","风控经理","主任","财务经理"],
        isAssistantManager:["综合业务部副经理","风控副经理","副主任",
        // "人力资源高级主管","网络管理高级主管","后勤主管",
        "财务副经理",
        // "资金主管","高级主管","核算主管"
        ],
        userByNameLoading: false,
        userByNames: [],
        noEmpty,
        localDataSource: localDataSource,
        dynicName: "",
        directName: "",
        // 审批意见
        auditForm: {
          auditMemo: "",
          score: null,
        },
        form: {
          docEntry: "",
          docType: ""
        },
        infoForm: {
          applicant: "",
          applyDate: "",
          applyMemo: "",
          auditBy: "",
          auditDate: "",
          auditMemo: "",
          auditName: "",
          auditStatus: "",
          employeeName: "",
          year1: null,
          deptName: "",
          post: "",//岗位
          type1: "",//岗位类型
          checkerAuditPercent: null,//复核人打分占比
          checkerAuditScore: null,//复核人打分
          checkerAuditSign: "",//复核人签名
          content: "",//自我述职
          managerAuditPercent: null,//直接领导打分占比
          managerAuditScore: null,//直接领导打分
          managerAuditSign: "",//直接领导签名
          performance: "",//自评
          remark: "",//备注
          score: null,//总得分
          toDate: "",
          createBy: "",//创建人
          createName: "",
          createTime: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          userId: "",
          deptId: "",
          oid: "",
          docEntry: "",
          docNo: "",
          docTitle: "",//单据题头
          employeeCode: "",
          employeeId: "",
          fromDate: "",
        },
        infoType: this.optype,
        rules: {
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
      }
    },
    computed: {
      activeIndex() {
        return this.stepList.length
      },
      // 审批情况
      // isAuditProcss() {
      //   return this.infoForm.auditStatus === "D";
      // },
      infoTitle() {
        return { 'View': '查阅' }[this.infoType] || ''
      },
      ...mapGetters(['userInfo'])
    },
    created() {
      this.infoForm.auditStatus = "D";
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      // this.computeTotalScore();
      this.form.docEntry = this.oid;
      this.form.docType = "annualAssessment";
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      fetchData: getfileTaskList,
      cellStyles: cellStyle,
      // addAuditProcess() {
      //   this.auditProcessDialog = true;
      // },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api_hr.getAnnualAssessmentInfo({ docEntry: this.oid }).then(res => {
            if (res.data) {
              if(res.data.type1 == "1") {
                this.dynicName = "总经理室";
                this.directName = "分管领导";
              } else if(res.data.type1 == "2") {
                this.dynicName = "总经理室";
                this.directName = "部门经理";
              } else if(res.data.type1 == "3") {
                this.dynicName = "部门经理";
                this.directName = "直接领导";
              }
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              let performanceText = this.infoForm.performance;
              if(performanceText) {
                this.performanceLists = performanceText.split(",");
              }
            }
          })
        }
      },
      // 返回
      backList() {
        this.$emit('handleCancel', false)
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ])
        this.selectData = {
          auditStatusList: results[0].data
        }
      }
    },
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
    /* 复选框的钩 */
    .el-checkbox__input.is-disabled.is-checked {
      .el-checkbox__inner {
        background-color: #409EFF;
        &::after {
          border-color:#fff;
        }
      }
    }
    
    /* 自述 */
    .el-checkbox-group {
      .el-checkbox {
        margin-right: 10px;
        .el-checkbox__input {
          .el-checkbox__inner {
            border: 1px solid #000;
          }
        }
      }
    }
    /* 自评 */
    .el-checkbox-group {
      width: 232px;
    }
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
      }
    }
    .formBox.topForm.infoPage {
      .el-form {
        .el-row {
          .el-col {
            .el-form-item {
              .el-form-item__content {
                .el-textarea__inner {
                  height: 200px;
                  text-align: left;
                  border: 1px solid #e6dede;
                  overflow-y: scroll;
                  margin-top: 8px;
                  font-size: 14px;
                }
              }
            }
          }
          .el-col.el-col-24.remark {
            .el-form-item {
              .el-form-item__content {
                div {
                  float: left;
                  width:280px;
                  p {
                    font-size: 12px;
                    line-height: 6px;
                  }
                }
                .el-input.el-input--small {
                  width: 986px;
                  margin-top: 10px;
                }
              }
            }
          }
        }
      }
    }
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

    .el-form {
      .el-form-item__label {
        width: 118px !important;
        padding: 0 6px 0 0;
      }
      .el-form-item__content {
        margin-left: 118px !important;
      }
    }

    /* .el-col.el-col-18 {
      .el-input {
        width: 1180px !important;
      }
    } */
  }

  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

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
      color: #409EFF;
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
</style>