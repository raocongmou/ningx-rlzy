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
          :text="(form.year1?form.year1 + '年':'') + (form.deptName?form.deptName:'') + '月度绩效考核人数统计表'"
          :series="series"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getAssessmentRepList } from "@/api/report/assessmentReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "AssessmentReport",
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
        // 柱状图展示布尔值
        isShowEcharts: false,
        // 柱状统计图
        sourceFirstChild: [],
        sourceChildren: [],
        series: [],
        form: {
          year1: null,
          month1: null,
          deptName: "",
          deptId: ""
        },
        columns: [
          {
            prop: "title", 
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
      fetchData: getAssessmentRepList,
      handleForm(form) {
        this.form.year1 = form.year1;
        this.form.month1 = form.month1;
        this.form.deptName = form.deptName;
        this.form.deptId = form.deptId;
      },
      handleEcharts() {
        this.isShowEcharts = !this.isShowEcharts;
      },
      transformProps(props) {
        // 柱状统计图初始化变量
        this.sourceFirstChild = [];
        this.sourceChildren = [];
        this.series = [];
        // 导出Excel数据初始化
        this.tHeader = [];
        this.filterVal = [];
        this.rowDataList = [];
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", "H1"];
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
                        + '部门月度绩效考核人数统计表';
        this.columns.forEach(item => {
          this.tHeader.push(item.label);
          this.filterVal.push(item.prop);
          if(item.label !== '良好以上人数占比') {
            this.sourceFirstChild.push(item.label);
            if(item.label !== "月份") {
              this.series.push({ type: "bar" });
            }
          }
        })
        props.data.forEach((item, index) => {
          // 最后一行合计无需统计出来
          if(index !== props.data.length-1) {
            // 存放空的二维数组
            this.sourceChildren.push([]);
            // 将一维数据逐个存放到数组中
            this.sourceChildren[index].push(
              item.title + '月', 
              item.assessmentNum, 
              item.gradeNumA, 
              item.gradeNumB,
              item.gradeNumC,
              item.gradeNumD,
              item.gradeNumE,
            );
          }
          let baseDetail = Object.assign({});
          this.columns.forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          });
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