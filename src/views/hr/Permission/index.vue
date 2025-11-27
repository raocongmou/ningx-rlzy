<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <div class="formBox-title"><span>权限管理</span></div>
          <el-form ref="form" :model="form" label-width="100px" size="small">
            <el-row>
              <el-col :span="6">
                <el-form-item label="单据类型" prop="docType">
                  <el-select v-model="form.docType">
                    <el-option :label="option.codeValue" :value="option.codeId"
                      v-for="(option,index) in selectData.docTypeList" :key="index">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="用户名称" prop="userName">
                  <el-input :maxlength="30" v-model="form.userName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="所有者名称" prop="ownerName">
                  <el-input :maxlength="30" v-model="form.ownerName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="创建人员" prop="createBy">
                  <el-input
                    :maxlength="64"
                    v-model.trim="form.createBy"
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
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <data-control-info
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :oid="infoOid"
        :optype="optype"
      ></data-control-info>
    </transition>
  </the-page>
</template>
<script>
import * as selectApi from "@/api/hr/hrStandardCodeController";
import * as api from "@/api/hr/dataControl.js";
import DataControlInfo from "./DataControlInfo";
export default {
  name: "permission",
  components: {
    DataControlInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      form: {
        docType: '',
        userName: "",
        ownerName: "",
        createBy: "",
      },
      infoForm: {
        reviewrType: "",
        status: "A",
      },
      selectData: {
        type: Object,
        defalut: () => ({
          docTypeList: { type: Array, default: () => [] }, // 单据列表
        }),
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
        {
          prop: "userName",
          label: "用户名称",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "docTitle",
          label: "单据名称",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "ownerName",
          label: "所有者名称",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "isEdit",
          label: "修改权限",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "isView",
          label: "查看权限",
          align: "center",
          minWidth: "120px;",
        },
        {
          prop: "createBy",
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
          prop: "updateBy",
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
    };
  },
  methods: {
    fetchData: api.dataControlList,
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
        selectApi.getStandardCode({ codeName: "docType" }),
      ]);
      this.selectData = {
        docTypeList: results[0].data,
      };
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        if (this.rowData.dataControlId) {
          this.infoOid = this.rowData.dataControlId;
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
  created() {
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
