<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <div class="formBox-title"><span>单证复核流程设定</span></div>
          <el-form ref="form" :model="form" label-width="80px" size="small">
            <el-row>
              <el-col :span="8">
                <el-form-item label="流程名称" prop="reviewrName">
                  <el-input
                    :maxlength="20"
                    v-model="form.reviewrName"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="状态" prop="status">
                  <x-filter-select
                    v-model="form.status"
                    :list="reviewrStatusList"
                  ></x-filter-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="创建人员" prop="createName">
                  <el-input
                    :maxlength="64"
                    v-model.trim="form.createName"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="text-align: right">
              <el-button @click="getData" type="primary" size="small"
                >搜索</el-button
              >
              <el-button @click="resetForm" type="defalut" size="small"
                >清除</el-button
              >
            </el-row>
          </el-form>
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="form"
          :extraBtns="btnGroup"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :columns="columns"
          height="360"
          :deleteList="deleteData"
          :getList="fetchData"
        >
          <div slot="actionColumns" slot-scope="scope">
            <el-button
              size="mini"
              plain
              :type="scope.row.status === 'A' ? 'warning' : 'success'"
              @click="handleAction(scope.row)"
              >{{ scope.row.status === "A" ? "停用" : "启用" }}</el-button
            >
          </div>
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <review-flow-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      ></review-flow-info>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/sas/reviewFlowSetting";
// import { selectReviewrTypeIsExis } from '@/api/sas/reviewFlow'
import ReviewFlowInfo from "./ReviewFlowInfo";
import { getDictionary } from "@/api/redis";
export default {
  name: "reviewSetting",
  components: {
    ReviewFlowInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        reviewrType: "",
        status: "",
        createName: "",
      },
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      infoPageVisible: false,
      reviewrStatusList: [],
      reviewrTypeList: [],
      btnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        { key: "Update", label: "修改", type: "primary", icon: "el-icon-edit" },
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus" },
      ],
      columns: [
        { prop: "reviewrName", label: "复核流程名称" },
        {
          prop: "reviewrTypeNm",
          label: "复核类型",
          align: "center",
          width: "120px;",
        },
        {
          prop: "statusNm",
          label: "状态",
          align: "center",
          width: "80px;",
          formatter: (row, column, cellValue, index) => {
            return h(
              "span",
              { class: row.status === "A" ? "success-span" : "danger-span" },
              cellValue
            );
          },
        },
        {
          prop: "createName",
          label: "创建人员",
          align: "center",
          width: "120px;",
        },
        {
          prop: "createTime",
          label: "创建时间",
          align: "center",
          width: "160px;",
        },
        {
          prop: "updateName",
          label: "修改人员",
          align: "center",
          width: "120px;",
        },
        {
          prop: "updateTime",
          label: "修改时间",
          align: "center",
          width: "160px;",
        },
      ],
      rowData: {},
    };
  },
  methods: {
    fetchData: api.getReviewFlowList,
    deleteData: api.deleteReviewFlow,
    getData() {
      this.$refs.tableCard.query();
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if (this.rowData.oid) {
          this.infoOid = this.rowData.oid;
        } else {
          this.$message({
            type: "warning",
            message: "请选择一条数据",
          });
          return;
        }
      } else {
        this.infoOid = "";
      }
      this.optype = key;
      this.infoPageVisibleKey = new Date().getTime();
      this.infoPageVisible = true;
    },
    // 修改
    handleUpdate() {
      this.optype = "edit";
      this.infoPageVisible = true;
    },
    // 启用 停用操作
    handleAction(row) {
      if (row.oid) {
        const data = {
          oid: row.oid,
          reviewrType: row.reviewrType,
          status: row.status === "A" ? "D" : "A",
        };
        api.updateReviewFlow(data).then((res) => {
          if (res.code === 1) {
            this.$message({
              type: "success",
              message: row.status === "A" ? "停用成功" : "启用成功",
            });
            this.getData();
          }
        });
      }
    },
    handleToolBtnClick(key) {
      // if (key === 'Update') {
      //   selectReviewrTypeIsExis(this.rowData.oid).then(res => {
      //     if (res.data) {
      //       this.$message({
      //         type: 'warning',
      //         message: '该流程存在正在使用的单据，不能修改'
      //       })
      //     } else {
      //       this.showInfoPage(key)
      //     }
      //   })
      // } else {
      this.showInfoPage(key);
      // }
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
  },
  mounted() {
    getDictionary("REVIEW_SETTING_TYPE,REVIEW_SETTING_STATUS").then((res) => {
      if (res.data) {
        this.reviewrStatusList = res.data["REVIEW_SETTING_STATUS"];
        this.reviewrTypeList = res.data["REVIEW_SETTING_TYPE"];
      }
    });
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated() {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.doLayout();
    }
  },
};
</script>
<style lang="scss" scoped>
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
