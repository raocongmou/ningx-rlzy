<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="考核项目" :default-visible="true">
            <el-form
              ref="form"
              :model="searchForm"
              label-width="120px"
              size="small"
            >
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="项目类型" prop="itemType">
                    <el-select v-model="searchForm.itemType">
                      <el-option label="KPI" value="KPI"></el-option>
                      <el-option label="KPA" value="KPA"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="项目名称" prop="itemName">
                    <el-input
                      :maxlength="30"
                      v-model="searchForm.itemName"
                      autosize
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="岗位" prop="post">
                    <el-input
                      :maxlength="30"
                      v-model="searchForm.post"
                      autosize
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="text-align: right">
                <el-button @click="getData" type="primary" size="small"
                  >搜索</el-button
                >
                <el-button @click="resetForm" type="defalut" size="small"
                  >清除</el-button
                >
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="searchForm"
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
      <assessment-standard
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      ></assessment-standard>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import AssessmentStandard from "./AssessmentStandard";
import {
  getAssessmentStandardList,
  delAssessmentStandard,
} from "@/api/hr/hrAssessmentStandardController";

export default {
  name: "Company",
  components: {
    AssessmentStandard,
  },
  data() {
    const h = this.$createElement;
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
        itemType: "",
        itemName: "",
        post: "",
      },
      columns: [
        {
          label: "行号",
          type: "index",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "post",
          label: "岗位",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "itemType",
          label: "项目类型",
          minWidth: "80",
          align: "center",
          formatter(row) {
            return row.itemType === "KPI"
              ? "KPI"
              : row.itemType === "KPA"
              ? "KPA"
              : null;
          },
        },
        {
          prop: "itemName",
          label: "项目名称",
          minWidth: "180",
          align: "center",
        },
        {
          prop: "assessmentMode",
          label: "计算方式",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "description",
          label: "项目界定",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "content",
          label: "考核标准",
          minWidth: "350",
          align: "center",
        },
        {
          prop: "weight",
          label: "分值建议",
          minWidth: "60",
          align: "center",
        },
        // {
        //   prop: "assessmentType",
        //   label: "类型",
        //   minWidth: "150",
        //   align: "center",
        //   formatter(row){ return row.assessmentType === '1' ? "公司共用"
        //   : row.assessmentType === '2' ? "部门共用" : row.assessmentType === '3' ? "岗位共用" : "临时共用"}
        // },
        {
          prop: "dataSource",
          label: "数据来源",
          minWidth: "150",
          align: "center",
        },
        {
          prop: "remark",
          label: "备注",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "createName",
          label: "创建人",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "createTime",
          label: "创建时间",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "updateName",
          label: "更新人",
          minWidth: "80",
          align: "center",
        },
        {
          prop: "updateTime",
          label: "更新时间",
          minWidth: "120",
          align: "center",
        },
        {
          prop: "checkFlag",
          label: "固定项",
          minWidth: "50",
          align: "center",
          formatter(row) {
            return row.checkFlag === "N"
              ? "否"
              : row.checkFlag === "Y"
              ? "是"
              : "否";
          }
        }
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
    fetchData: getAssessmentStandardList,
    deleteData: delAssessmentStandard,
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
