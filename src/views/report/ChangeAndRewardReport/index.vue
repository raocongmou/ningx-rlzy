<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search
          v-if="activeName === 'statistics'"
          :that="this"
          @handleForm="handleForm"
          isShowDeptName
          isShowYear1
          isShowMonth1
          isShowEmployeeName
        />
        <search
          v-else
          :that="this"
          @handleForm="handleForm"
          isShowDeptName
          isShowEmployeeName
          isShowYear1
          isShowMonth1
        />
        <el-tabs v-model="activeName" @tab-click="handleClick" type="card">
          <el-tab-pane name="statistics" label="奖惩统计" :lazy="true">
            <table-card
              ref="tableCard"
              class="x-table-card--normal"
              border
              stripe
              size="small"
              :extraParam="statisticsForm"
              btnGroup="refresh,ExportExcel,Echarts"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              :columns="statisticsCols"
              :getList="fetchData"
              @transformProps="transformProps"
              @handleEcharts="handleEcharts"
              itemName="rewardList"
              :textStyle="textStyle"
              :tHeaderStyle="tHeaderStyle"
              :isSettingFirst="isSettingFirst"
              :rowDataList="rowDataList1"
              :tHeader="tHeader1"
              :filterVal="filterVal1"
              :filename="filename1"
              :staticColumnsFunc="staticColumnsFunc"
            />
          </el-tab-pane>
          <el-tab-pane name="reasons" label="变动统计" :lazy="true">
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
              :columns="reasonsCols"
              :getList="fetchData"
              @transformProps="transformReasons"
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
              itemName="changeList"
            />
              <!-- :lastMergeStyle="lastMergeStyle" -->
              <!-- :multiHeader="multiHeader" -->
          </el-tab-pane>
        </el-tabs>
        <!-- <echarts
          v-if="isShowEcharts"
          :source-first-child="sourceFirstChild"
          :source-children="sourceChildren"
          :axis-label="axisLabel"
          text="人事统计报表柱状图"
          :series="series"
        /> -->
      </div>
    </transition>
  </div>
