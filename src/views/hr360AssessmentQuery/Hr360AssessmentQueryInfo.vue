<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>360度考核查询</span>
        <div>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" disabled
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input disabled v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="employeeName" label="员工">
              <el-input disabled v-model="infoForm.employeeName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createName" label="创建人">
              <el-input disabled v-model="infoForm.createName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createTime" label="创建时间">
              <el-date-picker
                v-model="infoForm.createTime"
                disabled
                type="date"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="auditorTotalScore" label="内部客户总分">
              <el-input disabled v-model="infoForm.auditorTotalScore" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditorNum" label="内部客户人数">
              <el-input disabled v-model="infoForm.auditorNum" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="employeeTotalScore" label="本部门总分">
              <el-input disabled v-model="infoForm.employeeTotalScore" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="employeeNum" label="本部门人数">
              <el-input disabled v-model="infoForm.employeeNum" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="score" label="360考核得分">
              <el-input disabled v-model="infoForm.score" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="updateTime" label="更新时间">
              <el-date-picker
                v-model="infoForm.updateTime"
                disabled
                type="date"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark" disabled />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div v-if="this.viewVisible" class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table
        :data="infoForm.items"
        highlight-current-row
        :show-header="true"
        ref="detailForm"
        :span-method="arraySpanMethod"
        border
        :summary-method="getSummaries"
        show-summary
        @current-change="currentChange"
        size="mini"
        style="width: 100%;"
      >
          <template v-for="col in this.columns">
          <el-table-column
            :prop="col.prop"
            :type="col.type"
            :label="col.label"
            :fixed="col.fixed"
            :width="col.width"
            :row-key="col.prop"
            :align="col.align ? col.align : 'center'"
            :minWidth="col.minWidth || ''"
            :formatter="col.formatter"
            :key="col.prop"
            :disabled="true"
            class="required"
          />
          </template>
      </el-table>
      <div>
        <p>&nbsp;评 定 等 级：优秀：91-100分   良好：81-90分   合格：70-80分   待提升：60-69分   不合格：60分以下</p>
      </div>
    </div>
  </div>
