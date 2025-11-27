<template>
  <div>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      :extraParam="form"
      :columns="oriData.columns"
      :getList="fetchData"
      actionColumnWidth="100px"
      btnGroup="add"
      :noAutoLoad="true"
      :actionColumns="oriData.actionColumns"
      @action="handleActions"
    >
      <div slot="toolbar" style="margin-bottom: 10px">
        <!-- <el-select style="width:80%;margin-right:10px;" v-model="userId" placeholder="请选择用户">
          <el-option v-for="role in userListSelect" :label="role.loginName + '  ' + role.userName" :value="role.userId" :key="role.userId"></el-option>
        </el-select> -->
        <el-select
          style="width: 80%; margin-right: 10px"
          v-model="userId"
          filterable
          remote
          reserve-keyword
          :remote-method="findUserByName"
          placeholder="请选择用户"
          :loading="consignorByNameLoading"
          @change="changeConsName"
        >
          <el-option
            :label="option.userName + ' ' + option.loginName"
            :value="option.userId"
            v-for="(option, i) in userListByName"
            :key="i"
          ></el-option>
        </el-select>
        <el-button
          v-if="orgSelect"
          @click="handleAdd"
          size="mini"
          type="primary"
          >添加用户</el-button
        >
      </div>
    </table-card>
  </div>
</template>
<script>
// import TableCard from '@/components/FormTempalte/table'
import * as api from "@/api/systemControl";
import oriData from "./data.js";

export default {
  name: "RoleUser",
  components: {
    //  TableCard,
  },
  props: {
    infoData: {
      type: Object,
      default: () => ({
        orgCode: "",
      }),
    },
    selectData: {
      type: Object,
      default: () => ({
        areaList: { type: Array, default: () => [] }, // 区域列表
      }),
    },
    closeDialog: {
      type: Function,
      default: () => ({}),
    },
  },
  watch: {
    infoData(val) {
      // 根据区域查询账号
      this.searchEvent();
      this.getNoRoleUserList();
    },
  },
  computed: {
    // queryForm () {
    //  this.oriData.queryForm.map((item, index) => {
    //    if (item.name === 'area') {
    //      item.valueList = this.selectData.areaList
    //    }
    //  })
    //  return this.oriData.queryForm
    // },
    orgSelect() {
      return this.infoData.orgCode && this.infoData.orgCode !== "";
    },
  },
  data() {
    return {
      form: {
        roleId: "",
      },
      oriData: oriData(this),
      saveLoading: false,
      userListSelect: [],
      userListByName: [],
      userListByNameLoading: false,
      userId: "",
    };
  },
  methods: {
    fetchData: api.roleUserList,
    handleActions(key, row) {
      this["handle" + key](row);
    },
    handleDelete(row) {
      // 删除用户
      this.$confirm("确实移除用户【" + row.userName + "】吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        api.roleDeleteUser({ id: row.id }).then((res) => {
          this.$message.success(res.message);
          this.searchEvent();
          this.getNoRoleUserList();
        });
      });
    },
    searchEvent(data) {
      data = data || {};
      data.roleId = this.infoData.id || "noSelect";
      this.form.roleId = this.infoData.id;
      this.$refs.tableCard.fetchData(data || {});
    },
    handleAdd() {
      // 点击 添加用户
      let selectItem = this.userListSelect.find(
        (item) => item.userId === this.userId
      );
      if (selectItem) {
        let params = {
          userId: selectItem.userId,
          roleId: this.infoData.id,
        };
        api.roleAddUser(params).then((res) => {
          this.$message.success(res.message);
          this.searchEvent();
          this.getNoRoleUserList();
        });
      }
    },
    getNoRoleUserList() {
      // 获取备选用户列表
      let params = {
        roleId: this.infoData.id,
      };
      api.standbyUserList(params).then((res) => {
        this.userId = "";
        this.userListSelect = Object.assign([], res.data);
      });
    },
    async findUserByName(loginName) {
      if (!loginName) {
        this.userListByName = [];
        return;
      }
      this.userListByNameLoading = true;
      let params = {
        roleId: this.infoData.id,
        loginName: loginName,
      };
      api.findUserByName(params).then((res) => {
        this.userId = "";
        this.userListByName = Object.assign([], res.data);
      });
      this.userListByNameLoading = false;
    },
  },
  created() {
    this.$nextTick(() => {
      this.getNoRoleUserList();
      this.searchEvent();
    });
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
