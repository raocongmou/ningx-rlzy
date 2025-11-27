<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!(infoPageVisible || importPageVisible )">
        <div class="formBox topForm">
          <x-collapse-card title="业务部门奖金分配" :default-visible="true">
            <!-- <div class="formBox-title"><span>业务部门奖金分配</span></div> -->
            <el-form ref="form" :model="form" label-width="100px" size="small">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="部门名称" prop="deptName">
                    <el-input
                      :maxlength="30"
                      v-model="form.deptName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16" style="text-align: right">
                  <el-button @click="getData" type="primary" size="small"
                    >搜索</el-button
                  >
                  <el-button @click="resetForm" type="defalut" size="small"
                    >清除</el-button
                  >
                </el-col>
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
          :extraParam="form"
          :extraBtns="btnGroup"
          :cell-style="cellStyles"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @pageSizeChange="pageSizeChange"
          @currentPageNumChange="currentPageNumChange"
          :paginationParam="pageData"
          :btnGroup="isShowDeleteAndRefresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="160px"
          :columns="columns"
          height="360"
          :deleteList="deleteData"
          :getList="fetchData"
          @action="handleActions"
        >
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <bonus-distribution-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      >
      </bonus-distribution-info>
    </transition>
    <transition name="slide" mode="out-in">
      <bonus-distribution-import
        @handleCancel="importPageVisible = false"
        v-if="importPageVisible"
        :oid="infoOid"
        :optype="optype"
      >
      </bonus-distribution-import>
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import * as api from "@/api/hr/hrBonusDistributionController.js";
import bonusDistributionInfo from "./bonusDistributionInfo";
import bonusDistributionImport from "./bonusDistributionImport";
import { isUserMenuControl } from "@/api/hr/ccpMenuController";
import { mapGetters } from "vuex";
import { cellStyle } from "@/utils/cellStyle";

