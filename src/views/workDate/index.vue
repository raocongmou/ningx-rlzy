<template>
  <!-- <the-page> -->
  <div>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="年份" prop="year1">
                    <el-input
                      v-model="form.year1"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="月份" prop="month1">
                    <el-input
                      v-model="form.month1"
                    />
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
          :extraBtns="btnGroup"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          btnGroup="refresh,delete"
          noPagination
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :columns="columns"
          :deleteListCustom="deleteData"
          :getList="datas"
        >
        <!-- @pageSizeChange="pageSizeChange"
        @currentPageNumChange="currentPageNumChange"
        :paginationParam="pageData" -->
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <WorkDateInfo
        @handleCancel="infoPageVisible = false"
        v-if="infoPageVisible"
        :year1="year1"
        :month1="month1"
        :optype="optype"
      />
    </transition>
  </div>
  <!-- </the-page> -->
</template>
<script>
import { 
  getWorkDateList,
  delWorkDate 
} from "@/api/hr/workDate";
import WorkDateInfo from "./WorkDateInfo";
import XCollapseCard from "@/components/XCollapseCard";
import { mapGetters } from 'vuex'
export default {
  name: "Company",
  components: {
    WorkDateInfo,
  },
  data() {
    const h = this.$createElement;
    return {
      dataArr: [],
      form: {
        year1: null,
        month1: null,
        pageNum: 1,
        pageSize: 366
      },
      infoPageVisibleKey: "",
      optype: "add",
      year1: "",
      month1: "",
      infoPageVisible: false,
      btnGroup: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
          // {
          //   key: "Update", label: "修改", type: "primary", icon: "el-icon-edit",
          //   isShowBtn: true
          // },
          // {
          //   key: "Add", label: "新增", type: "primary", icon: "el-icon-plus",
          //   isShowBtn: true
          // }
      ],
      isWorkList: [
        { label: "是", value: "Y" },
        { label: "否", value: "N" }
      ],
      columns: [
        {
          prop: "year1",
          label: "年份",
          minWidth: "100",
          align: "center",
        },
        {
          prop: "workDate",
          label: "月份",
          minWidth: "150",
          align: "center",
          formatter: (row) => {
            return row.workDate.split("-")[1];
          }
        },
        // {
        //   prop: "weekDay",
        //   label: "星期",
        //   minWidth: "110",
        //   align: "center",
        // },
        // {
        //   prop: "isWork",
        //   label: "是否上班",
        //   minWidth: "110",
        //   align: "center",
        //   formatter: (row) => {
        //     let isWork = "";
        //     this.isWorkList.forEach(item => {
        //       if(item.value === row.isWork) {
        //         isWork = item.label;
        //       }
        //     })
        //     return isWork;
        //   }
        // },
        {
          prop: "remark",
          label: "备注",
          minWidth: "150",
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
          minWidth: "100",
          align: "center",
        },
        {
          prop: "updateTime",
          label: "更新时间",
          minWidth: "100",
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
  computed: {
    ...mapGetters(['userInfo'])
  },
  created() {
    this.fetchDatas();
  },
  methods: {
    datas() {
      return new Promise((resolve) => {
        resolve(
          {
            data: this.dataArr
          }
        )
      })
    },
    async fetchDatas() {
      const res = await getWorkDateList({
        pageNum: 1,
        pageSize: 366
      });
      res.data.forEach(item => {
        if(item.workDate.split("-")[2] === "01") {
          this.dataArr.push(item);
        }
      })
    },
    // 处理分页状态不保存bug
    currentPageNumChange(val) {
      this.pageData.pageNum = val;
    },
    pageSizeChange(val) {
      this.pageData.pageSize = val;
    },
    // 平台公司api列表获取/删除
    fetchData: getWorkDateList,
    deleteData: delWorkDate,
    getData() {
      this.$refs.tableCard.query();
    },
    resetForm() {
      this.$refs.form.resetFields();
    },
    // 新增
    showInfoPage(key) {
      if (key !== "Add") {
        console.log("row", this.rowData);
        if (this.rowData.year1) {
          this.year1 = this.rowData.year1;
          this.month1 = this.rowData.workDate.split("-")[1];
        } else {
          this.$alert("请选择一条数据","提示", { 
            confirmButtonText: "确定",
            type: 'warning' 
          })
          return;
        }
      } else {
        this.year1 = "";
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
