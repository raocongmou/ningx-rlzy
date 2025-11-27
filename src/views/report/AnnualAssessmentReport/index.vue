<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search
          :that="this"
          @handleForm="handleForm"
          :isShowYear1="isShowYear1"
          :isShowDeptName="isShowDeptName"
        />
        <!-- :isShowMonth1="isShowMonth1" -->
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="form"
          btnGroup="refresh,ExportExcel,Echarts"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="columns"
          height="360"
          :getList="fetchData"
          @transformProps="transformProps"
          @handleEcharts="handleEcharts"
          :rowDataList="rowDataList"
          :tHeader="tHeader"
          :filterVal="filterVal"
          :noPagination="true"
          :filename="filename"
          :summary-method="getSummary"
          show-summary
          :textStyle="textStyle"
          :tHeaderStyle="tHeaderStyle"
          :isSettingFirst="isSettingFirst"
          :staticColumnsFunc="staticColumnsFunc"
        />
        <echarts
          v-if="isShowEcharts"
          :source-children="sourceChildren"
          :source-first-child="sourceFirstChild"
          :series="series"
          :text="
            (form.year1 ? form.year1 + '年' : '') +
              (form.deptName ? form.deptName : '') +
              '年度绩效考核等级统计表'
          "
        />
      </div>
    </transition>
  </div>
</template>
<script>
import { getAnnualAssessmentRepList } from "@/api/report/annualAssessmentReport";
import Search from "../components/search";
import { getCustomExcelStyle } from "@/utils/exportFile";

export default {
  name: "AnnualAssessmentReport",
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
      isShowYear1: true,
      isShowDeptName: true,
      // 柱状图变量
      isShowEcharts: false,
      sourceChildren: [],
      sourceFirstChild: [],
      series: [],
      form: {
        year1: null,
        deptName: "",
        deptId: ""
      },
      columns: [
        {
          type: "index",
          label: "序号",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "deptName",
          label: "部门",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "employeeCode",
          label: "工号",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "employeeName",
          label: "姓名",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "gradeNumA",
          label: "优秀次数",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "gradeNumB",
          label: "良好次数",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "gradeNumC",
          label: "及格次数",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "gradeNumD",
          label: "待提升次数",
          minWidth: "80",
          align: "center"
        },
        {
          prop: "gradeNumE",
          label: "不及格次数",
          minWidth: "80",
          align: "center"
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
    fetchData: getAnnualAssessmentRepList,
    getSummary(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, idx) => {
        if (idx === 0) {
          sums[idx] = "合计";
          return;
        }
        console.log("col", column.property);
        const res = data.map(item => {
          if (
            column.property !== "deptName" &&
            column.property !== "employeeCode" &&
            column.property !== "employeeName"
          ) {
            if (item[column.property] === null) {
              return (item[column.property] = 0);
            } else {
              // if (item["bankCode"] === "*") {
              //   return Number("0");
              // } else {
              return Number(String(item[column.property]).replace(/,/g, ""));
              // }
            }
          }
        });

        if (res.every(value => !isNaN(value))) {
          sums[idx] = res.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return Number(prev) + Number(curr);
            } else {
              return Number(prev);
            }
          }, 0);
          sums[idx] += 0;
          // sums[idx] = moneyFormat(sums[idx].toFixed(2));
        }
      });
      return sums;
    },
    handleForm(form) {
      this.form.deptId = form.deptId;
      this.form.deptName = form.deptName;
      this.form.year1 = form.year1;
    },
    handleEcharts() {
      this.isShowEcharts = !this.isShowEcharts;
    },
    transformProps(props) {
      this.sourceFirstChild = [""];
      this.sourceChildren = [];
      this.series = [];
      // 处理导出excel
      this.filterVal = [];
      this.tHeader = [];
      this.rowDataList = [];
      this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", "H1", "I1", "J1"];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.isSettingFirst = false;
        getCustomExcelStyle(this);
      this.filename =
        (this.form.deptName ? this.form.deptName : "") +
        (this.form.year1 ? this.form.year1 + "年" : "") +
        "年度绩效考核等级统计表";
      this.columns.forEach(item => {
        if (item.label !== "序号") {
          this.tHeader.push(item.label);
          this.filterVal.push(item.prop);
          if (
            item.label !== "部门" &&
            item.label !== "工号" &&
            item.label !== "姓名"
          ) {
            this.series.push({ type: "bar" });
            this.sourceFirstChild.push(item.label);
          }
        }
      });
      props.data.forEach((item, index) => {
        this.sourceChildren.push([]);
        this.sourceChildren[index].push(
          item.employeeName,
          item.gradeNumA,
          item.gradeNumB,
          item.gradeNumC,
          item.gradeNumD,
          item.gradeNumE
        );
        let baseDetail = Object.assign({});
        this.columns.slice(1).forEach(iten => {
          baseDetail[iten.prop] = item[iten.prop];
        });
        this.rowDataList.push(baseDetail);
      });
      this.$refs.tableCard.doLayout();
    }
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated() {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.doLayout();
    }
  }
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
