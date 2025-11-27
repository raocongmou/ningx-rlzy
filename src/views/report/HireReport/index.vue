<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search 
          :that="this" 
          @handleForm="handleForm"
          :isShowDeptName="isShowDeptName"
          :isShowYear1="isShowYear1"
          :isShowMonth1="isShowMonth1"
          :isShowEmployeeStatus="isShowEmployeeStatus"
          isShowCompanyId
        />
        <table-card 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small" 
          :extraParam="form"
          @currentChange="handleCurrentChange"
          btnGroup="refresh,ExportExcel" 
          row-class-name="text-center" 
          header-cell-class-name="text-center"
          :columns="columns" 
          :getList="fetchData"
          @transformProps="transformProps"
          :rowDataList="rowDataList"
          :tHeader="tHeader"
          :filterVal="filterVal"
          :noPagination="true"
          :staticColumnsFunc="staticColumnsFunc"
          :textStyle="textStyle"
          :tHeaderStyle="tHeaderStyle"
          :isSettingFirst="isSettingFirst"
          :filename="filename"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getHireRepList } from "@/api/report/hireReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "HireReport",
    components: {
      Search
    },
    data() {
      return {
        staticColumnsFunc: () => {},
        textStyle: [],
        tHeaderStyle: [],
        isSettingFirst: false,
        isShowDeptName: true,
        isShowMonth1: true,
        isShowYear1: true,
        isShowEmployeeStatus: true,
        form: {
          companyId: "",
          deptId: "",
          deptName: "",
          year1: null,
          month1: null,
          employeeStatus: ""
        },
        columns: [
          {
            type: "index",
            label: "序号",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "deptName", 
            label: "部门",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeCode", 
            label: "工号",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeName", 
            label: "姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "post", 
            label: "岗位",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "hireDate", 
            label: "入职时间",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "remark", 
            label: "备注",
            minWidth: "80",
            align: "center",
          },
        ],
        rowDataList: [],
        tHeader: [],
        filterVal: [],
        filename: ""
      };
    },
    methods: {
      fetchData: getHireRepList,
      handleForm(form) {
        this.form.employeeStatus = form.employeeStatus;
        this.form.deptId = form.deptId;
        this.form.deptName = form.deptName;
        this.form.year1 = form.year1;
        this.form.month1 = form.month1;
        this.form.companyId = form.companyId;
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
      transformProps(props) {
        this.filterVal = [];
        this.tHeader = [];
        this.rowDataList = [];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1"];
        getCustomExcelStyle(this);
        // 处理导出excel
        this.filename = (this.form.deptName?this.form.deptName:'') + 
                        (this.form.year1?this.form.year1 + '年':'') + 
                        (this.form.month1?this.form.month1 + '月':'') + '入职报表';
        this.columns.forEach(item => {
          if(item.label !== '序号') {
            this.filterVal.push(item.prop);
            this.tHeader.push(item.label);
          }
        })
        props.data.forEach((item, index) => {
          let baseDetail = Object.assign({});
          this.columns.slice(1).forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          })
          this.rowDataList.push(baseDetail);
        })
      }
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