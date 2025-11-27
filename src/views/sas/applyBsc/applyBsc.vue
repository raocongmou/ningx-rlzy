<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div class="tab-box" v-show="!infoPageVisiable">
        <div class="pageHeader">外发加工申请表</div>
        <el-tabs v-model="activeName" type="card">
          <el-tab-pane label="预录入申报" name="Bsc">
            <table-card
              ref="BscTableCard"
              class="noBox"
              border
              height="360"
              size="small"
              v-model="list"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,delete,search"
              noAutoLoad
              :columns="oriData.tableData.columns"
              :form="oriData.form"
              :extraBtns="btnGroup"
              :getList="fetchBscData"
              :deleteList="deleteData"
              :extraParam="extraParam"
              :paginationParam="paginationParam"
              @currentChange="handleCurrentChange"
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
              v-model="list"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,search"
              noAutoLoad
              :columns="oriData.tableData.columns"
              :form="oriData.form"
              :extraBtns="cusbtnGroup"
              :getList="fetchCusData"
              :extraParam="extraParam"
              @currentChange="handleCurrentChange"
              :paginationParam="paginationParam"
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
              v-model="list"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              btnGroup="refresh,search"
              noAutoLoad
              :columns="oriData.tableData.columns"
              :form="oriData.form"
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
    <!-- 变更弹窗 -->
    <el-dialog
      :key="new Date().getTime()"
      title="申请表选择"
      :close-on-click-modal="false"
      :visible.sync="dialogApplyCusBscVisiable"
      width="900px"
    >
      <table-card
        ref="dialogCusBscTableCard"
        class="noBox"
        border
        height="360"
        size="small"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        btnGroup="refresh"
        :columns="oriData.tableData.columns"
        :extraBtns="dialogCusbtnGroup"
        :getList="fetchCusData"
        :extraParam="extraParam"
        :paginationParam="paginationParam"
        @currentChange="handleDialogCurrentChange"
        @extraBtnAction="handleToolBtnClick"
      >
      </table-card>
    </el-dialog>
    <!-- 查看回执弹窗 -->
    <el-dialog
      :key="new Date().getTime()"
      title="查看回执"
      :visible.sync="dialogEdiMsgVisiable"
      width="900px"
    >
      <message-log
        @handleBack="dialogEdiMsgVisiable = false"
        :serialNo="rowData.seqNo"
      ></message-log>
    </el-dialog>
    <transition name="slide" mode="out-in">
      <apply-info
        class="applyInfo-page"
        @handleInfoBack="handleInfoBack"
        v-if="infoPageVisiable"
        :docType="docType"
        :oid="infoOid"
        :optype="optype"
        :tabType="activeName"
        :retChannel="retChannel"
      ></apply-info>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/sas/sasApply";
import MessageLog from "@/views/edi/MessageLog";
import ApplyInfo from "./applyInfo";
import ThePage from "@/components/ThePage";
import TableCard from "@/components/TableCard";
import oriData from "./data.js";
export default {
  name: "ApplyList",
  components: {
    ThePage,
    TableCard,
    MessageLog,
    ApplyInfo,
  },
  props: {
    docType: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      oriData,
      dialogEdiMsgVisiable: false,
      dialogApplyCusBscVisiable: false,
      infoPageVisiable: false,
      retChannel: "",
      activeName: "Bsc",
      infoOid: "", // 编辑页数据主键
      optype: "",
      rowData: {},
      list: [],
      chgRowData: {},
      BscForm: [],
      CusBscForm: [],
      HisBscForm: [],
      btnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus" },
        { key: "Edit", label: "修改", type: "primary", icon: "el-icon-edit" },
        {
          key: "Change",
          label: "变更",
          type: "danger",
          icon: "el-icon-warning",
        },
        {
          key: "Receipt",
          label: "查看回执",
          type: "primary",
          icon: "el-icon-search",
        },
      ],
      cusbtnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        {
          key: "Receipt",
          label: "查看回执",
          type: "primary",
          icon: "el-icon-search",
        },
      ],
      hisbtnGroup: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view" },
        {
          key: "Receipt",
          label: "查看回执",
          type: "primary",
          icon: "el-icon-search",
        },
      ],
      dialogCusbtnGroup: [
        { key: "Confirm", label: "确认", type: "primary", icon: "" },
        { key: "Back", label: "返回", type: "primary", icon: "" },
      ],
      extraParam: {
        docType: this.docType,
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
  watch: {
    activeName: function (v) {
      this.rowData = {};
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
    list: function (v) {
      if (v.length === 0) {
        this.rowData = {};
      }
    },
  },
  methods: {
    fetchBscData: api.getApplyBscList,
    fetchCusData: api.getApplyCusList,
    fetchHisData: api.getApplyHisList,
    deleteData: api.deleteApplyBscList,
    // 获取列表数据
    getTableData() {
      this.$refs[this.activeName + "TableCard"].query();
      this.$nextTick(() => {
        this.$refs[this.activeName + "TableCard"].doLayout();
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
    // 变更
    handleChange() {
      this.dialogApplyCusBscVisiable = true;
    },
    handleConfirm() {
      this.goInfo("change");
    },
    handleDialogCurrentChange(row, oldRow) {
      if (row) {
        this.chgRowData = Object.assign({}, row);
      }
    },
    handleBack() {
      this.dialogApplyCusBscVisiable = false;
    },
    handleInfoBack() {
      this.infoPageVisiable = false;
      this.getTableData();
    },
    // 查看回执
    handleReceipt() {
      let currRow = this.$refs[this.activeName + "TableCard"].getCurrentRow();
      if (currRow) {
        this.rowData = currRow;
        this.dialogEdiMsgVisiable = true;
      } else {
        this.$message({
          type: "warning",
          message: "请选择一条数据！",
        });
      }
    },
    handleCurrentChange(row, oldRow) {
      if (row) {
        this.rowData = Object.assign({}, row);
      }
    },
    // 跳转到详细页 view，edit，add, change
    goInfo(type, id) {
      if (type !== "add") {
        let currRow = {};
        if (type === "change") {
          currRow = this.$refs.dialogCusBscTableCard.getCurrentRow();
        } else {
          currRow = this.$refs[this.activeName + "TableCard"].getCurrentRow();
        }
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
          this.infoOid = currRow.oid;
          this.retChannel = currRow.retChannel;
          this.optype = type;
          if (this.dialogApplyCusBscVisiable) {
            this.dialogApplyCusBscVisiable = false;
          }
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
        if (this.dialogApplyCusBscVisiable) {
          this.dialogApplyCusBscVisiable = false;
        }
        this.infoPageVisiable = true;
      }
    },
  },
  mounted() {
    this.$nextTick(function () {
      this.getTableData();
    });
  },
  created() {},
  activated() {
    this.$nextTick(() => {
      // this.$refs[this.activeName + 'TableCard'].doLayout()
    });
  },
};
</script>
<style scoped>
.applyInfo-page {
  position: absolute;
  top:0;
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
