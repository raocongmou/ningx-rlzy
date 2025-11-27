<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="工资单审核" :default-visible="true">
            <el-form ref="form" :model="form" label-width="100px" size="small">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="公司" prop="companyId">
                    <el-select v-model="form.companyId" >
                      <el-option :label="option.companyName" :value="option.companyId" v-for="(option,index) in selectData.companyList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="账套" prop="ztId">
                    <el-select v-model="form.ztId" >
                      <el-option :label="option.mc" :value="option.zt" v-for="(option,index) in selectData.ztList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="年月" prop="acctMon">
                    <el-input
                      :maxlength="6"
                      v-model.trim="form.acctMon"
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
          :extraBtns="extraBtns"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @selectionChange="selectionChange"
          :showSelection="isHasOwnerId"
          :defaultCkFirstItem="!isHasOwnerId"
          :btnGroup="btnGroup"
          :cell-style="cellStyles"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="160px"
          :columns="columns"
          height="360"
          :getList="fetchData"
          @action="handleActions"
        >
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <gz-voucher-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :acctBook="acctBook"
        :optype="optype"
      ></gz-voucher-info>
    </transition>
  </the-page>
</template>
<script>
import * as api from "@/api/hr/gzVoucher.js";
import gzVoucherInfo from "./gzVoucherInfo";
import { getCompanyNameList } from "@/api/hr/hrCompanyController.js";
import { mapGetters } from "vuex";
import { auditStatusFormat } from '@/utils'
import { getUserTaskLists } from "@/api/hr/hrFileProcessController";
import { cellStyle } from '@/utils/cellStyle'

export default {
  name: "gzVoucher",
  components: {
    gzVoucherInfo,
  },
  watch: {
    "infoPageVisible": {
      handler(oldVal, newVal) {
        if(newVal === true) {
          this.selectionVals = [];
        }
      },
      immediate: true,
      deep: true
    }
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        companyId: "",
        ztId: "",
        acctMon: "",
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
      infoPageVisible: false,
      reviewrStatusList: [],
      reviewrTypeList: [],
      currentRole: {},
      userDialog: false,
      menuDialog: false,
      extraBtns: [
        { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
        { key: "BatchAudit", label: "批量审批", type: "primary", icon: "el-icon-plus", isShowBtn: true }
      ],
      btnGroup: "refresh",
      columns: [
        {
          prop: "auditStatus",
          label: "审批状态",
          align: "center",
          formatter: (row, column, cellValue, index) => {
            return auditStatusFormat(cellValue)
          },
          minWidth: "120px;",
        },
        {
          prop: "companyName",
          label: "分公司",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "ztMc",
          label: "账套",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "acctMon",
          label: "年月",
          align: "center",
          minWidth: "120px;",
        },
      ],
      rowData: {},
      selectionVals: [],
      docEntryArr8: [],//选中行的docEntry集合
      docEntryArr79: [],//选中行的docEntry集合
      isHasOwnerId: false,
      idListBat1: [],
      idListBat2: [],
    };
  },
  methods: {
    cellStyles: cellStyle,
    fetchData: api.gzVoucherList,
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
    // handleToolBtnClick (key) {
    //   if (this['handle' + key]) {
    //     this['handle' + key]()
    //  }
    // },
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
    // 多选表格事件处理
    selectionChange(i) {
      // console.log('i', i);
      // 初始化选项数组的值
      this.selectionVals = [];
      this.selectionVals.push(...i);
    },
    //批量审批
    doApply() {
      Promise.all([
      this.docEntryArr8 && this.docEntryArr8.length !== 0 ? getUserTaskLists(this.docEntryArr8.join(","), "gzd1") : null,
      this.docEntryArr79 && this.docEntryArr79.length !== 0 ? getUserTaskLists(this.docEntryArr79.join(","), "gzd") : null
      ]).then(res => {
        if(res[0] && res[0].data.length !== 0) {
          this.idListBat1 = res[0].data.map(item => {
              return item.id;
          })
        }
        if(res[1] && res[1].data.length !== 0) {
          this.idListBat2 = res[1].data.map(item => {
              return item.id;
          })
        }
        this.getFileBatAudit();
      })
    },
    getFileBatAudit() {
      api.fileBatAudit({idList: [...this.idListBat1, ...this.idListBat2].join(",")})
      .then(res => {
        if(res.code == 1) {
          this.$message.success("批量审批成功!");
        }
        this.selectionVals = [];
        this.getData();
      })
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if (this.selectionVals && this.selectionVals.length !== 0) {
          if(key === "BatchAudit") {
            this.selectionVals.forEach(item => {
              if(item.ztId === 8 && item.companyName.indexOf("宁兴云") !== -1) {
                this.docEntryArr8.push(item.djh);
              } else {
                this.docEntryArr79.push(item.djh);
              }
            })

            this.doApply();
            return
          }
          this.infoOid = this.rowData.djh;
          this.acctBook = this.rowData.ztId
        } else if(this.selectionVals && this.selectionVals.length === 0 && this.rowData && this.rowData.oid !== "") {
          this.infoOid = this.rowData.djh;
          this.acctBook = this.rowData.ztId
        }
        else {
          console.log('this.rowData', this.rowData);
          this.$alert("请选择一条数据", "提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return;
        }

        // else {
        //   this.$alert("请选择一条数据","提示", {
        //     confirmButtonText: "确定",
        //     type: 'warning'
        //   })
        //   return;
        // }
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
      this.isHasOwnerId = true;
      for (let item of this.extraBtns) {
        if (item.key !== 'View' && item.key !== "BatchAudit") {
          item.isShowBtn = false
        }
      }
    } else {
      for (let item of this.extraBtns) {
        if (item.key === 'View') {
          item.isShowBtn = true;
        } else if(item.key === 'BatchAudit') {
          item.isShowBtn = false;
        }
      }
    }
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
