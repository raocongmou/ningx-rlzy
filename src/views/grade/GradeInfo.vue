<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>薪等薪档{{ infoTitle }}</span>
        <div>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item prop="salaryType" label="薪酬类型">
              <el-select v-model="infoForm.salaryType">
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option, i) in selectData.salaryTypeList" :key="i"></el-option>
              </el-select>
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
    <!-- <div class="table-box detailForm" style="padding: 20px; background: #fff"> -->
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" ref="detailForm" border
        @current-change="currentChange" size="mini" style="width: 100%;">
        <el-table-column label="薪等薪档明细" align="center">
          <template slot="header">
            <div class="header-div">
              <span class="text">
                <span class="btn add" @click="addDetail">新增</span>
                <span class="btn" @click="copyDetail">复制</span>
                <span class="btn" @click="deleteDetail">删除</span>
                <span class="btn" @click="clearDetail">清空</span>
              </span>
            </div>
          </template>
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
  import {
    getSalaryStandardInfo,
    addSalaryStandard,
    updateSalaryStandard,
    getPostList,
  } from "@/api/hr/hrSalaryStandardController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import detailData from "./GradeDetailData.js";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";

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
        // 岗位名称
        filters: [],
        textPost: [],
        postId: [],
        detailData: detailData(this),
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            salaryTypeList: { type: Array, default: () => [] }, //薪酬模式
            gradeList: { type: Array, default: () => [] }, // 职级
            salaryLevelList: { type: Array, default: () => [] }, //薪等
            salaryScaleList: { type: Array, default: () => [] }, //薪档
            postList: { type: Array, default: () => [] }, //岗位
          }),
        },
        baseDetail: {
          id: "",
          docEntry: "",
          serialNo: "",
          post: "",
          grade: "",
          salaryLevel: null,
          salaryScale: "",
          salary: null,
          scaleDifference: null,
          salaryDescription: "",
          remark: "",
        },
        infoForm: {
          docEntry: "", //
          docNo: "", //
          docTitle: "", //单据题头
          salaryType: "", //薪酬类型
          postType: "", //岗位类型
          remark: "", //备注
          description: "", //说明
          createBy: "",
          createTime: "",
          updateBy: "",
          updateTime: "",
          oid: "",
          userId: "",
          items: [],
        },
        infoType: this.optype,
        rules: {
          salaryType: [
            { required: true, message: "薪酬类型不能为空", trigger: "change" },
          ],
        },
        detailFormRules: {
          post: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入岗位",
              trigger: "blur",
            },
            { max: 50, message: "岗位最大输入长度为50字符", trigger: "blur" },
          ],
          grade: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入职级",
              trigger: "blur",
            },
            { max: 10, message: "职级最大输入长度为10字符", trigger: "blur" },
          ],
          salaryLevel: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入薪等",
              trigger: "blur",
            },
          ],
          salaryScale: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入薪档",
              trigger: "blur",
            },
            { max: 10, message: "薪档最大输入长度为10字符", trigger: "blur" },
          ],
        },
        stepList: [],
      };
    },
    created() {
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.updateTime = this.infoForm.createTime;
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
    },
    mounted() {
      this.getData();
      this.getSelectData();
      // this.getPostList();
    },
    methods: {
      // 获取postName请求函数
      // async getPostList() {
      // const {data:res} = await getPostList();

      // },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getSalaryStandardInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              // 筛选post
              // const res2 = new Map();
              // const res1 = res.data.items.filter(
              //   item => !res2.has(item.post) && res2.set(item.post,1)
              // )
              // res1.forEach(item => {
              //     this.filters.push({ text: item.post, value: item.post });
              // });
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
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  addSalaryStandard(this.infoForm).then((res) => {
                    if (res) {
                      console.log(res.data.items.post);

                      // if(res.data.items.post)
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
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateSalaryStandard(this.infoForm).then((res) => {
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
            this.$message({
              type: "success",
              message: "保存成功!",
            });
          })
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({ codeName: "salaryType" }),
          selectApi.getStandardCode({ codeName: "grade" }),
          selectApi.getStandardCode({ codeName: "salaryLevel" }),
          selectApi.getStandardCode({ codeName: "salaryScale" }),
          getPostList(),
        ]);
        // console.log(results[4].data);
        // this.textPost = results[4].data
        this.selectData = {
          salaryTypeList: results[0].data,
          gradeList: results[1].data,
          salaryLevelList: results[2].data,
          salaryScaleList: results[3].data,
          postList: results[4].data,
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
            this.$message.info("请选择要删除的明细");
          } else {
            this.infoForm.items.splice(
              this.infoForm.items.indexOf(this.currentRowKey),
              1
            );
          }
          this.computeTotal();
        }
      },
      copyDetail() {
        // 复制
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$message.info("请选择要复制的明细");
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
      // 筛选岗位post
      // filterHandler(value, row, column) {
      //   const property = column["property"];

      //   return row[property] === value;
      // },
      // formatterFilters(row, column, cellValue, index) {
      //   return row.post;
      // }
    },
  };
</script>

<style lang="scss" scoped>
  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  ::v-deep {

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
        background-color: red !important;

        tr {

          td:nth-child(3),
          td:nth-child(4),
          td:nth-child(5) {
            .cell {
              .el-textarea.el-input--medium {
                .el-textarea__inner {
                  text-align: left !important;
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

<!-- <style lang="scss" scoped>
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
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
    background: #f1f1f1;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin-right: 12px;
    font-size: 12px;
  
    &:hover {
      background: #d5e1f2;
    }
  
    &.add {
      background: #0078d7;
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
        /* .btn {
             background-color: #0078d7;
           } */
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
  /* .el-input__inner,
     .el-input--medium .el-input__inner,
     .el-input--small .el-input__inner {
      height: 25px !important;
      line-height: 25px !important;
    } */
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
  
          .cell {
            height: 40px;
          }
        }
      }
  
      tr:nth-child(2) {
        th:nth-child(1),
        th:nth-child(2),
        th:nth-child(3),
        th:nth-child(4),
        th:nth-child(5) {
          .cell:before {
            content: "*";
            color: #f56c6c;
            margin-right: 4px;
          }
        }
  
        th:nth-child(10) {
          color: #b4202b;
        }
      }
    }
  }
  </style> -->