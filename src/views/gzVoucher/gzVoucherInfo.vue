<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>工资单数据{{ infoTitle }}</span>
        <div>
          <el-button @click="handleFileAudit" type="primary" size="small">确认</el-button>
          <el-button @click="handleFileAuditFail" type="primary" size="small">驳回</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="companyName" label="分公司名称">
              <el-input v-model="infoForm.companyName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="ztMc" label="账套名称">
              <el-input v-model="infoForm.ztMc"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="acctMom" label="年月">
              <el-input v-model="infoForm.acctMon"></el-input>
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
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" :summary-method="getSummaries"
        show-summary ref="detailForm" border >
        <el-table-column
          v-for="col in this.columns"
          :prop="col.prop"
          :fixed="col.fixed"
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
  import * as api from "@/api/hr/gzVoucher.js";
  import { getCompanyNameList } from "@/api/hr/hrCompanyController.js";
  import { getGzVoucherTaskInfo } from "@/api/hr/hrFileProcessController";
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { mapGetters } from "vuex";
  import { dateFormat, moneyFormat } from "@/utils";

  export default {
    name: "gzVoucherInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "",
      },
      acctBook: {
        type: Number,
        default: null,
      }
    },
    data() {
      return {
        // 岗位名称
        filters: [],
        textPost: [],
        postId: [],
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            companyList: { type: Array, default: () => [] }, // 公司列表
            auditStatusList: { type: Array, default: () => [] }, //审批状态列表
          }),
        },
        infoForm: {
          djh: '',
          companyId: '',
          ztId: '',
          acctMon: '',
          auditName: '',
          auditBy: '',
          auditDate: null,
          auditStatus: '',
          createBy: '',
          createName: '',
          createTime: null,
          companyName: '',
          ztMc: '',
          oid: '',
          items: [],
          dyItems: [],
        },
        columns: [
          //  {
          //    prop: "deptName",
          //    label: "部门",
          //    align: "center",
          //    minWidth: "120px;",
          //  },
          //  {
          //    prop: "xm",
          //    label: "名称",
          //    align: "center",
          //    minWidth: "100px;",
          //  },
        ],
        baseColumn: {
          prop: "",
          label: "",
          align: "center",
          minWidth: "100px;",
        },
        formatColumn: {
          prop: "",
          label: "",
          formatter: (row, column, cellVaule, index) => {
            return moneyFormat(cellVaule)
          },
          align: "center",
          minWidth: "100px;",
        },
        infoType: this.optype,
      };
    },
    created() {
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.updateTime = this.infoForm.createTime;
      this.getDy();
      this.getSelectData();
      this.getData();
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "审核" }[this.infoType] || "";
      },
    },
    mounted() {
      // this.getData();
      // this.getSelectData();
      // this.getPostList();
    },
    methods: {
      // 获取postName请求函数
      // async getPostList() {
      // const {data:res} = await getPostList();

      // },
      // 修改、查阅时获取数据
      getDy() {
        api.getGzDy({ acctBook: this.acctBook }).then((res) => {
          console.log('getDyRes', res);
          if (res.data) {
            // 部门
            let deptColumn = Object.assign({}, this.baseColumn)
            deptColumn.prop = 'deptName'
            deptColumn.label = '部门'
            deptColumn.minWidth = '120px'
            deptColumn.fixed = 'left'
            this.columns.push(deptColumn)
            // 姓名
            let xmColumn = Object.assign({}, this.baseColumn)
            xmColumn.prop = 'xm'
            xmColumn.label = '姓名'
            xmColumn.fixed = 'left'
            this.columns.push(xmColumn)
            // 按工资账套的定义
            for (let i = 0; i < res.data.length; i++) {
              let lx = res.data[i].lx
              if (lx === 'D') {
                let formatColumn = Object.assign({}, this.formatColumn)
                formatColumn.prop = res.data[i].lm
                formatColumn.label = res.data[i].mc
                this.columns.push(formatColumn)
              } else {
                let newColumn = Object.assign({}, this.baseColumn)
                newColumn.prop = res.data[i].lm
                newColumn.label = res.data[i].mc
                // newColumn.fixed = res.data[i].lm
                this.columns.push(newColumn)
              }
            }
          }
        })
      },
      getData() {
        if (this.oid) {
          api.getGzVoucherInfo({ djh: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key]
              }
              // 按工资账套的定义
              // for (let i = 0; i < res.data.dyItems.length; i++) {
              //   let lx =  res.data.dyItems[i].lx
              //   if (lx === 'D') {
              //     let formatColumn = Object.assign({}, this.formatColumn)
              //     formatColumn.prop = res.data.dyItems[i].lm
              //     formatColumn.label = res.data.dyItems[i].mc
              //     this.columns.push(formatColumn)
              //   } else {
              //     let newColumn = Object.assign({}, this.baseColumn)
              //     newColumn.prop = res.data.dyItems[i].lm
              //     newColumn.label = res.data.dyItems[i].mc
              //     this.columns.push(newColumn)
              //   }
              // }
            }
          })
        }
      },
      //小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `合计`;
            return;
          }
          const values = data.map((item) =>
            Number(item[columns.property])
          );
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            sums[index] = parseFloat(sums[index]).toFixed(2);
            sums[index] = moneyFormat(sums[index]);
          } else {
            sums[index] = null;
          }
        });
        return sums;
      },
      // 审批同意
      handleFileAudit() {
        this.$confirm('是否确认' + this.infoForm.companyName + this.infoForm.acctMon + this.infoForm.ztMc + '？', '确认', { type: 'warning' }).then(() => {
          this.doFileAudit();
        }).catch(() => { })
      },
      async doFileAudit() {
        const res = await getGzVoucherTaskInfo({
          docEntry: this.infoForm.djh,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          let id = res.data[0].id
          this.fileAudit(id)
        } else {
          this.$message.info("该任务已完成,不能再确认");
        }
      },
      async fileAudit(id) {
        const res = await api.fileAudit({ id: id });
        if (res.data) {
          this.$message.info("确认完成");
          this.getData();
        }
      },
      // 审批不同意
      handleFileAuditFail() {
        this.$confirm('是否驳回' + this.infoForm.companyName + this.infoForm.acctMon + this.infoForm.ztMc + '？', '驳回', { type: 'warning' }).then(() => {
          this.doFileAuditFail();
        }).catch(() => { })
      },
      async doFileAuditFail() {
        const res = await getGzVoucherTaskInfo({
          docEntry: this.infoForm.djh,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          let id = res.data[0].id
          this.fileAuditFail(id)
        } else {
          this.$message.info("该任务已完成,不能再驳回");
        }
      },
      async fileAuditFail(id) {
        const res = await api.fileAuditFail({ id: id });
        if (res.data) {
          this.$message.info("驳回完成");
          this.getData();
        }
      },

      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getCompanyNameList(),
          selectApi.getStandardCode({ codeName: "auditStatus" }),
        ]);
        // console.log(results[4].data);
        // this.textPost = results[4].data
        this.selectData = {
          companyList: results[0].data,
          auditStatusList: results[1].data,
        };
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

    .el-table {
      thead {
        tr {
          /* th:nth-child(1) {
            border-left: 1px solid #000 !important;
            z-index: 100;
          } */
          th:nth-child(1).is-leaf {
            /* border-bottom: none !important; */
            height: 43px !important;
          }
        }
      }
      tbody {
        tr {
          td {
            .cell {
              line-height: 30px;
            }
          }

          td:nth-child(n+2) {

            .cell {
              text-align: right !important;
              margin: 0 15px !important;
            }
          }
          /* 备注字段文字居左 */
          td:nth-child(26) {

            .cell {
              text-align: left !important;
            }
          }
          td:nth-child(1),
          td:nth-child(2) {

            .cell {
              text-align: center !important;
            }
          }
        }
      }
    }
  }
</style>
