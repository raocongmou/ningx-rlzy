<template>
  <the-page>
    <x-collapse-card title="查询条件" :default-visible="true">
      <x-dynamic-form
        v-model="formData"
        ref="dynamicForm"
        class="x-query-form float-right"
        :fields="oriData.form"
      >
        <div>
          <el-button type="primary" @click="handleSearch" size="mini"
            >查询</el-button
          >
          <el-button @click="handleReset" size="mini">清除</el-button>
        </div>
      </x-dynamic-form>
    </x-collapse-card>
    <el-tabs v-model="currentTab" type="border-card">
      <el-tab-pane name="list" label="要素历史">
        <table-card
          ref="tableCard"
          class="x-table-card--inside"
          border
          stripe
          size="small"
          labelWidth="80px"
          height="360"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :extraBtns="btnGroup"
          :columns="oriData.columns"
          :getList="fetchData"
          :extraParam="formData"
          @row-dblclick="handleRowClick"
          @extraBtnAction="handleToolBtnClick"
        ></table-card>
      </el-tab-pane>
      <el-tab-pane name="detail" label="要素历史明细">
        <table-detail-list
          ref="tableCardDetail"
          :query-form="formData"
        ></table-detail-list>
      </el-tab-pane>
    </el-tabs>
    <dialog-notice-set
      ref="dialogNoticeSet"
      :query-form="formData"
    ></dialog-notice-set>
    <dialog-exception-list
      ref="dialogExceptionList"
      :query-form="formData"
    ></dialog-exception-list>
  </the-page>
</template>
<script>
import { objectFill } from "@/utils/commonFn";
import XCollapseCard from "@/components/XCollapseCard";
import api, { selectErpDeclareDetail } from "@/api/erp/erpDeclareElements";
import DialogNoticeSet from "./DialogNoticeSet";
import DialogExceptionList from "./DialogExceptionList";
import TableDetailList from "./TableDetailList";
import oriData from "./data.js";

export default {
  name: "erpDeclareElements",
  components: {
    XCollapseCard,
    DialogNoticeSet,
    DialogExceptionList,
    TableDetailList,
  },
  data() {
    return {
      oriData: oriData.call(this),
      currentTab: "list",
      tableQuery: {
        entCurrCode: "",
        currCode: "",
      },
      formData: {
        gdsMtno: "",
        gdecd: "",
        gdsNm: "",
        brandName: "",
        gdsSpcfModelDesc: "",
        isUsefule: "",
        dictDateStart: "",
        dictDateEnd: "",
      },
      btnGroup: [
        {
          key: "Set",
          label: "通知设置",
          type: "primary",
          icon: "el-icon-setting",
        },
        {
          key: "View",
          label: "查看异常要素",
          type: "primary",
          icon: "el-icon-view",
        },
      ],
    };
  },
  watch: {
    $route() {
      this.getData();
    },
    currentTab(newVal) {
      if (newVal === "list") {
        this.$refs.tableCard.doLayout();
      }
    },
  },
  computed: {
    titleText: function () {
      return "企业币制转换";
    },
  },
  methods: {
    fetchData: api.query,
    fetchDataDetail: selectErpDeclareDetail,
    getData() {
      this.$refs.tableCard && this.$refs.tableCard.query();
      this.$refs.tableCardDetail && this.$refs.tableCardDetail.query();

      console.log("handleSearch", this.formData);
    },
    handleToolBtnClick(key) {
      if (this["handle" + key]) {
        this["handle" + key]();
      }
    },
    handleSet() {
      this.handleSearch().then(() => {
        this.$refs.dialogNoticeSet.open();
      });
    },
    handleView() {
      this.handleSearch().then(() => {
        this.$refs.dialogExceptionList.open();
      });
    },
    handleRowClick(row) {
      this.currentTab = "detail";
      this.$nextTick(() => {
        this.$refs.tableCardDetail.queryByObj(row);
      });
    },
    handleSearch() {
      return this.$refs.dynamicForm
        .submit()
        .then((data) => {
          const dictDate =
            data.dictDate && data.dictDate[0] ? data.dictDate : ["", ""];
          this.formData = objectFill({ ...this.formData }, data, {
            dictDateStart: dictDate[0],
            dictDateEnd: dictDate[1],
          });
          this.$nextTick(() => {
            this.getData();
          });
        })
        .catch(() => "");
    },
    handleReset() {
      this.$refs.dynamicForm.resetForm();
    },
  },
  created() {},
};
</script>
<style lang="scss" scoped>
.form-box {
  background-color: #fff;
  padding: 20px;
  border: 1px solid #ddd;
}

.info-box {
  background-color: #fff;
  padding: 15px;
  border: 1px solid #ddd;
}
</style>
