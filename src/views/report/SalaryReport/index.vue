<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search 
          :that="this" 
          @handleForm="handleForm"
          :isShowDeptName="isShowDeptName"
          :isShowEmployeeName="isShowEmployeeName"
          :isShowYear1="isShowYear1"
          :isShowMonth1="isShowMonth1"
        />
        <table-card 
          ref="tableCard" 
          class="x-table-card--normal" 
          border 
          stripe 
          size="small" 
          :extraParam="form"
          btnGroup="refresh,ExportExcel" 
          row-class-name="text-center" 
          header-cell-class-name="text-center"
          :columns="columns" 
          height="360" 
          :getList="fetchData"
          @transformProps="transformProps"
          :rowDataList="rowDataList"
          :tHeader="tHeader"
          :filterVal="filterVal"
          :noPagination="true"
          :filename="filename"
          :textStyle="textStyle"
          :tHeaderStyle="tHeaderStyle"
          :isSettingFirst="isSettingFirst"
          :staticColumnsFunc="staticColumnsFunc"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getSalaryRepList } from "@/api/report/salaryReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "SalaryReport",
    components: {
      Search
    },
    data() {
      return {
        tHeaderStyle: [],
        // 处理静态列样式
        staticColumnsFunc: () => {},
        // excel表格自定义样式
        textStyle: [],
        isSettingFirst: false,
        isShowDeptName: true,
        isShowEmployeeName: true,
        isShowMonth1: true,
        isShowYear1: true,
        form: {
          deptId: "",
          deptName: "",
          employeeName: "",
          year1: null,
          month1: null
        },
        columns: [
          {
            prop: "deptName", 
            label: "部门",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "employeeName", 
            label: "姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "year1", 
            label: "年份",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "adjustMonth", 
            label: "调整月份",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "factor", 
            label: "系数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "monthBonusBase", 
            label: "月奖金基数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "yearBonusBase", 
            label: "年奖金基数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "monthBonusBaseAdvance", 
            label: "调薪后月度工资",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "salary", 
            label: "月度奖金",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "estimateAnnualIncome", 
            label: "预计年收入",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "adjustDate", 
            label: "调薪日期",
            minWidth: "80",
            align: "center",
          }
        ],
        rowDataList: [],
        tHeader: [],
        filterVal: [],
        filename: ""
      };
    },
    methods: {
      // 平台公司api列表获取/删除
      fetchData: getSalaryRepList,
      handleForm(form) {
        this.form.employeeName = form.employeeName;
        this.form.month1 = form.month1;
        this.form.deptName = form.deptName;
        this.form.deptId = form.deptId;
        this.form.year1 = form.year1;
      },
      transformProps(props) {
        // 处理导出excel
        this.filterVal = [];
        this.tHeader = [];
        this.rowDataList = [];
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", "H1", "I1", "J1", "K1"];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.isSettingFirst = false;
        getCustomExcelStyle(this);
        this.filename = (this.form.deptName?this.form.deptName:'') + 
                        (this.form.employeeName?this.form.employeeName:'') +
                        (this.form.year1?this.form.year1 + '年':'') +
                        (this.form.adjustMonth?this.form.adjustMonth + '月':'') 
                        + '调薪报表';
        this.columns.forEach(item => {
          this.tHeader.push(item.label);
          this.filterVal.push(item.prop);
        })
        props.data.forEach((item, index) => {
          let baseDetail = Object.assign({});
          this.columns.forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          })
          this.rowDataList.push(baseDetail);
        })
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