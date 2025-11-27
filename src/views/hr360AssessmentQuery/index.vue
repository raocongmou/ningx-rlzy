<template>
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="360°考核查询" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="年度" prop="year1">
                    <el-input
                      v-model="form.year1"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="员工姓名" prop="employeeName">
                    <el-input
                      :maxlength="20"
                      v-model="form.employeeName"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="18" style="text-align: right">
                  <el-button @click="getData" type="primary" size="small"
                    >搜索</el-button
                  >
                  <el-button @click="resetForm" type="defalut" size="small"
                    >清除</el-button
                  >
                </el-col>
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal td5"
          border
          stripe
          size="small"
          :extraParam="form"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          :actionColumns="actionColumns"
          btnGroup="refresh"
          @action="handleActions"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          :getList="fetchData"
        />
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <hr360-assessment-query-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :year1="year1"
        :employeeId="employeeId"
        :auditorTotalScore="auditorTotalScore"
        :employeeTotalScore="employeeTotalScore"
        :auditorNum="auditorNum"
        :employeeNum="employeeNum"
        :score="score"
        :viewVisible="viewVisible"
        @commitParentEvent="receiveSonProps"
        :optype="optype"
      />
    </transition>
  </div>
</template>
<script>
import Hr360AssessmentQueryInfo from "./Hr360AssessmentQueryInfo";
import XCollapseCard from "@/components/XCollapseCard";
import {
  getHr360AssessmentQueryList,
  delHr360Assessment
} from "@/api/hr/hr360AssessmentController";
import { mapGetters } from "vuex";
import { isUserMenuControl } from "@/api/hr/ccpMenuController";

