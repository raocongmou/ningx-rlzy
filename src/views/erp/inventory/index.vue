<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <table-card
        v-show="!infoPageVisiable"
        ref="tableCard"
        border
        btnGroup="refresh,search,delete"
        actionColumnWidth="120px"
        :columns="columns"
        :form="searchForm"
        :extraBtns="btnGroup"
        :getList="fetchData"
        :deleteList="removeData"
        :actionColumns="actionColumns"
        @action="handleToolBtnClick"
        @extraBtnAction="handleToolBtnClick"
      >
        <span slot="header">库存管理</span>
      </table-card>
    </transition>
    <transition name="slide" mode="out-in">
      <info-page
        class="info-page"
        v-if="infoPageVisiable"
        @back="handleBack"
        :pageType="pageType"
        :oid="infoOid"
      ></info-page>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/erp/inventory";
import InfoPage from "./InfoPage";
export default {
  name: "inventory",
  components: {
    InfoPage,
  },
  data() {
    return {
      pageType: "add",
      infoPageVisiable: false,
      infoOid: "",
      searchForm: [
        {
          name: "putrecNo",
          label: "账册编号",
          type: "text",
        },
        {
          name: "inventoryTime",
          groupName: ["inventoryTimeStart", "inventoryTimeEnd"],
          label: "盘点日期",
          type: "daterange",
        },
        {
          name: "rmk",
          label: "备注",
          type: "text",
        },
      ],
      btnGroup: [
        { key: "Add", label: "新增", type: "primary", icon: "el-icon-plus" },
      ],
      // 操作列按钮
      actionColumns: [
        { key: "Edit", label: "修改" },
        { key: "View", label: "查阅" },
      ],
      columns: [
        { prop: "putrecNo", label: "账册编号", align: "center" },
        { prop: "inventoryTime", label: "盘点日期", align: "center" },
        { prop: "rmk", label: "备注" },
      ],
    };
  },
  methods: {
    fetchData: api.getInventoryList,
    removeData: api.deleteInventoryItem,
    handleAdd() {
      this.infoOid = "";
      this.pageType = "add";
      this.infoPageVisiable = true;
    },
    handleEdit(row) {
      if (row) {
        this.infoOid = row.oid;
        this.pageType = "edit";
        this.infoPageVisiable = true;
      }
    },
    handleView(row) {
      if (row) {
        this.infoOid = row.oid;
        this.pageType = "view";
        this.infoPageVisiable = true;
      }
    },
    handleBack() {
      this.infoPageVisiable = false;
      this.$refs.tableCard.query();
    },
    handleToolBtnClick(key, row) {
      this[`handle${key}`](row);
    },
  },
};
</script>
<style scoped>
.info-page {
  position: absolute;
  top:0;
  left: 0;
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