</template>
<script>
  import {
    // getHr360AssessmentInfoByAuditor,
    getHr360AssessmentQueryInfo,
    addHr360Assessment,
    updateHr360Assessment,
  } from "@/api/hr/hr360AssessmentController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  // import detailData from "./hr360AssessmentDetail.js";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { getDeptNameList } from '@/api/hr/hrDepartmentController';
  import { getEmployeeList } from "@/api/hr/hrEmployeeController";

  export default {
    name: "Hr360AssessmentQueryInfo",
    props: {
      auditorTotalScore: null,
      employeeTotalScore: null,
      auditorNum: null,
      employeeNum: null,
      score: null,
      viewVisible: {
        type: Boolean,
        default: true
      },
      oid: {
        type: String,
        default: "",
      },
      year1: '',
      employeeId: "",
      optype: {
        type: String,
        default: "",
      },
    },
    data() {
      const h = this.$createElement
      
      return {
        scoreDialog: false,
        // detailData: detailData(this),
        userByNameLoading: false,
        userByNames: [],
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            salaryTypeList: { type: Array, default: () => [] }, //薪酬模式
            gradeList: { type: Array, default: () => [] }, // 职级
            salaryLevelList: { type: Array, default: () => [] }, //薪等
            salaryScaleList: { type: Array, default: () => [] }, //薪档
            postList: { type: Array, default: () => [] }, //岗位
            deptNameList: { type: Array, default: () => [] }, //部门
          }),
        },
        baseDetail: {
          content: "",
          docEntry: "",
          id: "",
          itemName: "",
          serialNo: null,
          weight: null,
          score: null,
        },
        gradeEvaluation: {
          content: "--",
          itemName: "等级评定",
          weight: "--",
        },
        gradeList: [],
        // 查看得分(平均分)
        auditorAverageScore: null,
        baseColumnItems: [],
        infoForm: {
          auditBy: "",
          auditorAverageScore: null,//80%
          auditorCode: "",
          auditorName: "",
          auditorNames: "",
          auditorNum: null,
          auditorTotalScore: null,
          auditorType: null,
          employeeAverageScore: null,
          createBy: "",
          createName: "",
          createTime: "",
          deptId: "",
          deptName: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          employeeCode: "",
          employeeId: "",
          employeeName: "",
          employeeNames: "",
          employeeNum: null,
          employeeTotalScore: null,
          fromDate: "",
          isActive: null,
          toDate: "",
          oid: "",
          post: "",
          remark: "",
          score: null,
          updateBy: "",
          updateName: "",
          updateTime: "",
          weight: null,
          year1: null,
          items: [],
          groupItems: [],
        },
        columns: [
          {
            prop: "itemName",
            label: "考核项目",
            width: "100px",
            fixed: true,
            formatter: (row, column, cellValue, index) => {
              return h("el-input", {
                props: { value: cellValue, disabled: true },
                on: {
                  input: function(value) {
                    row[column.property] = value;
                  }
                }
              });
            }
          },
          {
            prop: "weight",
            label: "分值",
            width: "80px",
            fixed: true,
            formatter(row, column, cellValue, index) {
              return h("el-input", {
                props: { value: cellValue, disabled: true },
                on: {
                  input: function(value) {
                    row[column.property] = value;
                  }
                }
              });
            }
          },
          {
            prop: "content",
            label: "评分标准",
            width: "562px",
            fixed: true,
            formatter: (row, column, cellValue, index) => {
              return h("el-input", {
                props: { value: cellValue, disabled: true },
                on: {
                  input: function(value) {
                    row[column.property] = value;
                  }
                }
              });
            }
          }
        ],
        baseColumn: {
          prop: "",
          label: "",
          width: "80px",
          formatter: (row, column, cellValue, index) => {
            return h("el-input", {
              props: { value: cellValue, disabled: true },
              on: {
                input: function(value) {
                  row[column.property] = value;
                  this.computeScore();
                }
              }
            });
          }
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
        stepList: [],
      };
    },
    created() {
      this.getSelectData();
      this.getData();
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
    },
    computed: {
      ...mapGetters(["userInfo"]),
      isActivedBtn() {
        if(this.infoForm.isActive == 0) {
          return true;
        } else {
          return false;
        }
      }
    },
    methods: {
      // 判断被打分人得分是否为null或超过100分
      isHasNullOrMore100() {
        const hasNullOrMore100 =  this.infoForm.items.filter(item => {
          if(item.employeeName && item.employeeName !== null) {
            return item.score1 == null
          }
        })
        if(hasNullOrMore100 !== null) {
          this.$alert("您有被评分人分数为空,请填写完再来保存!", "提示", {
            confirmButtonText: "确认",
            type: "warning"
          })
          return 
        }
      },
      // 合并单元格列
      arraySpanMethod({ row, column, rowIndex, columnIndex }) {
        if(columnIndex === 1 || columnIndex === 0 || columnIndex >= 3) {
          if(rowIndex % 3 === 0) {
            return {
              rowspan: 3,
              colspan: 1
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0
            }
          }
        }
      },
      // 计算得分
      computeScore() {
        if(this.infoForm.items.length !== 0) {
          this.infoForm.score =
          this.infoForm.items.map(item => item.score)
          .reduce((pre, current) => {
            return Number(pre) + Number(current);
          }, 0)
        } else {
          this.infoForm.score = 0;
        }
      },
      // 计算分值
      computeWeight(items) {
        if(items.length !== 0) {
          this.infoForm.weight =
          items.map(item => item.weight)
          .reduce((pre, current) => {
            return Number(pre) + Number(current);
          }, 0)
        } else {
          this.infoForm.weight = 0;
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
          getHr360AssessmentQueryInfo({ year1: this.year1, employeeId: this.employeeId }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
                this.computeWeight(res.data.items);
              }
              this.infoForm.employeeTotalScore = this.employeeTotalScore;
              this.infoForm.auditorTotalScore = this.auditorTotalScore;
              this.infoForm.employeeNum = this.employeeNum;
              this.infoForm.auditorNum = this.auditorNum;
              this.infoForm.score = this.score;
              // 员工按水平展开
              for (let i = 0; i < res.data.groupItems.length; i++) {
                let baseColumn = Object.assign({}, this.baseColumn)
                baseColumn.prop = res.data.groupItems[i].groupId
                baseColumn.label = res.data.groupItems[i].auditorName
                this.columns.push(baseColumn)
              }
              this.baseColumnItems = res.data.items;
            }
          });
        }
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
        ]);
        this.selectData = {
          deptNameList: results[0].data
        };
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
      //小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `总分`;
            return;
          }
          const values_values = data.map(item =>
            Number(item[columns.property])
          );
          if (values_values.every((value) => !isNaN(value))) {
            if (index >= 3 || index == 1) {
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
    },
  };
</script>

<style lang="scss" scoped>
  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  ::v-deep {
    .el-form {
      .el-form-item__label {
        width: 98px !important;
      }
    }
    .el-table__footer {
      tbody {
        td {
          color:#000 !important;
        }
      }
    }

    .table-box {
      .el-input__inner {
        height: 25px;
        line-height:25px;
      }
    }
    
    .el-dialog-div2 {
      .el-dialog {
        width: 400px !important;
        text-align: center;
        .el-dialog__body {
          font-size: 16px;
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
      /* 去掉表头多余的下边框 */
      thead {
        tr {
          th:nth-child(-n+3) {
            /* border-bottom: none !important; */
            height: 43px !important;
          }
        }
      }
      tbody {
        /* tr:nth-child(1) {
          td:nth-child(-n+3) {
            border-top: 1px solid #8080804d !important;
          }
        } */
        tr {
          height: 25px !important;
          line-height:25px;
          td {
            div {
              height: 25px;
              line-height:25px;
            }
          }
          td:nth-child(4) {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  /* text-align: left !important; */
                }
              }
            }
          }
          
          td[rowspan = "3"] {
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
