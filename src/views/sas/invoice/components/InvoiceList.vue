<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div class="tab-box" v-show="!infoPageVisiable">
        <div class="pageHeader">{{ pageTitle }}</div>
        <el-tabs v-model="activeName" type="card">
          <el-tab-pane label="预录入申报" name="Bsc">
            <table-card
              ref="BscTableCard"
              class="noBox"
              border
              height="360"
              size="small"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,delete,search"
              :columns="oriData.tableData.columns"
              :form="BscForm"
              noAutoLoad
              :extraBtns="btnGroup"
              :getList="fetchBscData"
              :deleteList="deleteData"
              :extraParam="extraParam"
              :paginationParam="paginationParam"
              @current-change="handleCurrentChange"
              @extraBtnAction="handleToolBtnClick"
            >
            </table-card>
          </el-tab-pane>
          <el-tab-pane label="审批(正式)数据" name="CusBsc">
            <table-card
              ref="CusBscTableCard"
              class="noBox"
              border
              height="360"
              size="small"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,search"
              :columns="oriData.tableData.columns"
              :form="CusBscForm"
              noAutoLoad
              :extraBtns="cusbtnGroup"
              :getList="fetchCusData"
              :extraParam="extraParam"
              :paginationParam="paginationParam"
              @currentChange="handleCurrentChange"
              @extraBtnAction="handleToolBtnClick"
            >
            </table-card>
          </el-tab-pane>
          <el-tab-pane label="申报历史记录" name="HisBsc">
            <table-card
              ref="HisBscTableCard"
              class="noBox"
              border
              height="360"
              size="small"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,search"
              noAutoLoad
              :columns="oriData.tableData.columns"
              :form="HisBscForm"
              :extraBtns="hisbtnGroup"
              :getList="fetchHisData"
              :extraParam="extraParam"
              :paginationParam="paginationParam"
              @currentChange="handleCurrentChange"
              @extraBtnAction="handleToolBtnClick"
            >
            </table-card>
          </el-tab-pane>
        </el-tabs>
      </div>
    </transition>
    <el-dialog
      :key="new Date().getTime()"
      title="查看回执"
      :close-on-click-modal="false"
      :visible.sync="dialogEdiMsgVisiable"
      width="900px"
    >
      <message-log
        @handleBack="dialogEdiMsgVisiable = false"
        :serialNo="rowData.seqNo"
      ></message-log>
    </el-dialog>
    <transition name="slide" mode="out-in">
      <invoice-info
        @handleInfoBack="handleInfoBack"
        class="invoiceInfo-Page"
        v-if="infoPageVisiable"
        :oid="infoOid"
        :docType="docType"
        :billTypecd="billTypecd"
        :optype="optype"
        :tabType="activeName"
        :retChannel="retChannel"
      ></invoice-info>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/sas/invoice";
import * as Utils from "@/utils/index";
import { getPullDown } from "@/api/sas/sasApply";
import MessageLog from "@/views/edi/MessageLog";
import InvoiceInfo from "./InvoiceInfo";
import ThePage from "@/components/ThePage";
import TableCard from "@/components/TableCard";
import oriData from "./data.js";

