<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="基础数据" :default-visible="true">
            <el-form ref="form" :model="searchForm" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="编码" prop="codeId">
                    <el-input :maxlength="30" v-model="searchForm.codeId" autosize></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="编码显示值" prop="codeValue">
                    <el-input :maxlength="30" v-model="searchForm.codeValue" autosize></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="编码分类" prop="codeName">
                    <el-input :maxlength="30" v-model="searchForm.codeName" autosize></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="text-align: right">
                <el-button @click="getData" type="primary" size="small">搜索</el-button>
                <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card ref="tableCard" class="x-table-card--normal" border stripe size="small" :extraParam="searchForm"
          :extraBtns="btnGroup" @extraBtnAction="handleToolBtnClick" @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange" @currentPageNumChange="currentPageNumChange" :paginationParam="pageData"
          btnGroup="refresh,delete" row-class-name="text-center" header-cell-class-name="text-center"
          actionColumnWidth="80" :columns="columns" height="360" :deleteList="deleteData" :getList="fetchData">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <title-info @handleCancel="infoPageVisible = false" v-if="infoPageVisible" :oid="infoOid" :optype="optype">
      </title-info>
    </transition>
    <!-- </the-page> -->
  </div>
</template>
<script>
  import TitleInfo from "./TitleInfo";
  import { getTitleList, delTitle } from "@/api/hr/hrTitleController";

  export default {
    name: "Title",
    components: {
      TitleInfo,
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
        searchForm: {
          codeId: "",
          codeValue: "",
          codeName: "",
        },
        columns: [
          {
            label: "行号",
            type: "index",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "codeId",
            label: "编码",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "codeValue",
            label: "显示名称",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "codeName",
            label: "编码分类",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "codeDescription",
            label: "分类名称",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "codeIndex",
            label: "序号",
            minWidth: "150",
            align: "center",
          },
          {
            prop: "codeLen",
            label: "编码长度",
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
      fetchData: getTitleList,
      deleteData: delTitle,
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
            this.$alert("请选择一条数据", "提示", {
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