<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div >
        <div class="formBox topForm">
          <div class="formBox-title"><span>登录解锁</span></div>
          <el-form ref="form" :model="form" label-width="100px" size="small">
            <el-row>
              <el-col :span="8">
                <el-form-item label="手机号" prop="phome">
                  <el-input :maxlength="30" v-model="form.phone"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="邮箱" prop="email">
                  <el-input :maxlength="30" v-model="form.email"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" style="text-align: right">
                <el-button @click="getData" type="primary" size="small"
                  >搜索</el-button
                >
                <el-button @click="resetForm" type="defalut" size="small"
                  >清除</el-button
                >
              </el-col>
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
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :actionColumns="actionColumns"
          actionColumnWidth="160px"
          :columns="columns"
          height="360"
          :getList="fetchData"
          @action="handleActions"
        >
        </table-card>
      </div>
    </transition>
  </the-page>
</template>
<script>
import * as api from '@/api/systemControl'
export default {
  name: "UserLockControl",
  components: {
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        phone: "",
        email: "",
      },
      columns: [
        { prop: 'realName', label: '用户姓名', width: '' },
        { prop: 'nickName', label: '昵称', width: '' },
        { prop: 'phone', label: '手机', width: '' },
        { prop: 'email', label: '邮箱', width: '' },
        // { prop: 'loginTime', label: '最近登录时间', width: '', formatter: 'formatDate' },
        {
          prop: 'enabled',
          label: '状态',
          width: '',
          formatter (row, column, cellValue, index) {
            return { '1': '正常', '0': '禁用' }[cellValue]
          }
        },
        { prop: 'lockCount', label: '锁定次数', width: '' },
      ],
      actionColumns: [
        // { key: 'Edit', label: '修改' },
        // { key: 'Lock', label: '锁定用户', hidden: row => (row.ouStatus === 0) },
        { key: 'Unlock', label: '解锁用户', hidden: row => (row.ouStatus === 1) },
        // { key: 'Reset', label: '重置密码' }
      ],
    };
  },
  methods: {
    fetchData: api.listLockUser,
    handleActions (key, row) {
      this['handle' + key](row)
    },
    handleUnlock (row) { // 解锁
      api.UnlockUser(row.userId).then(res => {
        this.$message.success(res.message)
        this.searchEvent()
      })
    },
    getData() {
      this.$refs.tableCard.query();
    },
    resetForm() {
      this.$refs.form.resetFields();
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
