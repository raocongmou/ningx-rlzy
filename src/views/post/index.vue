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
      <post-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      >
      </post-info>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import PostInfo from "./PostInfo";
import { getPostList, delPost } from "@/api/hr/hrPostController";

export default {
  name: "Post",
  components: {
    PostInfo,
  },
  data() {
    return {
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
      //       createBy	string
      // allowEmptyValue: false
      // 创建人

      // createTime	string($date-time)
      // allowEmptyValue: false
      // 创建时间

      // postId	string
      // allowEmptyValue: false
      // 主键id

      // postName	string
      // allowEmptyValue: false
      // 岗位

      // postType	string
      // allowEmptyValue: false
      // 岗位类型

      // updateBy	string
      // allowEmptyValue: false
      // 更新人

      // updateTime	string($date-time)
      // allowEmptyValue: false
      // 更新时间
      columns: [
        {
          label: "行号",
          type: "index",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "postName",
          label: "岗位名称",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "postType",
          label: "岗位类型",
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
      // 自组件回调处理pageSize和pageNum不保存当前状态值
      pageData: {
        pageSize: 10,
        pageNum: 1,
      },
    };
  },
  methods: {
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    fetchData: getPostList,
    deleteData: delPost,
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