</template>
<script>
  import { changeAndRewardReport } from "@/api/report/changeRewardReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";
  import * as selectApi from '@/api/hr/hrStandardCodeController';

  export default {
    name: "ChangeAndRewardReport",
    components: {
      Search
    },
    data() {
      return {
        // 处理表头文本居中样式收集数据
        tHeaderStyle: [],
        // 处理静态列样式
        staticColumnsFunc: () => {},
        // excel表格自定义样式
        textStyle: [],
        employeeStatusList: [],
        isSettingFirst: false,
        activeName: "statistics",
        isShowDeptName: true,
        isShowYear1: true,
        isShowMonth1: true,
        isShowEmployeeName: true,
        // 柱状图展示布尔值
        isShowEcharts: false,
        statisticsForm: {
          employeeName: "",
          deptId: "",
          // rewardDate: ""
          year1: null,
          month1: null
        },
        form: {
          employeeName: "",
          deptId: "",
          year1: null,
          month1: null
        },
        statisticsCols: [
          {
            type: "index",
            label: "序号",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "rewardDate",
            label: "奖惩日期",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "rewardFlag",
            label: "奖惩状态",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "description",
            label: "奖惩内容",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "reason",
            label: "奖惩原因",
            minWidth: "80",
            align: "center",
          },
        ],
        reasonsCols: [
          {
            type: "index",
            label: "序号",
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
            prop: "docDate",
            label: "变动日期",
            minWidth: "80",
            align: "center",
            formatter: "formatDate",
          },
          {
            prop: "deptName",
            label: "调整前部门",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "companyName",
            label: "调整前计薪归属",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "post",
            label: "调整前岗位",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "hireDate",
            label: "调整前入职时间",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "newDeptName",
            label: "调整后部门",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "newCompanyName",
            label: "调整后计薪归属",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "newPost",
            label: "调整后岗位",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "newHireDate",
            label: "调整后入职时间",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "employeeStatus",
            label: "调整前员工状态",
            minWidth: "100",
            align: "center",
            formatter: (row) => {
              const employeeStatusList = this.employeeStatusList?
              this.employeeStatusList:[];
              employeeStatusList.forEach(item => {
                if(Number(item.codeId) == row.employeeStatus) {
                  row.employeeStatus = item.codeValue;
                }
              });
              return row.employeeStatus;
            }
          },
          {
            prop: "newEmployeeStatus",
            label: "调整后员工状态",
            minWidth: "100",
            align: "center",
            formatter: (row, col, cellVal) => {
              const employeeStatusList = this.employeeStatusList?
              this.employeeStatusList:[];
              employeeStatusList.forEach(item => {
                if(Number(item.codeId) == row.newEmployeeStatus) {
                  row.newEmployeeStatus = item.codeValue;
                }
              });
              console.log("row.newEmployeeStatus", row.newEmployeeStatus);
              return row.newEmployeeStatus;
            }
          },
        ],
        rowDataList: [],
        tHeader: [],
        filterVal: [],
        filename: "",
        rowDataList1: [],
        tHeader1: [],
        filterVal1: [],
        filename1: "",
        // 柱状统计图
        sourceFirstChild: [],
        sourceChildren: [],
        axisLabel: {
          interval: 0,
          rotate: 40
        },
        series: []
      };
    },
    created() {
      this.getSelectData();
    },
    methods: {
      getSelectData() {
        selectApi.getStandardCode({
          codeName: 'employeeStatus'
        }).then(({data}) => {
          this.employeeStatusList.push(...data)
        })
      },
      fetchData: changeAndRewardReport,
      handleClick({name}) {
        this.activeName = name;
      },
      handleForm(form) {
        if(this.activeName === "statistics") {
          for(let key in this.statisticsForm) {
            this.statisticsForm[key] = form[key];
          }
        }
        for(let key in this.form) {
          this.form[key] = form[key];
        }
      },
      handleEcharts() {
        this.isShowEcharts = !this.isShowEcharts;
      },
      transformReasons({ data: { changeList }}) {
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
        this.filterVal = [];
        // this.filterVal = ["order"];
        this.tHeader = [];
        // this.multiHeader = [];
        this.rowDataList = [];
        this.filename = '人员奖惩变动报表';
        this.reasonsCols.forEach(item => {
          // this.multiHeader.push(item.label);
          if(item.label !== '序号') {
            this.filterVal.push(item.prop);
            this.tHeader.push(item.label);
          }
        });
        changeList.forEach((item, index) => {
          let baseDetail = Object.assign({});
          // baseDetail.order = index + 1;
          this.reasonsCols.slice(1).forEach(iten => {
            if(iten.prop === "docDate") {
              baseDetail[iten.prop] = item[iten.prop].substr(0, 10);
              // baseDetail[iten.prop] = dateFormat(item[iten.prop], "yyyy-MM-dd");
            } else {
              baseDetail[iten.prop] = item[iten.prop];
            }
          });
          this.rowDataList.push(baseDetail);
        });
      },
      transformProps({data: { rewardList}}) {
        // this.sourceFirstChild = [];
        // this.sourceChildren = [];
        // this.series = [];
        // // 处理导出excel
        this.filterVal1 = [];
        this.tHeader1 = [];
        this.rowDataList1 = [];
        this.tHeaderStyle = [];
        this.textStyle = [];
        this.staticColumnsFunc = () => {};
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1"];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.isSettingFirst = false;
        getCustomExcelStyle(this);
        this.filename1 = '奖惩统计表';
        this.statisticsCols.forEach(item => {
          
          if(item.label !== '序号') {
            this.tHeader1.push(item.label);
            this.filterVal1.push(item.prop);
            // this.sourceFirstChild.push(item.label);
            // if(item.label !== '部门名称') {
            //   this.series.push({ type: "bar" });
            // }
          }
        });
        rewardList.forEach((item, index) => {
          // 最后一行合计无需统计出来
          // if(index !== props.data.length-1) {
          //   // 存放空的二维数组
          //   this.sourceChildren.push([]);
          //   // 将一维数据逐个存放到数组中
          //   this.sourceChildren[index].push(
          //     item.deptName,
          //     item.stateByMan,
          //     item.stateByWoman,
          //     item.stateByEducation,
          //     item.stateByPartyMember,
          //     item.stateByLeagueMember,
          //     item.stateNum,
          //   );
          // }
          let baseDetail = Object.assign({});
          // baseDetail.order = index + 1;
          this.statisticsCols.slice(1).forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          });
          this.rowDataList1.push(baseDetail);
        });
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
::v-deep {
  .el-tabs--card > .el-tabs__header {
    border-bottom: none;
  }
  .el-tabs__header {
    margin: 0px;
  }
  /* tab选项卡 */
  .el-tabs--card>.el-tabs__header .el-tabs__item {
      border-bottom: none;
      border-left: none;
    }

    .el-tabs__item.is-active {
      color: #fff;
      font-weight: 700;
      font-size: 18px;
      background-color: #409eff;
    }

    .el-tabs__item {
      color: #000;
      font-weight: 700;
      font-size: 16px;
      background-color: #fff;
    }
}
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
