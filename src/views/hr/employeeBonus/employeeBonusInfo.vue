<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>职能部门绩效奖{{ infoTitle }}</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="handleExport" type="primary" size="small">导出</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="120px" size="small">
      <el-row>
        <el-col :span="8">
          <el-form-item label="年份" prop="year1">
            <el-input v-model="infoForm.year1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="月份" prop="month1">
            <el-input v-model="infoForm.month1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="公司名称" prop="companyId">
            <el-select v-model="infoForm.companyId" @change="changeCompany">
              <el-option :label="option.companyName" :value="option.companyId"
                v-for="(option, index) in this.selectData.companyList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="创建人员" prop="createName">
            <el-input v-model="infoForm.createName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建时间" prop="createTime">
            <el-input v-model="infoForm.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="修改时间" prop="updateTime">
            <el-input v-model="infoForm.updateTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="修改人员" prop="updateName">
            <el-input v-model="infoForm.updateName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="备注" prop="docTitle">
            <el-input v-model="infoForm.docTitle"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="table-box detailForm" style="margin-top: 0px">
      <div class="ex-btn-bar">
        <el-button type="primary" size="mini" @click="addDetail">新增</el-button>
        <el-button type="primary" size="mini" @click="copyDetail">复制</el-button>
        <el-button type="primary" size="mini" @click="deleteDetail">删除</el-button>
        <upload-file class="ex-up-btn" ref="uploadEnterprise" :fileList="uploadData.fileList"
          @getFileData="getFileDataEnterprise" :uploadLabel="uploadData.uploadLabel"
          :uploadAcion="uploadData.uploadAcion" :requestData="uploadData.uploadParams"
          :beforeAvatarUpload="beforeAvatarUploadEmployeeBonus" :showFileList="uploadData.showFileList"
          style="margin-left: 20px">
          <span slot="uploadbar"></span>
        </upload-file>
        <el-button type="primary" size="mini" @click="calculateDetail">重新计算</el-button>
      </div>
      <el-table
        :data="infoForm.items"
        highlight-current-row
        :show-header="true"
        ref="detailForm"
        :summary-method="getSummaries"
        show-summary
        border
        @current-change="currentChange"
      >
        <el-table-column
          v-for="col in detailData.columns"
          :prop="col.prop"
          :type="col.type"
          :label="col.label"
          :width="col.width"
          :align="col.align ? col.align : 'center'"
          :minWidth="col.minWidth || ''"
          :formatter="col.formatter"
          :key="col.prop"
          :disabled="true"
          class="required"
          />
      </el-table>
    </div>
  </div>
