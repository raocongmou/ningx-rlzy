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
        />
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
          :textStyle="textStyle"
          :tHeaderStyle="tHeaderStyle"
          :isSettingFirst="isSettingFirst"
          :staticColumnsFunc="staticColumnsFunc"
        />
        <echarts 
          v-if="isShowEcharts" 
          :source-first-child="sourceFirstChild"
          :source-children="sourceChildren"
          :series="series"
          :text="(form.year1?form.year1 + '年':'')+(form.deptName?form.deptName:'') + '月度绩效考核人数统计表'"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getMonthAssessmentRepList } from "@/api/report/monthAssessmentReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "MonthAssessmentReport",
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
        isShowMonth1: true,
        isShowYear1: true,
        form: {
          deptId: "",
          deptName: "",
          year1: null,
          month1: null,
        },
        // 柱状图变量
        sourceFirstChild: [],
        sourceChildren: [],
        series: [],
        isShowEcharts: false,
        columns: [
          {
            prop: "deptName", 
            label: "部门名称",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "month1", 
            label: "月份",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "assessmentNum", 
            label: "考核人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "gradeNumA", 
            label: "优秀人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "gradeNumB", 
            label: "良好人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "gradeNumC", 
            label: "及格人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "gradeNumD", 
            label: "待提升人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "gradeNumE", 
            label: "不及格人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "percentAB", 
            label: "良好以上人数占比",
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
      fetchData: getMonthAssessmentRepList,
      handleForm(form) {
        this.form.deptId = form.deptId;
        this.form.deptName = form.deptName;
        this.form.year1 = form.year1;
        this.form.month1 = form.month1;
      },
      handleEcharts() {
        this.isShowEcharts = !this.isShowEcharts;
      },
      transformProps(props) {
        // 初始化柱状图变量
        this.sourceFirstChild = [""];
        this.sourceChildren = [];
        this.series = [];
        // 初始化导出数据变量
        this.filterVal = [];
        this.tHeader = [];
        this.rowDataList = [];
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", "H1", "I1"];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.isSettingFirst = false;
        getCustomExcelStyle(this);
        // 处理导出excel
        this.filename = (this.form.deptName?this.form.deptName:'') + 
                        (this.form.year1?this.form.year1 + '年':'') + 
                        (this.form.month1?this.form.month1 + '月':'')
                        + '各部门月度绩效考核人数统计表';
        this.columns.forEach(item => {
          this.tHeader.push(item.label);
          this.filterVal.push(item.prop);
          if(this.form.deptName && item.label !== "部门名称" && item.label !== "月份" && item.label !== "良好以上人数占比") {
            this.series.push({ type: "bar" });
            this.sourceFirstChild.push(item.label);
          }
        })
        props.data.forEach((item, index) => {
          if(index !== props.data.length-1) {
            this.sourceChildren.push([]);
            this.sourceChildren[index].push(
              item.month1 + "月",
              item.assessmentNum,
              item.gradeNumA,
              item.gradeNumB,
              item.gradeNumC,
              item.gradeNumD,
              item.gradeNumE,
            )
          }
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