export default {
  name: "InvoiceList",
  components: {
    ThePage,
    TableCard,
    MessageLog,
    InvoiceInfo,
  },
  props: {
    docType: {
      type: String,
      default: "",
    },
    billTypecd: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      oriData,
      optype: "",
      activeName: "Bsc",
      dialogEdiMsgVisiable: false,
      infoPageVisiable: false,
      retChannel: "",
      infoOid: "",
      pageTitle: "",
      gcdNoList: [],
      rowData: {},
      BscForm: [],
      CusBscForm: [],
      HisBscForm: [],
      btnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus" },
        { key: "Edit", label: "修改", type: "primary", icon: "el-icon-edit" },
        { key: "Receipt", label: "查看回执", type: "primary" },
      ],
      cusbtnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        { key: "Receipt", label: "查看回执", type: "primary" },
      ],
      hisbtnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        { key: "Receipt", label: "查看回执", type: "primary" },
      ],
      extraParam: {
        docType: this.docType,
        billTypecd: this.billTypecd,
      },
      paginationParam: {
        sort: "",
        sortOrder: "",
        pageSizes: [10, 20, 30, 40],
        pageSize: 40,
        pageNum: 1,
        total: 0,
      },
    };
  },
  computed: {},
  watch: {
    activeName: function (v) {
      this.rowData = {};
      this.initDropDown();
      this.getTableData();
      this.$nextTick(() => {
        this.$refs[v + "TableCard"].doLayout();
      });
    },
    infoPageVisiable: function (v) {
      if (v) {
        this.$nextTick(() => {
          this.$refs[this.activeName + "TableCard"].doLayout();
        });
      }
    },
  },
  methods: {
    fetchBscData: api.getInvoiceBscList,
    fetchCusData: api.getInvoiceCusList,
    fetchHisData: api.getInvoiceHisList,
    deleteData: api.deleteInvoiceBscList,
    initDropDown() {
      let _docType = this.docType === "A1304" ? "A1302" : "A1301";
      getPullDown(_docType)
        .then((res) => {
          if (res.data) {
            this.gcdNoList = res.data;
          }
        })
        .then(() => {
          if (this[this.activeName + "Form"].length === 0) {
            this[this.activeName + "Form"] = Utils.copyArray(oriData.form);
            this.$set(
              this[this.activeName + "Form"][0],
              "valueList",
              this.gcdNoList
            );
            api
              .getSelectSasInvoiceBscByBillNoList(this.docType, this.activeName)
              .then((res) => {
                this.$set(
                  this[this.activeName + "Form"][2],
                  "valueList",
                  res.data
                );
              })
              .then(() => {
                this.getTableData();
              });
          } else {
            this.getTableData();
          }
        });
    },
    handleToolBtnClick(key) {
      this["handle" + key]();
    },
    // 查阅
    handleView() {
      this.goInfo("view");
    },
    // 新增
    handleAdd() {
      this.goInfo("add");
    },
    // 修改
    handleEdit() {
      this.goInfo("edit");
    },
    // 查看回执
    handleReceipt() {
      this.rowData = this.$refs[this.activeName + "TableCard"].getCurrentRow();
      if (this.rowData) {
        this.dialogEdiMsgVisiable = true;
      } else {
        this.$message({
          type: "warning",
          message: "请选择一条数据",
        });
      }
    },
    handleCurrentChange(row, oldRow) {
      if (row) {
        this.rowData = Object.assign({}, row);
      }
    },
    handleInfoBack() {
      this.infoPageVisiable = false;
      this.getTableData();
    },
    // 跳转到详细页 view，edit，add, change
    goInfo(type) {
      if (type !== "add") {
        let currRow = this.$refs[this.activeName + "TableCard"].getCurrentRow();
        if (currRow) {
          if (type === "edit") {
            if (currRow.chkStatus === "D") {
              this.$message({
                type: "warning",
                message: "申报中的数据不能修改！",
              });
              return;
            }
          }
          this.retChannel = currRow.retChannel;
          this.infoOid = currRow.oid;
          this.optype = type;
          this.infoPageVisiable = true;
        } else {
          this.$alert("请选择一条数据","提示", { 
            confirmButtonText: "确定",
            type: 'warning' 
          })
        }
      } else {
        this.infoOid = "";
        this.optype = type;
        this.infoPageVisiable = true;
      }
    },
    // 获取列表数据
    getTableData(tabType) {
      this.$refs[this.activeName + "TableCard"].query();
      this.$nextTick(() => {
        this.$refs[this.activeName + "TableCard"].doLayout();
      });
    },
  },
  mounted() {
    this.$nextTick(function () {
      this.getTableData();
    });
  },
  created() {
    this.pageTitle = this.$route.meta.title;
    this.initDropDown();
  },
  activated() {
    this.$nextTick(() => {
      this.$refs[this.activeName + "TableCard"].doLayout();
    });
  },
};
</script>
<style scoped>
.invoiceInfo-Page {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 999;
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
