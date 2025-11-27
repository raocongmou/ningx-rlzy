<template>
  <the-page>
    <x-collapse-card
      title="查询条件"
      :default-visible="true"
      @collapse="(_) => $refs.tableCard.doLayout()"
    >
      <x-dynamic-form
        ref="searchForm"
        class="x-query-form"
        size="mini"
        label-width="140px"
        :fields="tableOption.form"
        :colSpan="12"
      >
        <div>
          <el-button type="primary" size="mini" @click="handleSearch"
            >查询</el-button
          >
          <el-button
            type="default"
            size="mini"
            @click="$refs.searchForm.resetForm()"
            >清除</el-button
          >
        </div>
      </x-dynamic-form>
    </x-collapse-card>

    <el-card style="margin-top: 20px">
      <view-form ref="detailForm" :entProperty="entProperty" :value="infoD" />

      <detail-form
        ref="detailForm"
        style="margin: -2px 0 20px"
        :readonly="currentFormAction === 'view'"
        :action="currentFormAction"
        :params="detailFormParams"
      />

      <table-card
        ref="tableCard"
        border
        stripe
        tight
        no-auto-load
        size="small"
        labelWidth="96px"
        :btnGroup="isDeclare ? 'refresh,search' : ''"
        :columns="tableOption.columns"
        :extraBtns="
          currentFormAction === 'view'
            ? tableOption.btnGroup
            : tableOption.btnGroupEdit
        "
        :getList="getList"
        :form="tableOption.searchForm"
        :extraParam="searchFormD"
        @extraBtnAction="handleToolBtnClick"
        @currentChangeBefore="handleCurrentChangeBefore"
        @currentChange="handleCurrentChange"
      >
      </table-card>
    </el-card>

    <dialog-import-by-entry
      v-if="isDeclare"
      ref="dialogImportByEntry"
      :visible.sync="visibleDialogImportByEntry"
      :entProperty="entProperty"
      :params="searchFormD"
      @success="query()"
    />
  </the-page>
</template>

<script>
import {
  selectEntryHeadCheckCusList,
  deleteEntryHeadCheckCusByList,
  exportEntryHeadCheckCusList,
  selectEntryNumsInfo,
} from "@/api/erp/entryHeadCheckCus";
import { objectFill } from "@/utils/commonFn";
import XCollapseCard from "@/components/XCollapseCard";
import ViewForm from "./components/ViewForm";
import DetailForm from "./components/DetailForm";
import DialogImportByEntry from "./components/DialogImportList";
import tableOption from "./tableOption";
import listMixin from "@/mixins/listMixin";
import { getEntProperty } from "@/api/cop/copEnt";

export default {
  name: "EntryHeadCheckCus",
  mixins: [
    listMixin({
      api: {
        delete: deleteEntryHeadCheckCusByList,
        deleteById: deleteEntryHeadCheckCusByList,
      },
    }),
  ],
  components: {
    XCollapseCard,
    ViewForm,
    DetailForm,
    DialogImportByEntry,
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        dataNo: "",
      }),
    },
  },
  data() {
    return {
      visibleDialogImportByEntry: false,
      entProperty: "", // 企业性质
      currentFormAction: "view", // 'view,add,edit'
      uploadDialogVisible: false,
      currentRow: null,
      searchFormD: {},
      infoD: {},
      tableOption: tableOption.call(this),
    };
  },
  computed: {
    detailFormParams() {
      return objectFill(
        {
          oid: "",
          agentCode: "", // 申报单位代码
          agentName: "", // 申报单位名称
          tradeCode: "", // 境内收发货人代码
          tradeName: "", // 境内收发货人名称
          overseasConsignorCode: "", // 境外收发货人代码
          overseasConsignorCname: "", // 境外收发货人名称
        },
        this.currentFormAction === "add"
          ? { ...this.infoD, oid: "" }
          : this.currentRow
      );
    },
    // 是否已经查询到申报信息
    isDeclare() {
      return this.infoD.agentCode || this.infoD.tradeCode;
    },
  },
  methods: {
    getList: selectEntryHeadCheckCusList,

    fetchData() {
      selectEntryNumsInfo(this.searchFormD).then((res) => {
        this.infoD = objectFill(
          Array.isArray(res.data) ? res.data[0] : res.data,
          this.searchFormD
        );
        if (!this.infoD.totalEntry) {
          this.$message.error("没有查询到申报信息！");
        }
      });
    },

    handleAdd() {
      this.checkHead().then(() => {
        this.currentFormAction = "add";
        this.$refs.detailForm.add();
      });
    },

    handleEdit() {
      this.currentFormAction = "edit";
    },

    handleSave(data, btn) {
      btn.loading = true;
      this.$refs.detailForm
        .save()
        .then((res) => {
          if (this.currentFormAction === "add") {
            this.query();
          } else {
            this.refresh();
          }
          this.$message.success("保存成功！");
        })
        .finally(() => {
          btn.loading = false;
        });
    },

    checkHead() {
      return new Promise((resolve) => {
        if (this.isDeclare) {
          resolve();
        } else if (
          !(this.searchFormD.agentCode || this.searchFormD.tradeCode)
        ) {
          this.$message.error("请查询数据后再操作！");
        } else {
          this.$message.error("没有查询到申报信息！");
        }
      });
    },

    handleCancelSave() {
      this.currentFormAction = "view";
      this.refresh();
    },

    // 引入
    handleImport(data, btn) {
      this.checkHead().then(() => {
        this.visibleDialogImportByEntry = true;
      });
    },

    handleExport(data, btn) {
      this.checkHead().then(() => {
        btn.loading = true;
        exportEntryHeadCheckCusList(this.searchFormD)
          .then((res) => {
            this.$message.success("导出成功");
          })
          .finally(() => {
            btn.loading = false;
          });
      });
    },

    handleCurrentChangeBefore(row, done) {
      done();
    },

    handleCurrentChange(row) {
      this.currentRow = row;
      this.currentFormAction = "view";
    },

    handleSearch() {
      this.$refs.searchForm.submit().then((data) => {
        this.searchFormD = data;
        this.currentRow = null;
        this.fetchData();
        this.query(this.searchFormD);
      });
    },
  },
  mounted() {
    getEntProperty().then((res) => {
      this.entProperty = res.data;
      this.tableOption = tableOption.call(this);
    });
  },
};
</script>
