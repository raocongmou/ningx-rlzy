<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraBtns="btnGroup"
          :extraParams="form"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :columns="columns"
          height="360"
          :deleteList="deleteData"
          :getList="fetchData"
        >
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <assessment-description-annual-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      ></assessment-description-annual-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import AssessmentDescriptionAnnualInfo from "./AssessmentDescriptionAnnualInfo";
import {
  getAssessmentDescriptionList,
  deleteAssessmentDescriptionList,
} from "@/api/hr/hrAssessmentDescriptionController";
import UserInfoVue from "../user/UserInfo.vue";
import { mapGetters } from "vuex";

export default {
  name: "AssessmentDescriptionAnnual",
  components: {
    AssessmentDescriptionAnnualInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      userId: null,
      form: {
        userId: "",
      },
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      infoPageVisible: false,
      btnGroup: [
      { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          {
            key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",
            isShowBtn: true
          },
          {
            key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
            isShowBtn: true
          }
      ],
      // 岗位，职级，薪等，薪挡，工资，档差，系数，备注
      columns: [
        {
          prop: "year1",
          label: "年度",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "month1",
          label: "月度",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "docTitle",
          label: "备注",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "isAnnual",
          label: "是否年度",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "createName",
          label: "创建人",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "createTime",
          label: "创建时间",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "updateName",
          label: "更新人",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "updateTime",
          label: "更新时间",
          minWidth: "150",
          align: "center",
        },
      ],
      rowData: {},
      pageData: {
        pageSize: 10,
        pageNum: 1,
      },
    };
  },
  computed: {
    ...mapGetters(["userInfo"]),
  },
  created() {
    this.form.userId = this.userInfo.userId;
    // console.log(this.$store.state.user.userInfo.userId);
  },
  methods: {
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    fetchData: getAssessmentDescriptionList,
    deleteData: deleteAssessmentDescriptionList,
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
          this.$alert("请选择一条数据","提示", { 
            confirmButtonText: "确定",
            type: 'warning' 
          })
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
    handleToolBtnClick(key) {
      this.showInfoPage(key);
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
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
