<template>
  <the-page>
    <x-collapse-card title="查询条件" :default-visible="false">
      <x-dynamic-form
        ref="vcDynamicForm"
        size="mini"
        :colSpan="8"
        :fields="oriData.form"
      >
        <div class="clearfix" style="width: 100%; margin-top: 10px">
          <div class="float-right">
            <el-button
              @click="handleQuery(false)"
              type="primary"
              size="mini"
              icon="el-icon-search"
              >搜索</el-button
            >
            <el-button @click="handleResetFiled" size="mini">清除</el-button>
          </div>
        </div>
      </x-dynamic-form>
    </x-collapse-card>
    <el-tabs v-model="currentTab" type="border-card">
      <el-tab-pane name="List" label="未完成入库货物">
        <table-card
          ref="vcTableCardList"
          class="x-table-card--normal"
          border
          stripe
          no-auto-load
          size="mini"
          height="436px"
          labelWidth="80px"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="280"
          :extraBtns="btnGroup"
          :extraParam="queryParam"
          :columns="ieFlag === 'I' ? oriData.columns : oriData.columnsExport"
          :getList="fetchData"
          @extraBtnAction="handleActions"
        >
        </table-card>
      </el-tab-pane>
      <el-tab-pane name="DoneList" label="已完成入库货物">
        <table-card
          ref="vcTableCardDoneList"
          class="x-table-card--normal"
          border
          stripe
          no-auto-load
          size="mini"
          height="436px"
          labelWidth="80px"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="280"
          :extraBtns="btnGroup"
          :extraParam="queryParam"
          :columns="ieFlag === 'I' ? oriData.columns : oriData.columnsExport"
          :getList="fetchData2"
          @extraBtnAction="handleActions"
        >
        </table-card>
      </el-tab-pane>
    </el-tabs>
  </the-page>
</template>
<script>
import oriData from "./data.js";
import XCollapseCard from "@/components/XCollapseCard";
import api, { selectSasFreightTrackListIsFour } from "@/api/sas/freightTrack";
import TableCard from "@/components/TableCard";

export default {
  name: "FreightTrackList",
  components: {
    TableCard,
    XCollapseCard,
  },
  props: {
    ieFlag: {
      type: String,
      default: "I",
    },
  },
  data() {
    return {
      loadingExport: false,
      dialogEdit: false,
      oriData: oriData(this),
      formD: {},
      formBrand: {},
      currentTab: "List",
      btnGroup: [
        {
          key: "View",
          label: "查阅",
          type: "primary",
          icon: "el-icon-view",
          disabled({ currentRow }) {
            return !(currentRow || {}).oid;
          },
        },
        {
          key: "Edit",
          label: "修改",
          type: "primary",
          icon: "el-icon-edit",
          disabled({ currentRow }) {
            return !(currentRow || {}).oid;
          },
        },
        {
          key: "Export",
          label: "导出Excel",
          type: "primary",
          icon: "el-icon-download",
          loading: () => {
            return this.loadingExport;
          },
        },
      ],
      rowKey: "oid",
    };
  },
  watch: {
    $route() {
      this.getData();
    },
    currentTab(newVal) {
      this.$refs["vcTableCard" + newVal].doLayout();
    },
  },
  computed: {
    queryParam() {
      return {
        ...this.formD,
        iEFlag: this.ieFlag,
      };
    },
  },
  methods: {
    fetchData: api.query,
    fetchData2: selectSasFreightTrackListIsFour,
    handleQuery(isRefresh = true) {
      this.$refs.vcDynamicForm.submit().then((params) => {
        this.formD = params;
        this.$refs.vcTableCardList.query(this.formD, isRefresh);
        this.$refs.vcTableCardDoneList.query(this.formD, isRefresh);
      });
    },
    handleResetFiled() {
      this.$refs.vcDynamicForm.resetForm();
    },
    handleActions(key, btn, { currentRow }) {
      this[`handle${key}`](currentRow);
    },
    handleExport() {
      this.loadingExport = true;
      const param = {
        ...this.queryParam,
        logType: this.currentTab === "DoneList" ? 4 : this.queryParam.logType,
      };
      api.export(param).finally(() => {
        this.loadingExport = false;
      });
    },
    handleView(row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: "View",
          id: row.oid,
          action: "view",
        },
      });
    },
    handleEdit(row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: "Detail",
          id: row.oid,
          ieFlag: row.ieflag,
          action: "edit",
        },
      });
    },
    afterFetchData(allRowsList) {
      // 查阅、修改页面，点击返回按钮，跳转到本页时带oid参数
      let routeOid = this.$route.query.oid;
      // 实现查阅、修改页面在点击返回跳转到本页面时，table刷新后自动选中曾经的row，而不是默认选中第一条row
      const targetRow = allRowsList.find((el) => el[this.rowKey] === routeOid);
      this.$refs.vcTableCard.setCurrentRow(targetRow || allRowsList[0]);
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.handleQuery();
    });
  },
  activated() {
    if (this.$route.meta.isUseCache) {
      this.handleQuery();
      this.$route.meta.isUseCache = false;
    }
  },
};
</script>
