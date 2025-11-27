<template>
  <div>
    <transition name="slide" mode="out-in">
      <div>
        <div class="formBox topForm">
          <x-collapse-card title="人事统计报表" :default-visible="true">
            <el-form ref="form" :model="form" label-width="120px" size="small">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="部门" prop="deptIds">
                    <el-select 
                      v-model="toolForm.deptIds" 
                      @change="(e) => change(e, 'deptIds')"
                      multiple
                      clearable>
                      <el-option
                        :label="option.fullName"
                        :value="option.deptId"
                        v-for="(option, index) in selectData.deptNameList"
                        :key="index"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="员工状态" prop="employeeStatuses">
                    <el-select 
                      v-model="toolForm.employeeStatuses" 
                      multiple
                      @change="(e) => change(e, 'employeeStatuses')"
                      clearable>
                      <el-option :label="option.codeValue" :value="option.codeId"
                        v-for="(option,index) in selectData.employeeStatusList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="学历" prop="educations">
                    <el-select 
                      v-model="toolForm.educations" 
                      multiple
                      @change="(e) => change(e, 'educations')"
                      clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="(option,index) in selectData.educationList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="用工形式" prop="employmentModes">
                    <el-select 
                      v-model="toolForm.employmentModes" 
                      multiple
                      @change="(e) => change(e, 'employmentModes')"
                      clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="(option,index) in selectData.employmentModeList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="户籍性质" prop="stateByRegisterType">
                    <el-select v-model="form.stateByRegisterType" clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="(option,index) in selectData.registerTypeList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="司龄" prop="workYear">
                    <el-select v-model="form.workYear" clearable>
                      <el-option :label="option.label" :value="option.value"
                        v-for="option in workYearList" :key="option.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="年龄" prop="age">
                    <el-select v-model="form.age" clearable>
                      <el-option :label="option.label" :value="option.value"
                        v-for="option in ageList" :key="option.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="职称" prop="professional">
                    <el-select v-model="form.professional" clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="(option,index) in selectData.profList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="档案存放地" prop="archivePlace">
                    <el-input v-model="form.archivePlace" />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="结婚状态" prop="marryStatus">
                    <el-select v-model="form.marryStatus" clearable>
                      <el-option :label="option.codeValue" :value="option.codeValue"
                        v-for="(option,index) in selectData.marryStatusList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="计薪归属" prop="companyId">
                    <el-select v-model="form.companyId" clearable>
                      <el-option :label="option.companyName" :value="option.companyId"
                        v-for="(option,index) in selectData.companyIdList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="24" style="text-align: right">
                  <el-button @click="getData" type="primary" size="small"
                    >搜索</el-button
                  >
                  <el-button @click="resetForm" type="defalut" size="small"
                    >清除</el-button
                  >
                </el-col>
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
          :axis-label="axisLabel"
          text="人事统计报表柱状图"
          :series="series"
        />
      </div>
    </transition>
  </div>
