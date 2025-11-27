<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="员工工资单" :default-visible="true">
            <el-form ref="form" :model="form" label-width="100px" size="small">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="开始月份" prop="beginMon">
                    <el-input
                      :maxlength="6"
                      v-model.trim="form.beginMon"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="结束月份" prop="endMon">
                    <el-input
                      :maxlength="6"
                      v-model.trim="form.endMon"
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
          :extraParam="form"
          :btnGroup="btnGroup"
          :extraBtns="extraBtns"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :actionColumns="actionColumns"
          actionColumnWidth="300px"
          :columns="columns"
          height="360"
          :getList="fetchData"
          @action="handleActions"
        >
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <user-gz-voucher-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :acctBook="acctBook"
        :acctMon="acctMon"
        :employeeNo="employeeNo"
        :optype="optype"
      ></user-gz-voucher-info>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/hr/gzVoucher.js";
import userGzVoucherInfo from "./userGzVoucherInfo";
import { getCompanyNameList } from "@/api/hr/hrCompanyController.js";
import { mapGetters } from "vuex";
import { auditStatusFormat } from '@/utils'

export default {
  name: "gzVoucher",
  components: {
    userGzVoucherInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        beginMon: "",
        endMon: "",
        employeeNo: '',
      },
      queryParams: {
        ownerId: "",
      },
      selectData: {
        type: Object,
        defalut: () => ({
          companyList: { type: Array, default: () => [] }, // 公司列表
          ztList: { type: Array, default: () => [] }, //账套列表
        }),
      },
      infoForm: {
        reviewrType: "",
        status: "A",
      },
      infoPageVisibleKey: "",
      optype: "add",
      infoOid: "",
      acctBook: '',
      acctMon: '',
      employeeNo: '',
      infoPageVisible: false,
      reviewrStatusList: [],
      reviewrTypeList: [],
      currentRole: {},
      userDialog: false,
      menuDialog: false,
      extraBtns: [
        // { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
      ],
      btnGroup: "refresh",
      columns: [
        {
          prop: "acctMon",
          label: "月份",
          align: "center",
          Width: "120px;",
        },
        {
          prop: "employeeName",
          label: "姓名",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "deptName",
          label: "部门",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "companyName",
          label: "薪酬归属",
          align: "center",
          minWidth: "120px;",
        },
      ],
      actionColumns: [
        { key: "Salary", label: "查看工资" , hidden: row => (row['salaryFlag'] === 0) },
        { key: "Bonus", label: "查看奖金" , hidden: row => (row['bonusFlag'] === 0) },
      ],
      rowData: {},
    };
  },
  methods: {
    fetchData: api.gzUserVoucherList,
    deleteData: api.deleteDataControlList,
    closeUserDialog() {
      this.userDialog = false;
    },
    closeMenuDialog() {
      this.menuDialog = false;
    },
    handleActions(key, row) {
      this["handle" + key](row);
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
     }
    },
    getData() {
      this.$refs.tableCard.query();
    },
    // 下拉框接口调用
    async getSelectData() {
      const results = await Promise.all([
        getCompanyNameList(),
        api.getAcctBookList(),
      ]);
      // console.log(results[4].data);
      // this.textPost = results[4].data
      this.selectData = {
        companyList: results[0].data,
        ztList: results[1].data,
      };
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if (this.rowData.djh) {
          this.infoOid = this.rowData.djh;
          this.acctBook = this.rowData.ztId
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
    handleSalary(row) {
      // 查看工资
      this.acctMon = row.acctMon
      this.acctBook = row.salaryFlag.toString()
      this.employeeNo = this.form.employeeNo
      this.infoPageVisible = true;
      // this.currentRole = Object.assign({}, row);
    },
    handleBonus(row) {
      // 查看工资
      this.acctMon = row.acctMon
      this.acctBook = row.bonusFlag.toString()
      this.employeeNo = this.form.employeeNo
      this.infoPageVisible = true;
      // this.currentRole = Object.assign({}, row);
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
  computed: {
    ...mapGetters(["userInfo"]),
  },
  created() {
    this.form.employeeNo = this.userInfo.loginName;
    // this.form.employeeNo = 'NS10001'
    // this.queryParams = Object.assign(this.queryParams, {
    //   ...this.$route.query,
    // });
    // this.form.ownerId = this.queryParams.ownerId;
    this.getSelectData();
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
