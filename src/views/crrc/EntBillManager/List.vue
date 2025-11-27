<template>
  <div :is="isTabPane ? 'div' : 'the-page'">
    <x-collapse-card
      v-if="!isTabPane"
      title="查询条件"
      :default-visible="true"
    >
      <x-dynamic-form
        v-model="formData"
        ref="dynamicForm"
        :fields="pageData.form"
      >
        <div>
          <el-button type="primary" @click="getData()" size="mini"
            >查询</el-button
          >
          <el-button @click="$refs.dynamicForm.resetForm()" size="mini"
            >清除</el-button
          >
        </div>
      </x-dynamic-form>
    </x-collapse-card>

    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :showSelection="true"
      :noAutoLoad="false"
      :extraParam="extraFormParam"
      :extraBtns="pageData.extraGroup"
      :actionColumns="pageData.actionColumns"
      :columns="pageData.columns"
      :getList="fetchData"
      @currentChange="handleCurrentChange"
      @selectionChange="selectionChange"
      @extraBtnAction="handleToolBtnClick"
      @action="handleToolBtnClick"
    >
    </table-card>

    <dialog-detail
      :visible.sync="detailVisible"
      :action="detailAction"
      :params="rowData"
      @success="$refs.tableCard.refresh()"
    />

    <dialog-edoc-view :visible.sync="viewVisible" :params="rowData" />
  </div>
</template>
<script>
import pageData from "./data";
import * as api from "@/api/crrc/entBillManager";
import XCollapseCard from "@/components/XCollapseCard";
import DialogDetail from "./component/DialogDetail";
import DialogEdocView from "./component/DialogEdocView";
import XDynamicForm from "@/components/XDynamicForm";

export default {
  name: "EntBillManagerList",
  components: {
    XDynamicForm,
    XCollapseCard,
    DialogDetail,
    DialogEdocView,
  },
  props: {
    isTabPane: Boolean,
    params: {
      type: Object,
      default: () => ({
        seqNo: "",
        formData: "",
        iEFlag: "",
      }),
    },
  },
  data() {
    return {
      pageData: pageData.call(this),
      detailVisible: false,
      detailAction: "add",
      formData: {},
      rowData: {},
      selectionRows: [],
      loadingFlag: false,
      viewVisible: false,
    };
  },
  computed: {
    extraFormParam() {
      let temForm = Object.assign({}, this.params, this.formData);
      return temForm;
    },
  },
  methods: {
    fetchData: api.getList,
    async getData() {
      if (this.$refs.dynamicForm) {
        this.formData = await this.$refs.dynamicForm.submit();
      }
      this.$nextTick(() => {
        this.$refs.tableCard.query(this.extraFormParam);
      });
    },

    handleToolBtnClick(key, data) {
      this["hand" + key](data);
    },

    handViewPdf() {
      const row = this.$refs.tableCard.getCurrentRow();
      if (row.acmpFormFilePath !== "") {
        this.viewVisible = true;
      } else {
        this.$message.warning("请先上传文件后查看!");
      }
    },

    handleCurrentChange(row) {
      this.rowData = row;
    },

    selectionChange(rows) {
      this.selectionRows = rows;
    },

    handExport() {
      api.docExport(this.extraFormParam);
    },

    handSync() {
      this.$confirm("确认同步企业单证数据？")
        .then((_) => {
          this.loadingFlag = true;
          return api.docSync();
        })
        .then((res) => {
          this.loadingFlag = false;
          this.$message.success(res.message);
          this.getData();
        })
        .catch((_) => {
          this.loadingFlag = false;
        });
    },

    handDownload() {
      if (this.selectionRows.length === 0) {
        this.$message.error("请勾选至少一条数据");
        return;
      }
      let idList = this.selectionRows
        .map((e) => {
          return e.oid;
        })
        .join(",");
      this.loadingFlag = true;
      api
        .docDownloadEnt({ idList })
        .then((res) => {
          this.loadingFlag = false;
          this.$message.success(res.message);
        })
        .catch((_) => {
          this.loadingFlag = false;
        });
    },

    handRefresh() {
      this.getData();
    },

    handAdd() {
      this.detailVisible = true;
      this.detailAction = "add";
    },

    handEdit() {
      this.detailVisible = true;
      this.detailAction = "edit";
    },

    handView() {
      this.detailVisible = true;
      this.detailAction = "view";
    },

    handDelete() {
      const rows = this.$refs.tableCard.getSelectedRows();
      if (rows.length > 0) {
        let oids = [];
        for (let i = 0; i < rows.length; i++) {
          oids.push(rows[i].oid);
          if ([null, ""].includes(rows[i].dataFrom)) {
            this.$message.warning("请选择数据来源来人工录入的数据");
            return;
          }
        }
        var oidList = oids.join(",");
        this.$confirm("确认要删除所选记录？", "提示", { type: "warning" }).then(
          () => {
            api.deleteSasDocManagementTab(oidList).then((res) => {
              this.$message.success("删除成功");
              this.getData();
            });
          }
        );
      } else {
        this.$message.warning("请至少选择一条数据");
      }
    },
  },
};
</script>
