<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search 
          :that="this" 
          @handleForm="handleForm"
          :isShowDeptName="isShowDeptName"
          :isShowYear1="isShowYear1"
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
          :text="(form.year1?form.year1 + '年':'') + (form.deptName?form.deptName:'') + '月度分数统计表'"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getAssessmentCrossRepList } from "@/api/report/assessmentCrossReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "AssessmentCrossReport",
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
        // isShowMonth1: true,
        isShowYear1: true,
        isShowEcharts: false,
        sourceChildren: [],
        sourceFirstChild: [],
        series: [],
        form: {
          deptId: "",
          deptName: "",
          year1: null,
          // month1: null,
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
            prop: "employeeName", 
            label: "姓名",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score1", 
            label: "1月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score2", 
            label: "2月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score3", 
            label: "3月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score4", 
            label: "4月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score5", 
            label: "5月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score6", 
            label: "6月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score7", 
            label: "7月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score8", 
            label: "8月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score9", 
            label: "9月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score10", 
            label: "10月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score11", 
            label: "11月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "score12", 
            label: "12月得分",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "averageScore", 
            label: "月平均分",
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
      fetchData: getAssessmentCrossRepList,
      handleForm(form) {
        this.form.deptId = form.deptId;
        this.form.deptName = form.deptName;
        this.form.year1 = form.year1;
      },
      handleEcharts() {
        this.isShowEcharts = !this.isShowEcharts;
      },
      transformProps(props) {
        // 柱状图数据变量初始化
        this.sourceChildren = [];
        this.sourceFirstChild = [""];
        this.series = [];
        // 处理导出excel
        this.filterVal = [];
        this.tHeader = [];
        this.rowDataList = [];
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", 
        "H1", "I1", "J1", "K1", "L1", "M1", "N1", "O1"];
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
                        (this.form.year1?this.form.year1 + '年':'') 
                        + '月度分数汇总表';
        this.columns.forEach(item => {
          if(item.label !== '序号') {
            this.tHeader.push(item.label);
            this.filterVal.push(item.prop);
            if(item.label !== '姓名' && item.label !== '部门') {
              this.series.push({ type: "bar" });
              this.sourceFirstChild.push(item.label);
            }
          }
        })
        // 方法一
        // const resScore = this.columns.slice(1).filter((item, index) => {
        //   if(item.prop.indexOf('score') !== -1) {
        //     return item.prop;
        //   }
        // })
        props.data.forEach((item, index) => {
          this.sourceChildren.push([]);
          this.columns.slice(2).forEach((iten, indey) => {
            this.sourceChildren[index].push(item[iten.prop]);
          })
          let baseDetail = Object.assign({});
          this.columns.slice(1).forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          })
          // baseDetail.deptName = item.deptName;
          // baseDetail.employeeName = item.employeeName;
          // baseDetail.averageScore = item.averageScore;
          // resScore.forEach((iten, indey) => {
          //   baseDetail[`score${indey + 1}`] = item[`score${indey + 1}`];
          // })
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