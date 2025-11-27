<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <search 
          :that="this" 
          @handleForm="handleForm"
          isShowEmployeeName
          isShowDeptName
          isShowYear1
          isShowMonth1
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
  import { getContractRepList } from "@/api/report/contractReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";

  export default {
    name: "ContractReport",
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
        isShowYear1: true,
        isShowMonth1: true,
        form: {
          deptId: "",
          deptName: "",
          employeeName: "",
          year1: null,
          month1: null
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
            label: "部门名称",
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
            prop: "contractStartDate", 
            label: "合同开始日",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "contractEndDate", 
            label: "合同结束日",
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
      fetchData: getContractRepList,
      handleForm(form) {
        // this.form.employeeName = form.employeeName;
        // this.form.deptId = form.deptId;
        // this.form.deptName = form.deptName;
        for(let key in this.form) {
          this.form[key] = form[key];
        }
      },
      transformProps(props) {
        this.tHeader = [];
        this.rowDataList = [];
        this.filterVal = [];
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
        // 处理导出excel
        this.filename = (this.form.deptName?this.form.deptName:'') + 
                        (this.form.employeeName?this.form.employeeName:'')
                        + '合同续约报表';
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