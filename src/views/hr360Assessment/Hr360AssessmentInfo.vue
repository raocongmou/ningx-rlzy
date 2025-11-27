<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-360度考核</span>
        <div>
          <el-button @click="viewScore" type="primary" size="small">查看得分</el-button>
          <el-button :disabled="isActivedBtn" @click="commitBtn" type="primary" size="small">提交</el-button>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input disabled v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditorName" label="评分人">
              <el-input disabled v-model="infoForm.auditorName" />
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
            <el-form-item prop="updateTime" label="更新时间">
              <el-date-picker
                v-model="infoForm.updateTime"
                disabled
                type="date"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="isActive" label="提交状态">
              <el-select v-model="infoForm.isActive" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option, index) in isActiveList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark" />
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
        :span-method="arraySpanMethod"
        border
        :summary-method="getSummaries"
        :disabled="this.infoType == 'View'"
        show-summary
        @current-change="currentChange"
        size="mini"
        style="width: 100%;"
      >
        <!-- <el-table-column label="360度考核模板明细"> -->
          <!-- <template slot="header">
            <div class="header-div">
              <span class="text">
                <span class="btn add" @click="addDetail">新增</span>
                <span class="btn" @click="copyDetail">复制</span>
                <span class="btn" @click="deleteDetail">删除</span>
                <span class="btn" @click="clearDetail">清空</span>
              </span>
            </div>
          </template> -->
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
        <!-- </el-table-column> -->
      </el-table>
      <div>
        <p>&nbsp;评 定 等 级：优秀：91-100分   良好：81-90分   合格：70-80分   待提升：60-69分   不合格：60分以下</p>
      </div>
    </div>
    <div class="el-dialog-div2">
      <el-dialog :visible.sync="scoreDialog">
        <p>360°考核得分：{{this.auditorAverageScore}}</p>
      </el-dialog>
    </div>
  </div>