</template>
<script>
  import * as api from "@/api/hr/hrBonusDistributionController.js";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import UploadFile from "@/components/UploadFile/index";
  import { getDeptNameList } from "@/api/hr/hrDepartmentController";
  import { getCompanyNameList } from "@/api/hr/hrCompanyController";
  import detailData from "./employeeBonusDetailData.js";
  import { mapGetters } from "vuex";
  import { dateFormat, moneyFormat } from "@/utils";

  const noEmpty = { required: true, message: "此项不能为空", trigger: "blur" };
  export default {
    name: "employeeBonusInfo",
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
        default: "add",
      },
    },
    data() {
      return {
        noEmpty,
        dialogMannagerVisible: false,
        detailData: detailData(this),
        uploadData: {
          // 上传文件参数配置
          fileList: [], // 上传的excel文件
          uploadLabel: "导入绩效奖金",
          uploadAcion: "/api/ccp-system/upload/filePub/excel", // 智能导入的url路径
          showFileList: false, // 是否显示上传文件,
          uploadParams: {
            type: 2, // 1 船期价格导入  2 往来企业客户导入 3.。。。
          },
        },
        infoForm: {
          docEntry: "", //单据号
          docNo: "", //单据号
          docTitle: "", //备注
          month1: null, //月度
          year1: null, //年度
          companyId: "",
          companyName: "",
          createBy: "", //创建人
          createName: "", //创建人
          createTime: "", //创建时间
          updateName: "", //更新人名称
          updateBy: "", //更新人
          updateTime: "", //更新时间
          fromDate: "",
          toDate: "",
          oid: "",
          userId: "",
          items: [],
        },
        deptByNames: [],
        deptNameByNameLoading: false,
        ownerByNames: [],
        ownerByNames: false,
        infoType: this.optype,
        reviewrStatusList: [],
        personArr: [],
        reviewrTypeList: [],
        rules: {
          // userName: [{ required: true, message: '用户名称不能为空', trigger: 'change' }],
          // ownerName: [{ required: true, message: '所有者名称不能为空', trigger: 'change' }],
          // docType: [{ required: true, message: '单据类型不能为空', trigger: 'change' }]
        },
        // userTypeList: [
        //   { codeId: 'user', codeValue: '用户' },
        //   { codeId: 'role', codeValue: '角色' }
        // ],
        // ownerTypeList: [
        //   { codeId: 'employee', codeValue: '员工' },
        //   { codeId: 'department', codeValue: '部门' },
        //   { codeId: 'company', codeValue: '分公司' },
        // ],
        selectData: {
          type: Object,
          defalut: () => ({
            companyList: { type: Array, default: () => [] }, //分公司代码
          }),
        },
        baseDetail: {
          id: null,
          docEntry: null,
          serialNo: null,
          employeeId: "",
          employeeCode: "",
          employeeName: "",
          post: "",
          deptId: "",
          deptName: "",
          companyId: "",
          companyName: "",
          baseBonus: null,
          baseScale: null,
          bonusAssigned: null,
          thisBonus: null,
          bonusAdvance: null,
          realBonus: null,
          score: null,
          scalePercent: null,
          bonus: null,
          adjustTax: null,
          remark: "",
        },
      };
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
    },
    created() {
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.updateTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");

      this.getSelectData();
    },
    methods: {
      //小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `小计`;
            return;
          }
          // const values = data.filter(
          //   (item) => item.itemType === "KPI"
          // );
          const values_values = data.map(item =>
            Number(item[columns.property])
          );
          if (!values_values.every((value) => isNaN(value))) {
            if (columns.property === "baseBonus" || columns.property === "baseScale" || columns.property === "bonus" || columns.property === "thisBonus") {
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
            } else {
              sums[index] = null;
            }
          }
        });
        return sums;
      },
      handleExport() {
        api.exportToExcel({docEntry: this.infoForm.docEntry})
      },
      // 修改、查阅获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          api
            .getAssessmentDistributionInfo({ docEntry: this.oid })
            .then((res) => {
              if (res.data) {
                for (let key in this.infoForm) {
                  this.infoForm[key] = res.data[key];
                }
              }
            });
        }
      },
      // 表头保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === "Add") {
                  // 新增保存
                  this.infoForm.createTime = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  api.addAssessmentDistribution(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "edit";
                      this.oid = res.data.oid;
                    }
                  });
                } else if (this.infoType === "Update") {
                  // 修改表头保存
                  this.infoForm.updateTime = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;

                  api.updateAssessmentDistribution(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "修改成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                    }
                  });
                }
              }
            })
          })
      },
      async findDeptByName(deptName) {
        if (!deptName) {
          this.deptByNames = [];
          return;
        }
        this.deptByNameLoading = true;
        const res = await getDeptNameList({});
        if (res.data && res.data.length) this.deptByNames = res.data;
        this.deptByNameLoading = false;
      },
      changeDept(val) {
        const item = this.deptByNames.find((item) => item.deptName === val);
        // this.infoForm.deptName = item.deptName
      },

      async findOwnerByName(ownerName) {
        if (!ownerName) {
          this.ownerByNames = [];
          return;
        }
        this.ownerByNameLoading = true;
        const res = await api.getOwnerListByName({
          ownerName: ownerName,
          ownerType: this.infoForm.ownerType,
        });
        if (res.data && res.data.length) this.ownerByNames = res.data;
        this.ownerByNameLoading = false;
      },
      // changeOwner(val) {
      //   const item = this.ownerByNames.find(item => item.groupName === val)
      //   this.infoForm.ownerId = item.groupId
      // },
      // changeOwnerType(val) {
      //   this.ownerByNames = []
      //   this.infoForm.ownerId = ''
      //   this.infoForm.ownerName = ''
      // },
      changeCompany(val) {
        const item = this.selectData.companyList.find(
          (item) => item.companyId === val
        );
        this.infoForm.companyName = item.companyName;
        this.infoForm.docTitle = item.companyName + '绩效奖金'
      },
      async getSelectData() {
        const results = await Promise.all([getCompanyNameList()]);
        this.selectData = {
          companyList: results[0].data,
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
      calculateDetail() {
        // 重新计算
        api.calculateAssessmentDistribution(this.infoForm).then((res) => {
          if (res.data) {
            this.infoForm.items = res.data.items;
          }
          this.$message.info("重新计算完成");
        });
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
      beforeAvatarUploadEmployeeBonus(file) {
        this.showErrorEnterprise = false;
        this.errorMsg = "";
        let result = this.$refs.uploadEnterprise.defaultBeforeAvatarUpload(file);
        return result;
      },
      getFileDataEnterprise(data) {
        // 成功上传往来企业后处理,调用excel处理接口
        this.filePathEnterprise = data.fileUrl || "";
        this.$message.info("正在处理数据，请稍候");
        let paramsData = {};
        paramsData.filePath = this.filePathEnterprise;
        api.importAssessmentDistribution(paramsData).then((res) => {
          this.errorMsg = res.message;
          this.showErrorEnterprise = true;
          if (res.code === 1) {
            // this.searchEvent()
            this.infoForm.items = [];

            for (let item of res.data) {
              let newDetail = Object.assign({}, this.baseDetail);
              newDetail.employeeCode = item.employeeCode;
              newDetail.employeeName = item.employeeName;
              newDetail.baseBonus = item.baseBonus;
              newDetail.baseScale = item.baseScale;
              newDetail.employeeId = item.employeeId;
              newDetail.deptId = item.deptId;
              newDetail.deptName = item.deptName;
              newDetail.companyId = item.companyId;
              this.infoForm.items.push(newDetail);
            }
          }
        });
      },
      searchEvent(data) {
        if (data) {
          this.$refs.tableCard.form = data || {};
        }
        this.$refs.tableCard.fetchData(data || {});
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow;
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      },
    },
    mounted() {
      // let p1 = getDictionary('REVIEW_SETTING_STATUS')
      // let p2 = getSelectReviewrTypeList()
      // Promise.all([p1, p2]).then(res => {
      //  this.reviewrStatusList = res[0].data['REVIEW_SETTING_STATUS']
      //  this.reviewrTypeList = res[1].data
      //  this.$nextTick(function () {
      this.getData();
      //  })
      // })
      // if (this.personArr.length === 0) {
      //  getPushDownReviewr().then(res => {
      //    this.personArr = res.data
      //  })
      // }
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
    .el-table {

      tbody.has-gutter {
        tr {
          td:nth-child(3),
          td:nth-child(4),
          td:nth-child(8),
          td:nth-child(6),
          td:nth-child(7) {

            .cell {
              text-align: right !important;
              margin: 0 15px !important;
              font-weight: 600;
            }
          }

          td:nth-child(1),
          td:nth-child(5),
          td:nth-child(2) {

            .cell {
              text-align: center !important;
              font-weight: 600;
            }
          }
        }
      }
      tbody {
        /* 调节列表行高 */
        .el-table__row {
          td {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  height: 30px !important;
                  line-height: 30px !important;
                }
              }
            }
          }
        }
        tr {

          td:nth-child(3),
          td:nth-child(4),
          td:nth-child(7),
          td:nth-child(8) {

            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: right !important;
                }
              }
            }
          }
          td:nth-child(1),
          td:nth-child(2),
          td:nth-child(5),
          td:nth-child(6) {

            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: center !important;
                }
              }
            }
          }
        }
        /* tr:nth-last-child(1) {
          td {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  font-weight:900;
                }
              }
            }
          }
        } */
      }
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
          .cell {}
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
</style>