export default {
  name: "Hr360AssessmentQuery",
  components: {
    Hr360AssessmentQueryInfo,
    XCollapseCard
  },
  data() {
    const h = this.$createElement;
    return {
      viewVisible: true,
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      year1: "",
      employeeId: "",
      auditorTotalScore: null,
      employeeAverageScore: 0.2,
      auditorAverageScore: 0.8,
      employeeTotalScore: null,
      auditorNum: null,
      employeeNum: null,
      score: null,
      infoPageVisible: false,
      form: {
        year1: null,
        employeeName: ""
      },
      // btnGroup: [
      //   { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
      // ],
      columns: [
        {
          prop: "year1",
          label: "年度",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "employeeName",
          label: "员工",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "auditorNames",
          label: "评分人",
          minWidth: "360",
          align: "center"
        },
        {
          prop: "createName",
          label: "创建人",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "createTime",
          label: "创建时间",
          minWidth: "120",
          align: "center"
        }
      ],
      actionColumns: [{ key: "Views", label: "查看" }],
      rowData: {},
      pageData: {
        pageSize: 10,
        pageNum: 1
      },
      viewItem: []
    };
  },
  computed: {
    ...mapGetters(["userInfo"])
  },
  created() {
    this.form.userId = this.userInfo.userId;
    this.getViewRight();
  },
  methods: {
    // 查看权限
    async getViewRight() {
      const { data: res } = await isUserMenuControl(
        "HR_360AssessmentQuery_ViewItem"
      );
      if (res !== null) {
        this.viewItem = res;
      } else {
        this.viewItem.push(res);
      }
    },
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    fetchData: getHr360AssessmentQueryList,
    getData() {
      this.$refs.tableCard.query();
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    handleActions(key, row) {
      this["handle" + key](row);
    },
    handleViews(row) {
      this.infoOid = row.oid;
      this.employeeId = row.employeeId;
      this.year1 = row.year1;
      this.auditorTotalScore = row.auditorTotalScore;
      this.employeeTotalScore = row.employeeTotalScore;
      this.auditorNum = row.auditorNum;
      this.employeeNum = row.employeeNum;
      if (row.auditorTotalScore === null) {
        row.auditorTotalScore = 0;
      }
      if (row.employeeTotalScore === null) {
        row.employeeTotalScore = 0;
      }
      if (row.auditorNum === null) {
        row.auditorNum = 0;
      }
      if (row.employeeNum === null) {
        row.employeeNum = 0;
      }
      if (row.auditorNum === 0 && row.employeeNum !== 0) {
        this.score = 0 + row.employeeTotalScore / row.employeeNum;
        this.score = this.score.toFixed(2);
      } else if (row.employeeNum === 0 && row.auditorNum !== 0) {
        this.score = row.auditorTotalScore / row.auditorNum + 0;
        this.score = this.score.toFixed(2);
      } else if (row.auditorNum === 0 && row.employeeNum === 0) {
        this.score = 0;
      } else {
        this.score =
          (row.auditorTotalScore / row.auditorNum) * this.auditorAverageScore +
          (row.employeeTotalScore / row.employeeNum) *
            this.employeeAverageScore;
        this.score = this.score.toFixed(2);
      }
      if (this.viewItem[0] === null) {
        this.viewVisible = false;
      }
      this.infoPageVisibleKey = new Date().getTime();
      this.infoPageVisible = true;
    },
    // 新增
    // showInfoPage(key) {
    //   if (key !== "Add") {
    //     if (this.rowData.oid) {
    //       this.infoOid = this.rowData.oid;
    //       this.employeeId = this.rowData.employeeId;
    //       this.year1 = this.rowData.year1;
    //       this.auditorTotalScore = this.rowData.auditorTotalScore;
    //       this.employeeTotalScore = this.rowData.employeeTotalScore;
    //       this.auditorNum = this.rowData.auditorNum;
    //       this.employeeNum = this.rowData.employeeNum;
    //       if(this.rowData.auditorTotalScore === null) {
    //         this.rowData.auditorTotalScore = 0;
    //       }
    //       if(this.rowData.employeeTotalScore === null) {
    //         this.rowData.employeeTotalScore = 0;
    //       }
    //       if(this.rowData.auditorNum === null) {
    //         this.rowData.auditorNum = 0;
    //       }
    //       if(this.rowData.employeeNum === null) {
    //         this.rowData.employeeNum = 0;
    //       }
    //       if(this.rowData.auditorNum === 0) {
    //         this.score = 0 + (this.rowData.employeeTotalScore/this.rowData.employeeNum)*this.employeeAverageScore;
    //       } else if(this.rowData.employeeNum === 0) {
    //         this.score = (this.rowData.auditorTotalScore/this.rowData.auditorNum)*this.auditorAverageScore +
    //                      0;
    //         this.score = this.score.toFixed(0);
    //       } else if(this.rowData.auditorNum === 0 && this.rowData.employeeNum === 0) {
    //         this.score = 0;
    //       } else {
    //         this.score = (this.rowData.auditorTotalScore/this.rowData.auditorNum)*this.auditorAverageScore +
    //         (this.rowData.employeeTotalScore/this.rowData.employeeNum)*this.employeeAverageScore;
    //         this.score = this.score.toFixed(0);
    //       }
    //     } else {
    //       this.$alert("请选择一条数据", "提示", {
    //         confirmButtonText: "确定",
    //         type: 'warning'
    //       })
    //       return;
    //     }
    //   } else {
    //     this.infoOid = "";
    //   }
    //   this.optype = key;
    //   this.infoPageVisibleKey = new Date().getTime();
    //   this.infoPageVisible = true;
    // },
    // 修改
    handleUpdate() {
      this.optype = "edit";
      this.infoPageVisible = true;
    },
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
    receiveSonProps(e) {
      this.infoOid = e;
    }
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated() {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.doLayout();
    }
  }
};
</script>
<style lang="scss" scoped>
::v-deep {
  .el-card.x-table-card.x-table-card--normal.td5.is-always-shadow {
    .el-card__body {
      .x-table-card__body {
        .el-table__body {
          tbody {
            tr {
              td:nth-child(4) {
                text-align: left;
              }
            }
          }
        }
      }
    }
  }
  /* .el-table.td5 {
      tbody {
        tr {
          td:nth-child(5) {
            text-align: left;
          }
        }
      }
    } */
}
.success-span {
  color: #67c23a;
}

.danger-span {
  color: #f56c6c;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0s;
}

.slide-enter,
.slide-leave-active {
  opacity: 0;
  transform: translate3d(20px, 0, 0);
}
</style>
