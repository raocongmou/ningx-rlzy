<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <div class="formBox-title"><span>角色管理</span></div>
          <el-form ref="form" :model="form" label-width="80px" size="small">
            <el-row>
              <el-col :span="8">
                <el-form-item label="流程名称" prop="reviewrName">
                  <el-input
                    :maxlength="20"
                    v-model="form.reviewrName"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="状态" prop="status">
                  <x-filter-select
                    v-model="form.status"
                    :list="reviewrStatusList"
                  ></x-filter-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="创建人员" prop="createName">
                  <el-input
                    :maxlength="64"
                    v-model.trim="form.createName"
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
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="form"
          :extraBtns="btnGroup"
          :rowKey="id"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :actionColumns="actionColumns"
          actionColumnWidth="160px"
          :columns="columns"
          height="360"
          :deleteList="deleteData"
          :getList="fetchData"
          @action="handleActions"
        >
          <div slot="actionColumns" slot-scope="scope">
            <el-button
              size="mini"
              plain
              :type="scope.row.status === 'A' ? 'warning' : 'success'"
              @click="handleAction(scope.row)"
              >{{ scope.row.status === "A" ? "停用" : "启用" }}</el-button
            >
          </div>
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <role-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      ></role-info>
    </transition>
    <el-dialog
      :visible.sync="userDialog"
      width="60%"
      :title="'角色【' + currentRole.roleName + '】用户列表'"
    >
      <role-user
        v-if="userDialog"
        :infoData="currentRole"
        :closeDialog="closeUserDialog"
      >
      </role-user>
    </el-dialog>
    <el-dialog
      :visible.sync="menuDialog"
      width="35%"
      :title="'角色【' + currentRole.roleName + '】菜单授权'"
    >
      <role-menus
        v-if="menuDialog"
        :infoData="currentRole"
        :closeDialog="closeMenuDialog"
      >
      </role-menus>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from "@/api/systemControl";
import RoleInfo from "./RoleInfo";
import RoleMenus from "./components/roleMenus/RoleMenus";
import RoleUser from "./components/roleUser/RoleUser";
export default {
  name: "role",
  components: {
    RoleInfo,
    RoleUser,
    RoleMenus,
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        reviewrType: "",
        status: "",
        createName: "",
      },
      infoForm: {
        reviewrType: "",
        status: "A",
      },
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      infoPageVisible: false,
      reviewrStatusList: [],
      reviewrTypeList: [],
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
        { prop: "roleName", label: "名称" },
        { prop: "roleDesc", label: "描述", align: "center", width: "120px;" },
        //  {
        //    prop: 'statusNm',
        //    label: '状态',
        //    align: 'center',
        //    width: '80px;',
        //    formatter: (row, column, cellValue, index) => {
        //      return h('span', { class: row.status === 'A' ? 'success-span' : 'danger-span' }, cellValue)
        //    } },
        {
          prop: "createBy",
          label: "创建人员",
          align: "center",
          width: "120px;",
        },
        {
          prop: "createTime",
          label: "创建时间",
          align: "center",
          width: "160px;",
        },
        {
          prop: "updateBy",
          label: "修改人员",
          align: "center",
          width: "120px;",
        },
        {
          prop: "updateTime",
          label: "修改时间",
          align: "center",
          width: "160px;",
        },
      ],
      actionColumns: [
        { key: "UserManage", label: "用户管理" },
        { key: "MenuManage", label: "菜单授权" },
      ],
      rowData: {},
    };
  },
  methods: {
    fetchData: api.roleList,
    deleteData: api.deleteRole,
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
        if (this.rowData.id) {
          this.infoOid = this.rowData.id;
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
    handleDelete() {
      alert("abc");
    },
    handleUserManage(row) {
      // 用户管理
      this.userDialog = true;
      this.currentRole = Object.assign({}, row);
    },
    handleMenuManage(row) {
      // 菜单管理
      this.menuDialog = true;
      this.currentRole = Object.assign({}, row);
    },
    // 启用 停用操作
    handleAction(row) {
      if (row.id) {
        const data = {
          oid: row.id,
          reviewrType: row.reviewrType,
          status: row.status === "A" ? "D" : "A",
        };
        api.updateReviewFlow(data).then((res) => {
          if (res.code === 1) {
            this.$message({
              type: "success",
              message: row.status === "A" ? "停用成功" : "启用成功",
            });
            this.getData();
          }
        });
      }
    },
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
      this.showInfoPage(key);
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