</template>
<script>
  import { getStatementRepList } from "@/api/report/statementReport";
  import Search from "../components/search";
  import { getCustomExcelStyle } from "@/utils/exportFile";
  import { getCompanyNameList } from '@/api/hr/hrCompanyController';
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  import { getDeptNameList } from "@/api/hr/hrDepartmentController";

  export default {
    name: "StatementReport",
    components: {
      Search
    },
    data() {
      return {
        workYearList: [
          { label: "不满一年", value: "1" },
          { label: "1-3年", value: "2" },
          { label: "3-5年", value: "3" },
          { label: "5-10年", value: "4" },
          { label: "10年以上", value: "5" },
        ],
        ageList: [
          { label: "28岁以下", value: "1" },
          { label: "28-35岁", value: "2" },
          { label: "35-45岁", value: "3" },
          { label: "45-55岁", value: "4" },
          { label: "55岁以上", value: "5" },
        ],
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, defalut: () => [] }, //部门名称
            employeeStatusList: { type: Array, defalut: () => ([]) }, //员工状态
            educationList: { type: Array, defalut: () => ([]) }, //学历
            registerTypeList: { type: Array, defalut: () => ([]) }, //户籍性质
            profList: { type: Array, defalut: () => ([]) }, //职称
            employmentModeList: { type: Array, defalut: () => ([]) }, //用工形式
            marryStatusList: { type: Array, defalut: () => ([]) }, //婚姻状态
            companyIdList: { type: Array, defalut: () => ([]) }, //婚姻状态
          }),
        },
        tHeaderStyle: [],
        // 处理静态列样式
        staticColumnsFunc: () => {},
        // excel表格自定义样式
        textStyle: [],
        isSettingFirst: false,
        // 柱状图展示布尔值
        isShowEcharts: false,
        toolForm: {
          deptIds: [],
          employeestatuses: [],
          employmentModes: [],
          educations: [],
        },
        form: {
          deptIds: "",
          deptName: "",
          employeeStatuses: "",
          // employeeStatus: "",
          educations: "",
          politicalStatus: "",
          registerType: "",
          workYear: "",
          age: "",
          professional: "",
          archivePlace: "",
          employmentModes: "",
          marryStatus: "",
          companyId: ""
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
            prop: "stateByMan",
            label: "男",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByWoman",
            label: "女",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByEducation",
            label: "学历",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByPartyMember",
            label: "党员人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByLeagueMember",
            label: "团员人数",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByRegisterType",
            label: "户籍性质",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByWorkYear",
            label: "司龄",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByAge",
            label: "年龄",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByProfessional",
            label: "职称",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByArchivePlace",
            label: "档案存放地",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByEmploymentMode",
            label: "用工方式",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateByMarryStatus",
            label: "婚姻状态",
            minWidth: "80",
            align: "center",
          },
          {
            prop: "stateNum",
            label: "员工状态",
            minWidth: "80",
            align: "center"
          }
        ],
        rowDataList: [],
        tHeader: [],
        filterVal: [],
        filename: "",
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
      fetchData: getStatementRepList,
      getData() {
        this.$refs.tableCard.query();
      },
      change(e, field) {
        this.form[field] = e.join(",");
        // this.selectData.deptNameList.forEach(item => {
        //   if(item.deptId === e) {
        //     this.form.deptName = item.deptName;
        //   }
        // })
      },
      handleForm(form) {
        // this.form.education = form.education;
        // this.form.employeeStatus = form.employeeStatus;
        // this.form.deptId = form.deptId;
        // this.form.deptName = form.deptName;
        for(let key in this.form) {
          this.form[key] = form[key];
        }
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      handleEcharts() {
        this.isShowEcharts = !this.isShowEcharts;
      },
      transformProps(props) {
        this.sourceFirstChild = [];
        this.sourceChildren = [];
        this.series = [];
        // 处理导出excel
        this.filterVal = [];
        this.tHeader = [];
        this.rowDataList = [];
        this.tHeaderStyle = ["A1", "B1", "C1", 
        "D1", "E1", "F1", "G1", "H1", "I1", "J1", "K1", "L1", "M1", "N1"];
        this.staticColumnsFunc = (key) => {
          let reg = /^[A-Z][0-9]+$/;
          return (
            key.indexOf('A') > -1 && reg.test(key)
            || key.indexOf('B') > -1 && reg.test(key)
          );
        }
        this.isSettingFirst = false;
        getCustomExcelStyle(this);
        this.filename = (this.form.deptName?this.form.deptName:'') + '人事统计报表';
        this.columns.forEach(item => {
          if(item.label !== '序号') {
            this.filterVal.push(item.prop);
            this.tHeader.push(item.label);
            this.sourceFirstChild.push(item.label);
            if(item.label !== '部门名称') {
              this.series.push({ type: "bar" });
            }
          }
        });
        props.data.forEach((item, index) => {
          // 最后一行合计无需统计出来
          if(index !== props.data.length-1) {
            // 存放空的二维数组
            this.sourceChildren.push([]);
            // 将一维数据逐个存放到数组中
            this.sourceChildren[index].push(
              item.deptName,
              item.stateByMan,
              item.stateByWoman,
              item.stateByEducation,
              item.stateByPartyMember,
              item.stateByLeagueMember,
              item.stateNum,
            );
          }
          let baseDetail = Object.assign({});
          this.columns.slice(1).forEach(iten => {
            baseDetail[iten.prop] = item[iten.prop];
          });
          this.rowDataList.push(baseDetail);
        });
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
          selectApi.getStandardCode({
            codeName: 'employeeStatus'
          }),
          selectApi.getStandardCode({
            codeName: 'education'
          }),
          selectApi.getStandardCode({
            codeName: 'registerType'
          }),
          selectApi.getStandardCode({
            codeName: 'professional',
          }),
          selectApi.getStandardCode({
            codeName: 'employmentMode'
          }),
          selectApi.getStandardCode({
            codeName: 'marryStatus'
          }),
          getCompanyNameList({})
        ]);
        this.selectData = {
          deptNameList: results[0].data,
          employeeStatusList: [{codeId: "0", codeValue: "在职"}, ...results[1].data],
          educationList: results[2].data,
          registerTypeList: results[3].data,
          profList: results[4].data,
          employmentModeList: results[5].data,
          marryStatusList: results[6].data,
          companyIdList: results[7].data,
        };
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
