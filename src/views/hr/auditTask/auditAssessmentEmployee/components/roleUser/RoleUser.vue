<template>
  <div class="table-box detailForm" style="padding: 20px; background: #fff">
    <div class="formBox topForm infoPage">
      <el-form style="padding-bottom: 0" label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="18">
            <el-select v-model="auditorName" @change="auditorNameChange">
              <el-option :label="option.auditorName" :value="option.auditBy"
                v-for="(option, index) in selectData.auditorNameList" :key="index">
              </el-option>
            </el-select>
          </el-col>
          <el-col :span="6">
            <el-button @click="handleAdd" class="inner-employee" size="mini" type="primary">添加内部客户</el-button>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table :data="this.items" highlight-current-row :show-header="true" ref="detailForm" border size="mini"
        style="width: 100%;">
        <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
          :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
          :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
        <el-table-column fixed="right" label="操作" width="80" align="center">
          <template slot-scope="scope">
            <el-button @click.native.prevent="updateEmployeeList(scope.$index, scope.row)" type="text" size="small">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
  // import TableCard from '@/components/FormTempalte/table'
  import {
    getAuditorList,
    deleteAssessmentEmployeeItem,
    getHr360AssessmentEmployeeInfo2,
    addAssessmentEmployeeItem
  } from "@/api/hr/hr360AssessmentEmployeeController";
  import detailData from "./data.js";
  import * as api from "@/api/systemControl";

  export default {
    name: "RoleUser",
    components: {
      //  TableCard,
    },
    props: {
      parentEmployeeId: {
        type: String,
        default: ""
      },
      parentForm: {
        type: Object,
        default() {
          return {}
        }
      },
      infoData: {
        type: Object,
        default: () => ({
          orgCode: "",
        }),
      },
      // selectData: {
      //   type: Object,
      //   default: () => ({
      //     areaList: { type: Array, default: () => [] }, // 区域列表
      //   }),
      // },
      closeDialog: {
        type: Function,
        default: () => ({}),
      },
    },
    watch: {
      // parentEmployeeId(val) {
      //   // 根据区域查询账号
      //   this.searchEvent();
      //   this.getNoRoleUserList();
      // },
    },
    computed: {
      // queryForm () {
      //  this.oriData.queryForm.map((item, index) => {
      //    if (item.name === 'area') {
      //      item.valueList = this.selectData.areaList
      //    }
      //  })
      //  return this.oriData.queryForm
      // },
      orgSelect() {
        return this.infoData.orgCode && this.infoData.orgCode !== "";
      },
    },
    data() {
      return {
        selectData: {
          type: Object,
          defalut: () => ({
            auditorNameList: { type: Array, default: () => [] }, //审批状态
          }),
        },
        params: {},
        form: {
          // employeeId: "",
          docEntry: "",
          // id: ""
        },
        items: [],
        detailData: detailData(this),
        saveLoading: false,
        userListSelect: [],
        userListByName: [],
        userListByNameLoading: false,
        userId: "",
        auditorName: ""

      };
    },
    methods: {
      updateEmployeeList(index, row) {
        // 删除用户
        this.$confirm("确实移除用户【" + row.auditorName + "】吗?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }).then(() => {
          deleteAssessmentEmployeeItem(row.id).then((res) => {
            if (res.code === 1) {
              this.$message.success("删除成功!");
              this.getAuditorLists();
            }
          });
        });
      },
      auditorNameChange(val) {
        const item = this.selectData.auditorNameList.find(
          (item) => item.auditBy === val
        );
        if (item !== null) {
          this.params = {
            auditBy: item.auditBy,
            auditorCode: item.auditorCode,
            auditorName: item.auditorName,
            deptId: item.deptId,
            deptName: item.deptName,
            docEntry: this.parentForm.docEntry,
            id: item.id,
            serialNo: item.serialNo,
          };
        }
      },
      handleAdd() {
        addAssessmentEmployeeItem(this.params).then(res => {
          if (res.code === 1) {
            this.$message.success("添加成功!");
            this.getAuditorLists();
          }
        });
      },
      async getSelectData() {
        const results = await Promise.all([
          getAuditorList({
            employeeId: this.parentEmployeeId,
            docEntry: this.parentForm.docEntry
          })
        ]);
        this.selectData = {
          auditorNameList: results[0].data
        };
      },
      getAuditorLists() {
        getHr360AssessmentEmployeeInfo2({ docEntry: this.parentForm.docEntry }).then(res => {
          this.items = res.data.items;
        });
      },
      handleActions(key, row) {
        this["handle" + key](row);
      },
    },
    created() {
      this.form.docEntry = this.parentForm.docEntry
      this.getSelectData();
      this.getAuditorLists();
    }
  };
</script>

<style lang="scss" scoped>
  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  ::v-deep {
    .el-button.el-button--primary.el-button--mini.inner-employee {
      padding: 10px 12px !important;
    }

    .el-input__inner[placeholder="请选择"] {
      border: 1px solid #8080804d !important;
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
          th:nth-child(4).is-leaf {
            border-bottom: none !important;
          }
        }
      }
      tbody {
        tr:nth-child(1) {
          td:nth-child(4) {
            border-top: 1px solid #8080804d  !important;
          }
        }
        tr {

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
    left: 8px;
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