export default {
  name: "bonusDistribution",
  components: {
    bonusDistributionInfo,
    bonusDistributionImport,
  },
  data() {
    const h = this.$createElement;
    return {
      isShowDeleteAndRefresh: "refresh,delete",
      form: {
        deptId: "", //部门id
        deptName: "", //部门名称
        docEntry: "", //单据号
        docNo: "", //单据号
        docTitle: "", //备注
        month1: null, //月度
        year1: null, //年度
        createBy: "", //创建人
        createName: "", //创建人
        createTime: "", //创建时间
        updateName: "", //更新人名称
        updateBy: "", //更新人
        updateTime: "", //更新时间
        fromDate: "",
        toDate: "",
        oid: "",
        userId: "",
      },
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      infoPageVisible: false,
      importPageVisible: false,
      currentRole: {},
      userDialog: false,
      menuDialog: false,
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
      columns: [
      {
            prop: "auditStatus",
            label: "审批状态",
            minWidth: "100",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请审批"
                : row.auditStatus == "S"
                  ? "已申请"
                  : row.auditStatus == "D1"
                    ? "审批后修改"
                    : row.auditStatus == "UP"
                      ? "上报"
                      : row.auditStatus == "Y"
                        ? "确认"
                        : row.auditStatus == "Y2"
                          ? "确认(无需审批)"
                          : row.auditStatus == "N"
                            ? "驳回"
                            : "未申请审批";
            },
          },
        {
          prop: "deptName",
          label: "部门名称",
          align: "center",
          minWidth: "150px;",
        },
        {
          prop: "docTitle",
          label: "单据名称",
          align: "center",
          minWidth: "120px;",
        },
        { prop: "month1", label: "月度", align: "center", minWidth: "120px;" },
        { prop: "year1", label: "年度", align: "center", minWidth: "120px;" },
        {
          prop: "createName",
          label: "创建人员",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "createTime",
          label: "创建时间",
          align: "center",
          minWidth: "160px;",
        },
        {
          prop: "updateName",
          label: "修改人员",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "updateTime",
          label: "修改时间",
          align: "center",
          minWidth: "160px;",
        },
      ],
      rowData: {},
      // 自组件回调处理pageSize和pageNum不保存当前状态值
      pageData: {
        pageSize: 10,
        pageNum: 1,
      },
      queryParams: {
        ownerId: "",
      },
    };
  },
  computed: {
    ...mapGetters(["userInfo"]),
  },
  created() {
    this.form.userId = this.userInfo.userId;
    this.queryParams = Object.assign(this.queryParams, {
      ...this.$route.query,
    });
    this.form.ownerId = this.queryParams.ownerId;
    // 如果是待办事项过来 ,隐藏增删改按钮
    if (this.form.ownerId !== "") {
      this.isShowDeleteAndRefresh = "refresh"
      for (let item of this.btnGroup) {
        if (item.key !== 'View') {
          item.isShowBtn = false;
        }
      }
    } else {
      this.getMenuList();
    }
  },
  methods: {
    cellStyles: cellStyle,
    // 新增、修改、删除权限函数
    getMenuList() {
      Promise.all([
        this.getReturnDelete(),
        this.getReturnAdd(),
        this.getReturnUpdate()
      ]).then(res => {
        this.$nextTick((_) => {
          if (res[0].data !== null) {
            this.isShowDeleteAndRefresh = "refresh,delete"
          } else {
            this.isShowDeleteAndRefresh = "refresh"
          }
          if (res[1].data !== null) {
            this.btnGroup[2].isShowBtn = true;
          } else {
            this.btnGroup[2].isShowBtn = false;
          }
          if (res[2].data !== null) {
            this.btnGroup[1].isShowBtn = true;
          } else {
            this.btnGroup[1].isShowBtn = false;
          }
        })
      });
    },
    // 新增、修改、删除权限函数
    getReturnAdd() {
      return isUserMenuControl("HR_BonusDistribution_Add");
    },
    getReturnDelete() {
      return isUserMenuControl("HR_BonusDistribution_Delete");
    },
    getReturnUpdate() {
      return isUserMenuControl("HR_BonusDistribution_Update");
    },
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    fetchData: api.getBonusDistributionList,
    deleteData: api.delBonusDistributionList,
    closeUserDialog() {
      this.userDialog = false;
    },
    closeMenuDialog() {
      this.menuDialog = false;
    },
    handleActions(key, row) {
      this["handle" + key](row);
    },
    // handleToolBtnClick (key) {
    //   if (this['handle' + key]) {
    //     this['handle' + key]()
    //  }
    // },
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
    // 新增
    handleAdd() {
      this.infoOid = '';
      this.optype = 'Add';
      this.infoPageVisibleKey = new Date().getTime();
      this.importPageVisible = true;
    },
    // 修改
    handleUpdate() {
      if (this.rowData.oid) {
        this.infoOid = this.rowData.oid;
      } else {
        this.$alert("请选择一条数据","提示", {
          confirmButtonText: "确定",
          type: 'warning'
        })
        return;
      }
      this.optype = "Update";
      this.infoPageVisibleKey = new Date().getTime();
      this.infoPageVisible = true;
    },
    // 查阅
    handleView() {
      if (this.rowData.oid) {
        this.infoOid = this.rowData.oid;
      } else {
        this.$alert("请选择一条数据","提示", {
          confirmButtonText: "确定",
          type: 'warning'
        })
        return;
      }
      this.optype = "View";
      this.infoPageVisibleKey = new Date().getTime();
      this.infoPageVisible = true;
    },
    handleDelete() {},
    // 启用 停用操作
    // handleAction (row) {
    //   if (row.id) {
    //     const data = {
    //       oid: row.id,
    //       reviewrType: row.reviewrType,
    //       status: row.status === 'A' ? 'D' : 'A'
    //     }
    //     api.updateReviewFlow(data).then(res => {
    //       if (res.code === 1) {
    //         this.$message({
    //           type: 'success',
    //           message: row.status === 'A' ? '停用成功' : '启用成功'
    //         })
    //         this.getData()
    //       }
    //     })
    //   }
    // },
    handleToolBtnClick(key) {
      // if (key === 'Update') {
      //   selectReviewrTypeIsExis(this.rowData.oid).then(res => {
      //     if (res.data) {
      //       this.$message({
      //         type: 'warning',
      //         message: '该流程存在正在使用的单据，不能修改'
      //       })
      //     } else {
      //       this.showInfoPage(key)
      //     }
      //   })
      // } else {
      //this.showInfoPage(key);
      this['handle' + key]()
      // }
    },
    handleCurrentChange(row) {
      this.rowData = row;
    },
  },
  mounted() {
    //  getDictionary('REVIEW_SETTING_TYPE,REVIEW_SETTING_STATUS').then(res => {
    //    if (res.data) {
    //      this.reviewrStatusList = res.data['REVIEW_SETTING_STATUS']
    //      this.reviewrTypeList = res.data['REVIEW_SETTING_TYPE']
    //    }
    //  })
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
