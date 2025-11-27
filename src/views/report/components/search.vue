<template>
  <div class="formBox topForm">
    <x-collapse-card title="查询" :default-visible="true">
      <el-form ref="form" :model="forms" label-width="120px" size="small">
        <el-row :gutter="20">
          <el-col :span="6" v-if="isShowDeptName">
            <el-form-item label="部门" prop="deptId">
              <el-select v-model="forms.deptId" @change="deptNameChange" clearable>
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
          <el-col :span="6" v-if="isShowEmployeeName">
            <el-form-item label="姓名" prop="employeeName">
              <el-input v-model="forms.employeeName" />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowYear1">
            <el-form-item label="年份" prop="year1">
              <el-input v-model="forms.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowadjustMonth"> 
            <el-form-item label="调薪月份" prop="adjustMonth">
              <el-input v-model="forms.adjustMonth" />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowMonth1">
            <el-form-item label="月份" prop="month1">
              <el-input v-model="forms.month1" />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowEmployeeStatus">
            <el-form-item label="员工状态" prop="employeeStatus">
              <el-select v-model="forms.employeeStatus" clearable>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.employeeStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowEducation">
            <el-form-item label="学历" prop="education">
              <el-select v-model="forms.education" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.educationList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowRegisterType">
            <el-form-item label="户籍性质" prop="stateByRegisterType">
              <el-select v-model="forms.stateByRegisterType" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.registerTypeList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowWorkYear">
            <el-form-item label="司龄" prop="workYear">
              <el-select v-model="forms.workYear" clearable>
                <el-option :label="option.label" :value="option.value"
                  v-for="option in workYearList" :key="option.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowAge">
            <el-form-item label="年龄" prop="age">
              <el-select v-model="forms.age" clearable>
                <el-option :label="option.label" :value="option.value"
                  v-for="option in ageList" :key="option.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowProfessional">
            <el-form-item label="职称" prop="professional">
              <el-select v-model="forms.professional" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.profList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowArchivePlace">
            <el-form-item label="档案存放地" prop="archivePlace">
              <el-input v-model="forms.archivePlace" />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowEmploymentMode">
            <el-form-item label="用工形式" prop="employmentMode">
              <el-select v-model="forms.employmentMode" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.employmentModeList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowMarryStatus">
            <el-form-item label="结婚状态" prop="marryStatus">
              <el-select v-model="forms.marryStatus" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.marryStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowRewardDate">
            <el-form-item label="奖惩日期">
              <el-date-picker 
                type="date"
                v-model="forms.rewardDate"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="isShowCompanyId">
            <el-form-item label="计薪归属" prop="companyId">
              <el-select v-model="forms.companyId" clearable>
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
</template>

<script>
  import { getDeptNameList } from "@/api/hr/hrDepartmentController";
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  import { getCompanyNameList } from '@/api/hr/hrCompanyController';
  export default {
    name: "Search",
    props: {
      that: {
        type: Object,
        defalut: () => ({})
      },
      isShowEmployeeName: {
        type: Boolean,
        defalut: false
      },
      isShowDeptName: {
        type: Boolean,
        defalut: false
      },
      isShowYear1: {
        type: Boolean,
        defalut: false
      },
      isShowMonth1: {
        type: Boolean,
        defalut: false
      },
      isShowadjustMonth: {
        type: Boolean,
        defalut: false
      },
      isShowEmployeeStatus: {
        type: Boolean,
        defalut: false
      },
      isShowEducation: {
        type: Boolean,
        defalut: false
      },
      isShowRegisterType: {
        type: Boolean,
        defalut: false
      },
      isShowWorkYear: {
        type: Boolean,
        defalut: false
      },
      isShowAge: {
        type: Boolean,
        defalut: false
      },
      isShowProfessional: {
        type: Boolean,
        defalut: false
      },
      isShowArchivePlace: {
        type: Boolean,
        defalut: false
      },
      isShowEmploymentMode: {
        type: Boolean,
        defalut: false
      },
      isShowMarryStatus: {
        type: Boolean,
        defalut: false
      },
      isShowRewardDate: {
        type: Boolean,
        defalut: false
      },
      isShowCompanyId: {
        type: Boolean,
        defalut: false
      },
      // form: {
      //   type: Object,
      //   defalut: () => ({
      //     deptId: "",
      //     deptName: "",
      //     employeeName: "",
      //     year1: null,
      //     month1: null,
      //     adjustMonth: null,
      //     employeeStatus: "",
      //     education: ""
      //   })
      // }
    },
    data() {
      return {
        workYearList: [
          { label: "1-3年", value: "1" },
          { label: "3-5年", value: "2" },
          { label: "5-10年", value: "3" },
          { label: "10年以上", value: "4" },
        ],
        ageList: [
          { label: "28岁以下", value: "1" },
          { label: "28-35岁", value: "2" },
          { label: "35-45岁", value: "3" },
          { label: "45-55岁", value: "4" },
          { label: "55岁以上", value: "5" },
        ],
        // forms: this.form,
        forms: {
          deptId: "",
          deptName: "",
          employeeName: "",
          year1: null,
          month1: null,
          adjustMonth: null,
          employeeStatus: "",
          education: "",
          registerType: "",
          workYear: null,
          age: null,
          professional: "",
          archivePlace: "",
          employmentMode: "",
          marryStatus: "",
          rewardDate: "",
          companyId: ""
        },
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
      }
    },
    created() {
      this.getSelectData();
    },
    methods: {
      getData() {
        this.$emit("handleForm", this.forms)
        this.that.$refs.tableCard.query();
      },
      resetForm() {
        this.$refs.form.resetFields();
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
      deptNameChange(e) {
        this.selectData.deptNameList.forEach(item => {
          if(item.deptId === e) {
            this.forms.deptName = item.deptName;
          }
        })
      }
    }
  }
</script>