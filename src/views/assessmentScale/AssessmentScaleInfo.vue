<template>
  <div>
    <div class="formBox topForm infoPage ">
      <div class="formBox-title">
        <span>单项评分标准评分说明{{infoTitle}}</span>
        <div>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item prop="docTitle" label="备注">
              <el-input v-model="infoForm.docTitle"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="margin-top: 0px;">
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" :height="360" style="width:100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="明细" align="center">
          <template slot="header">
            <div class="header-div">
              <span class="text">
                明细
                <!--  <span class="btn" @click="dialog = true">批量粘贴</span> -->
                <span class="btn add" @click="addDetail">新增</span>
                <span class="btn" @click="copyDetail">复制</span>
                <span class="btn" @click="deleteDetail">删除</span>
                <span class="btn" @click="clearDetail">清空</span>
              </span>

            </div>
          </template>
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align?col.align:'center'" :minWidth="col.minWidth||''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
  import { getAssessmentScaleInfo, addAssessmentScale, updateAssessmentScale, getPostList } from "@/api/hr/hrAssessmentScaleController";
  // import * as selectApi from "@/api/hr/hrStandardCodeController";
  import detailData from './AssessmentScaleDetailData.js'
  import { mapGetters } from 'vuex'
  import { dateFormat } from '@/utils'

  export default {
    name: "GradeInfo",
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
        detailData: detailData(this),
        //选项框select
        // selectData: {
        //   type: Object,
        //   defalut: () => ({
        //     salaryTypeList: { type: Array, default: () => [] }, //薪酬模式
        //     gradeList: { type: Array, default: () => [] }, // 职级
        //     salaryLevelList: { type: Array, default: () => [] }, //薪等
        //     salaryScaleList: { type: Array, default: () => [] }, //薪档
        //     postList: { type: Array, default: () => [] }, //岗位
        //   }),
        // },
        baseDetail: {
          id: "",//主键id
          serialNo: "",//行号
          salaryScaleDescription: "",//档次人员比例
          scalePercentDescription: "",//月度绩效奖金比例
          demension1: "",//维度1
          demension2: "",//维度2
          demension3: "",//维度3
          demension4: "",//维度4
        },
        infoForm: {
          docEntry: "",//单据号
          docNo: "",//单据号
          docTitle: "",//单据题头
          year1: "",//年度
          description: "",//说明
          remark: "",//备注
          createBy: "",//创建人
          createName: "",//创建人
          createTime: "",//创建时间
          updateBy: "",//更新人
          updateName: "",//更新人
          updateTime: "",//更新时间
          oid: "",//	
          userId: "",//
          fromDate: "",//
          toDate: "",//
          items: []
        },
        infoType: this.optype,
        rules: {
          year1: [{ required: true, message: '年度不能为空', trigger: 'change' }],
        },
        detailFormRules: {
          salaryScaleDescription: [{ validator: this.validateCommon, required: true, message: '请输入档次人员比例', trigger: 'blur' }, { max: 10, message: '档次人员比例最大输入长度为10字符', trigger: 'blur' }],
          scalePercentDescription: [{ validator: this.validateCommon, required: true, message: '请输入月度绩效奖金比例', trigger: 'blur' }, { max: 10, message: '月度绩效奖金比例最大输入长度为10字符', trigger: 'blur' }],
          demension1: [{ validator: this.validateCommon, required: true, message: '请输入维度1', trigger: 'blur' }, { max: 10, message: '维度1最大输入长度为10字符', trigger: 'blur' }],
          demension2: [{ validator: this.validateCommon, required: true, message: '请输入维度2', trigger: 'blur' }, { max: 10, message: '维度1最大输入长度为10字符', trigger: 'blur' }],
          demension3: [{ validator: this.validateCommon, required: true, message: '请输入维度3', trigger: 'blur' }, { max: 10, message: '维度3最大输入长度为10字符', trigger: 'blur' }],
          demension4: [{ validator: this.validateCommon, required: true, message: '请输入维度4', trigger: 'blur' }, { max: 10, message: '维度4最大输入长度为10字符', trigger: 'blur' }],
        },
        stepList: [],
      };
    },
    created() {
      this.infoForm.createTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
      this.infoForm.createBy = this.userInfo.userId
      this.infoForm.createName = this.userInfo.realName
      this.infoForm.year1 = dateFormat(new Date(), 'yyyy')
    },
    computed: {
      ...mapGetters([
        'userInfo',
      ]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getAssessmentScaleInfo({ docEntry: this.oid }).then((res) => {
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
              if (valid) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
                  // 新增保存
                  addAssessmentScale(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                } else if (this.infoType === "Update") {
                  // 初始化 更新时间
                  this.infoForm.updateTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
                  this.infoForm.updateBy = this.userInfo.userId
                  this.infoForm.updateName = this.userInfo.realName
                  // 修改/保存
                  updateAssessmentScale(this.infoForm).then((res) => {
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
            })
          })
      },
      addDetail() {
        if (!(this.infoType === 'View')) {
          if (!this.infoForm.items) {
            this.infoForm.items = []
          }
          if (this.validateDetail()) {
            let newDetail = Object.assign({}, this.baseDetail)
            this.infoForm.items.push(newDetail)
          }
        }
      },
      clearDetail() { // 清空表格
        if (!(this.infoType === 'View')) {
          this.infoForm.items = []
        }
      },
      deleteDetail() { // 删除明细
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要删除的明细')
          } else {
            this.infoForm.items.splice(this.infoForm.items.indexOf(this.currentRowKey), 1)
          }
          this.computeTotal()
        }
      },
      copyDetail() { // 复制
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要复制的明细')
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
        if (!value || value === '') {
          callback(new Error(rule.message || '错误'))
        }
        callback()
      },
      validateDetail() {
        if (this.infoForm.items && this.infoForm.items.length > 0) {
          for (let item of this.infoForm.items) {
            let ruleKeys = Object.keys(this.detailFormRules)
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === '') {
                this.$message.error(this.detailFormRules[fielditem][0].message)
                return false
              }
            }
          }
        }
        return true
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow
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
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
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
      background: #409EFF;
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



<style lang="scss">
  .detailForm {

    /* .el-table_header {
      thead {
        &.cell {
          &:before {
            content: "*";
            color: red;
            margin-right: 6px;
          }
        } 
      }
    } */
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {
          background-color: #e6e6e6;

          .cell {}
        }
      }

      tr:nth-child(2) {

        /* th:nth-child(1) { */
        th {
          .cell:before {
            content: '*';
            color: #F56C6C;
            margin-right: 4px;
          }
        }

        th:nth-child(10) {
          color: #b4202b;
        }
      }
    }
  }
</style>