</template>
<script>
  import {
    getHr360AssessmentInfoByAuditor,
    addHr360Assessment,
    updateHr360Assessment,
    updateFinishFlag,
    getScore360
  } from "@/api/hr/hr360AssessmentController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  // import detailData from "./hr360AssessmentDetail.js";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { getDeptNameList } from '@/api/hr/hrDepartmentController';
  import { getEmployeeList } from "@/api/hr/hrEmployeeController";

  export default {
    name: "Hr360AssessmentInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      year1: '',
      optype: {
        type: String,
        default: "",
      },
    },
    data() {
      const h = this.$createElement
      
      return {
        // 判断分值路入筐是否为空
        hasNullValue: false,
        isActiveList: [
            { codeValue: "未提交", codeId: 0 },
            { codeValue: "已提交", codeId: 1 },
        ],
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
        // 查看得分(平均分)
        auditorAverageScore: null,
        baseColumnItems: [],
        infoForm: {
          auditBy: "",
          auditorName: "",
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
          isActive: null,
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
                props: { value: cellValue, disabled: this.optype === "View" ? true : false },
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
                props: { value: cellValue, disabled: this.optype === "View" ? true : false },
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
              props: { value: cellValue, disabled: this.optype === "View" ? true : false },
              on: {
                input: function(value) {
                  row[column.property] = value;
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
          // baseColumn: [
          //   {
          //     validator: this.validateCommon,
          //     required: true,
          //     message: "请输数值",
          //     trigger: "blur",
          //   },
          //   { max: 50, message: "最大输入长度为50字符", trigger: "blur" },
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
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
      isActivedBtn() {
        if(this.infoForm.isActive == 1) {
          return true;
        } else {
          return false;
        }
      }
    },
    methods: {
      // 判断被打分人得分是否为null或超过100分
      isHasNullOrMore100() {
        for(var i=0;i<this.infoForm.groupItems.length;i++) {
          let employeeName = this.infoForm.groupItems[i].employeeName;
          let score = 0;
          for(var j=0;j<this.infoForm.items.length;j++) {
            let scores = 0;
            switch(this.infoForm.groupItems[i].groupId) {
              case "score1" :
                scores = this.infoForm.items[j].score1;
                break;
              case "score2" :
                scores = this.infoForm.items[j].score2;
                break;
              case "score3" :
                scores = this.infoForm.items[j].score3;
                break;
              case "score4" :
                scores = this.infoForm.items[j].score4;
                break;
              case "score5" :
                scores = this.infoForm.items[j].score5;
                break;
              case "score6" :
                scores = this.infoForm.items[j].score6;
                break;
              case "score7" :
                scores = this.infoForm.items[j].score7;
                break;
              case "score8" :
                scores = this.infoForm.items[j].score8;
                break;
              case "score9" :
                scores = this.infoForm.items[j].score9;
                break;
              case "score10" :
                scores = this.infoForm.items[j].score10;
                break;
              case "score11" :
                scores = this.infoForm.items[j].score11;
                break;
              case "score12" :
                scores = this.infoForm.items[j].score12;
                break;
              case "score13" :
                scores = this.infoForm.items[j].score13;
                break;
              case "score14" :
                scores = this.infoForm.items[j].score14;
                break;
              case "score15" :
                scores = this.infoForm.items[j].score15;
                break;
              case "score16" :
                scores = this.infoForm.items[j].score16;
                break;
              case "score17" :
                scores = this.infoForm.items[j].score17;
                break;
              case "score18" :
                scores = this.infoForm.items[j].score18;
                break;
              case "score19" :
                scores = this.infoForm.items[j].score19;
                break;
              case "score20" :
                scores = this.infoForm.items[j].score20;
                break;
              case "score21" :
                scores = this.infoForm.items[j].score21;
                break;
              case "score22" :
                scores = this.infoForm.items[j].score22;
                break;
              case "score23" :
                scores = this.infoForm.items[j].score23;
                break;
              case "score24" :
                scores = this.infoForm.items[j].score24;
                break;
              case "score25" :
                scores = this.infoForm.items[j].score25;
                break;
              case "score26" :
                scores = this.infoForm.items[j].score26;
                break;
              case "score27" :
                scores = this.infoForm.items[j].score27;
                break;
              case "score28" :
                scores = this.infoForm.items[j].score28;
                break;
              case "score29" :
                scores = this.infoForm.items[j].score29;
                break;
              case "score30" :
                scores = this.infoForm.items[j].score30;
                break;
              case "score31" :
                scores = this.infoForm.items[j].score31;
                break;
              case "score32" :
                scores = this.infoForm.items[j].score32;
                break;
              case "score33" :
                scores = this.infoForm.items[j].score33;
                break;
              case "score34" :
                scores = this.infoForm.items[j].score34;
                break;
              case "score35" :
                scores = this.infoForm.items[j].score35;
                break;
              case "score36" :
                scores = this.infoForm.items[j].score36;
                break;
              case "score37" :
                scores = this.infoForm.items[j].score37;
                break;
              case "score38" :
                scores = this.infoForm.items[j].score38;
                break;
              case "score39" :
                scores = this.infoForm.items[j].score39;
                break;
              case "score40" :
                scores = this.infoForm.items[j].score40;
                break;
            }
            if(scores) {
              score = Number(score) + Number(scores)
            }
            // 如果有超过100分的退出
            if(!this.judgeScores(employeeName, score)) {
              return false;
            }
          }
        }
        return true;
      },
      judgeScores(employeeName, score) {
        if(score > 100) {
          this.$alert(employeeName + "分数超过100分，请重新评分！", "提示", {
            confirmButtonText: "确认",
            type: "warning"
          })
          return false;
        }
        return true;
      },
      // 查阅得分
      async viewScore() {
        const { data: res } = await getScore360({
          year1: this.infoForm.year1,
          employeeId: this.infoForm.auditBy,
          // employeeId: this.userInfo.userId,
        }) 
        this.auditorAverageScore = res.score;
        this.scoreDialog = true;
      },
      // 提交
      async commitBtn() {
        updateHr360Assessment(this.infoForm).then((res) => {
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key];
            }
          }
        });
        const res = await updateFinishFlag({
          year1: this.infoForm.year1,
          auditBy: this.infoForm.auditBy
        });
        if(res.code == 1) {
          this.$message.success("提交并保存成功!");
        }
        this.getData2();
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
          getHr360AssessmentInfoByAuditor({ year1: this.year1, auditBy: this.oid }).then((res) => {
            console.log('getHr360AssessmentInfoByAuditorRes', res);
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
                this.computeWeight(res.data.items);
              }
              // 员工按水平展开
              for (let i = 0; i < res.data.groupItems.length; i++) {
                let baseColumn = Object.assign({}, this.baseColumn)
                baseColumn.prop = res.data.groupItems[i].groupId
                baseColumn.label = res.data.groupItems[i].employeeName
                this.columns.push(baseColumn)
              }
              this.baseColumnItems = res.data.items;
              // this.initGradeEvaluation();
            }
          });
        }
      },
      getData2() {
        if (this.oid) {
          getHr360AssessmentInfoByAuditor({ year1: this.year1, auditBy: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
                this.computeWeight(res.data.items);
              }
            }
          });
        }
      },
      // getGradeDsc(score) {
      //   if(score >= 91 && score <= 100) {
      //     return "优秀";
      //   }
      //   else if(score >= 81 && score <= 90) {
      //     return "良好";
      //   }
      //   else if(score >= 70 && score <= 80) {
      //     return "合格";
      //   }
      //   else if(score >= 60 && score <= 69) {
      //     return "待提升";
      //   }
      //   else if(score < 60) {
      //     return "不合格";
      //   }
      // },
      // 保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              // if (valid) {
              if (valid && this.isHasNullOrMore100()) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  addHr360Assessment(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      this.$emit("commitParentEvent",res.data.oid)
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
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
                  updateHr360Assessment(this.infoForm).then((res) => {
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
            });
          })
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
      // initGradeEvaluation() {
      //   let newDetail = Object.assign({}, this.gradeEvaluation);
      //   this.infoForm.items.push(newDetail);
      // },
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
            console.log('ruleKeys', ruleKeys);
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
