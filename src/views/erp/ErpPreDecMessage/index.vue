<template>
  <the-page>
    <x-collapse-card title="查询条件" :default-visible="true">
      <x-dynamic-form
        ref="dynamicForm"
        class="x-query-form"
        :fields="tableOption.form"
      >
        <div>
          <el-button type="primary" size="mini" @click="handleSearch"
            >查询</el-button
          >
          <el-button type="default" size="mini">清除</el-button>
        </div>
      </x-dynamic-form>
    </x-collapse-card>

    <x-collapse-card style="margin-bottom: 20px" title="详细信息">
      <detail-form
        ref="detailForm"
        style="margin-bottom: 20px"
        :readonly="currentFormAction === 'view'"
        :params="detailFormParams"
      ></detail-form>
    </x-collapse-card>

    <table-card
      ref="tableCard"
      border
      stripe
      no-auto-load
      size="small"
      btnGroup="refresh"
      labelWidth="96px"
      :columns="tableOption.columns"
      :extraBtns="
        currentFormAction === 'view'
          ? tableOption.btnGroup
          : tableOption.btnGroupEdit
      "
      :getList="fetchData"
      :extraParam="searchFormD"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <!-- 导入 -->
    <upload-dialog
      title="导入"
      accept=".xlsx,.xls"
      :multiple="false"
      :visible.sync="uploadDialogVisible"
      :data="{ oid: searchFormD.oid }"
      :uploadAction="uploadAction"
      @done="handleUploadDialogDone"
    />
  </the-page>
</template>

<script>
import {
  selectErpPreDecMessageList,
  deleteErpPreDecMessageByList,
  getErpPreDecMessageImportUrl,
  exportExcel,
} from "@/api/erp/erpPreDecMessage";
import DetailForm from "./components/DetailForm";
import tableOption from "./data";
import UploadDialog from "@/components/UploadDialog";
import ThePage from "@/components/ThePage";
import XCollapseCard from "@/components/XCollapseCard";

export default {
  name: "ErpPreDecMessage",
  components: {
    XCollapseCard,
    ThePage,
    UploadDialog,
    DetailForm,
  },
  data() {
    return {
      searchFormD: {},
      currentFormAction: "view", // 'view,add,edit'
      uploadAction: getErpPreDecMessageImportUrl(),
      uploadDialogVisible: false,
      currentRow: null,
      tableOption: tableOption.call(this),
    };
  },
  computed: {
    detailFormParams() {
      return {
        oid:
          this.currentFormAction === "add" ? "" : (this.currentRow || {}).oid,
      };
    },
  },
  methods: {
    fetchData: selectErpPreDecMessageList,

    query() {
      this.$refs.dynamicForm.submit().then((data) => {
        this.searchFormD = data;
        this.$refs.tableCard.query(this.searchFormD);
      });
    },

    handleToolBtnClick(key, btn, data) {
      this["handle" + key](data, btn);
    },

    handleView(row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: "Detail",
          id: row.oid,
          action: "view",
        },
      });
    },

    handleAdd() {
      this.currentFormAction = "add";
    },

    handleEdit() {
      this.currentFormAction = "edit";
    },

    handleDelete({ currentRow }) {
      this.$confirm("确认要删除所选记录？", "提示", { type: "warning" })
        .then(() => {
          deleteErpPreDecMessageByList(currentRow.oid).then((res) => {
            this.$message.success("删除成功！");
            this.$refs.tableCard.refresh();
          });
        })
        .catch((_) => _);
    },

    handleSave(data, btn) {
      btn.loading = true;
      this.$refs.detailForm
        .save()
        .then((res) => {
          if (this.currentFormAction === "add") {
            this.$refs.tableCard.query();
          } else {
            this.$refs.tableCard.refresh();
          }
          this.$message.success("保存成功！");
        })
        .finally(() => {
          btn.loading = false;
        });
    },

    handleCancelSave() {
      this.currentFormAction = "view";
    },

    handleImport() {
      this.uploadDialogVisible = true;
    },
    handleExport(data, btn) {
      btn.loading = true;
      exportExcel(this.searchFormD)
        .then((res) => {
          this.$message.success("导出成功!");
        })
        .finally(() => {
          btn.loading = false;
        });
    },

    handleCurrentChangeBefore(row, done) {
      done();
    },

    handleCurrentChange(row) {
      this.currentRow = row;
      this.currentFormAction = "view";
    },

    handleUploadDialogDone() {
      this.query();
    },

    handleSearch() {
      this.query();
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.query();
    });
  },
};
</script>
