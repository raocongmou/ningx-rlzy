<template>
  <div>
    <div class="formBox topForm infoPage" v-if="userInfoVisible">
      <div class="formBox-title">
        <span>{{infoTitle}}-员工</span>
        <div>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName">
              <el-input :maxlength="20" v-model="infoForm.employeeName" placeholder="请输入员工姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门名称" prop="deptId">
              <el-select v-model="infoForm.deptId" @change="deptChange" :disabled="infoType !== 'Add'">
                <el-option :label="option.deptName" :value="option.deptId"
                  v-for="(option,index) in selectData.deptNameList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="员工编码" prop="employeeCode">
              <el-input :maxlength="20" v-model="infoForm.employeeCode" placeholder="请输入员工编码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="性别" prop="gender">
              <el-radio @change="changeSex" v-model="infoForm.gender" label="M">男</el-radio>
              <el-radio @change="changeSex" v-model="infoForm.gender" label="F">女</el-radio>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="身份证号" prop="idNumber">
              <el-input type="text" v-model="infoForm.idNumber" placeholder="请输入身份证号" @change="idNumChange"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="员工状态" prop="employeeStatus">
              <el-select v-model="infoForm.employeeStatus" clearable>
                <el-option :label="option.codeValue" :value="index+1"
                  v-for="(option,index) in selectData.employeeStatusList" :key="index+1">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="薪酬模式" prop="salaryType">
              <el-select v-model="infoForm.salaryType" clearable>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.salaryList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="岗位类型" prop="postType">
              <el-select v-model="infoForm.postType" clearable>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.postTypeList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-select v-model="infoForm.post" clearable filterable>
                <el-option 
                  :label="option.postName" 
                  :value="option.postName" 
                  v-for="option in selectData.postList" 
                  :key="option.postId">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="职级" prop="grade">
              <el-select v-model="infoForm.grade" clearable>
                <el-option :label="option.codeValue" :value="option.codeId" v-for="(option,index) in selectData.gradeList"
                  :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="工资标准" prop="salaryStandard">
              <el-select v-model="infoForm.salaryStandard" clearable>
                <el-option :label="option.salaryStandardName" :value="option.salaryStandardName" v-for="(option,index) in salaryStandardList"
                  :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="学历" prop="education">
              <el-input type="text" v-model="infoForm.education" placeholder="请输入学历" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="学历获取方式" prop="fullTime">
              <el-input type="text" v-model="infoForm.fullTime" placeholder="请输入学历获取方式" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="毕业学校" prop="graduateInstitution">
              <el-input type="text" v-model="infoForm.graduateInstitution" placeholder="请输入毕业学校" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="专业" prop="specialty">
              <el-input type="text" v-model="infoForm.specialty" placeholder="请输入专业" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="职称" prop="professional">
              <el-select v-model="infoForm.professional" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.profList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="用工方式" prop="employmentMode">
              <el-select 
                ref="employeementModeRef" 
                v-model="infoForm.employmentMode" 
                @change="changeToValidTo" 
                clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.employmentModeList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="入职日期" prop="hireDate">
              <el-date-picker v-model="infoForm.hireDate" type="date" placeholder="选择日期时间" value-format="yyyy-MM-dd"
                @change="hireDateChange">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="试用期天数" prop="trialDay">
              <el-input type="text" placeholder="请输入试用期天数" v-model="infoForm.trialDay"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="司龄" prop="workYear">
              <el-input type="text" placeholder="请输入司龄" v-model="infoForm.workYear"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="计薪归属" prop="companyId">
              <el-select v-model="infoForm.companyId" :disabled="infoType !== 'Add'" clearable>
                <el-option :label="option.companyName" :value="option.companyId"
                  v-for="option in selectData.companyNameList" :key="option.companyId">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="出生日期" prop="birthDate">
              <el-date-picker v-model="infoForm.birthDate" type="date" placeholder="选择日期时间" value-format="yyyy-MM-dd">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="年龄" prop="age">
              <el-input :maxlength="20" v-model="infoForm.age" placeholder="请输入年龄"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="婚姻状态" prop="marryStatus">
              <el-select v-model="infoForm.marryStatus" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.marryStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="档案存放地" prop="archivePlace">
              <el-input v-model="infoForm.archivePlace" type="text" placeholder="请输入档案存放地"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="政治面貌" prop="politicalStatus">
              <el-select v-model="infoForm.politicalStatus" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.politicalStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="民族" prop="nation">
              <el-input type="text" placeholder="请输入民族" v-model="infoForm.nation"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="户籍性质" prop="registerType">
              <el-select v-model="infoForm.registerType" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="(option,index) in selectData.registerTypeList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="籍贯" prop="birthPlace">
              <el-input v-model="infoForm.birthPlace" type="text" placeholder="请输入籍贯"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="户籍地址" prop="registerPlace">
              <el-input v-model="infoForm.registerPlace" type="text" placeholder="请输入户籍地址"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="家庭地址" prop="homeAddress">
              <el-input type="text" v-model="infoForm.homeAddress" placeholder="请输入家庭地址"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="邮箱" prop="email">
              <el-input type="text" placeholder="请输入邮箱地址" v-model="infoForm.email"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="手机号码" prop="phone">
              <el-input type="text" placeholder="请输入手机号码" v-model="infoForm.phone" @change="phoneChange"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同开始日期" prop="validFrom">
              <el-date-picker 
                :disabled="infoType !== 'Add'" 
                v-model="infoForm.validFrom" 
                type="date" 
                placeholder="选择日期时间" 
                value-format="yyyy-MM-dd"
                @change="validFromChange">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同结束日期" prop="validTo">
              <el-date-picker 
                v-if="infoType === 'Add'"
                v-model="infoForm.validTo"
                type="date" 
                value-format="yyyy-MM-dd"
                placeholder="选择日期时间"
              />
              <el-date-picker
                v-else
                :disabled="infoType !== 'Add'" 
                :value="getValidTo" 
                type="date" 
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="离职日期" prop="leaveDate">
              <el-date-picker v-model="infoForm.leaveDate" type="date" placeholder="选择日期时间" value-format="yyyy-MM-dd">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="6">
            <el-form-item label="假期类型" prop="leaveType">
              <el-select v-model="infoForm.leaveType" clearable>
                <el-option :label="option.codeValue" :value="option.codeValue"
                  v-for="option in selectData.leaveTypeList" :key="option.codeValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="infoForm.remark" type="text" placeholder="请输入备注"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="录入人" prop="createName">
              <el-input :maxlength="20" v-model="infoForm.createName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="录入日期" prop="createTime">
              <el-date-picker v-model="infoForm.createTime" type="date" disabled placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="更新时间" prop="updateTime">
              <el-date-picker v-model="infoForm.updateTime" type="date" disabled placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="infoType !== 'Add'">
            <el-form-item label="更新人" prop="updateName">
              <el-input type="text" disabled placeholder="请输入更新人" v-model="infoForm.updateName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <transition name="slide" mode="out-in">
      <el-tabs v-model="activeName" @tab-click="handleClick" type="card">
        <el-tab-pane name="salaryRcd" label="调薪记录" :lazy="true">
          <salary-employee 
            :parentEmployeeId="parentEmployeeId" 
            :parentInfoType="parentInfoType"
            ref="salaryRef"
          />
        </el-tab-pane>
        <el-tab-pane name="contractRcd" label="合同记录" :lazy="true"> 
          <contract-employee 
            :parentEmployeeId="parentEmployeeId" 
            :parentInfoType="parentInfoType"
            :employeeIdSun="employeeIdSun"
            :grandpa="infoForm"
            @changeValidDate="changeValidDate"
            ref="contractRef"
          />
            <!-- :grandpa="parentInfoForm" -->
        </el-tab-pane>
        <el-tab-pane name="rewardAndPunishRcd" label="奖惩记录" :lazy="true">
          <reward-employee 
            :parentEmployeeId="parentEmployeeId" 
            :parentInfoType="parentInfoType"
            :grandpa="parentInfoForm"
            ref="rewardAndPunishRef"
          />
        </el-tab-pane>
        <el-tab-pane name="changeRcd" label="变动记录" :lazy="true">
          <change-employee 
            :parentEmployeeId="parentEmployeeId" 
            :parentInfoType="parentInfoType"
            :grandpa="parentInfoForm"
            :paramsProps="paramsProps"
            @changeNewValues="changeNewValues"
            ref="changeRef"
          />
        </el-tab-pane>
        <el-tab-pane name="attendanceManagement" label="请假记录" :lazy="true">
          <attendance-employee 
            ref="attendanceManagementRef"
            :parentEmployeeId="parentEmployeeId" 
            :grandpa="parentInfoForm"
          />
        </el-tab-pane>
      </el-tabs>
    </transition>
  </div>
</template>
<script>
  import * as api_hr from '@/api/hr/hrEmployeeController'
  import localDataSource from './localDataSource'
  import { objectFill } from "@/utils/commonFn"
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { getSalaryStandardLists } from "@/api/hr/hrSalaryStandardController"
  import { getDeptNameList, getDepartmentList } from '@/api/hr/hrDepartmentController'
  import { getCompanyNameList } from '@/api/hr/hrCompanyController'
  import { mapGetters } from 'vuex'
  // 引入用户输入手机或邮箱、身份证等严格验证正则
  import { validatMobile } from '@/utils/validate'
  import { getTime } from '@/utils/getCurrentTime'
  import { dateFormat, calcDate } from '@/utils'
  import { getPostName } from '@/api/hr/hrPostController'
  import SalaryEmployee from './salaryDetail'
  import ContractEmployee from './contractDetail'
  import RewardEmployee from './rewardDetail'
  import ChangeEmployee from './changeDetail'
  import AttendanceEmployee from './holidayDetail'

  const inputNoEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  // const selectNoEmpty = { type:"array",required: true, message: '此项不能为空', trigger: 'change' }
  export default {
    name: 'UserInfo',
    components: {
      SalaryEmployee,
      ContractEmployee,
      ChangeEmployee,
      RewardEmployee,
      AttendanceEmployee
    },
    props: {
      employeeIdSon: {
        type: String,
        default: ''
      },
      parentInfoForm: {
        type: Object,
        defalut: () => ({})
      },
      oid: {
        type: String,
        default: ''
      },
      optype: {
        type: String,
        default: 'add'
      },
      parentSalaryType: {
        type: String,
        default: ""
      }
    },
    data() {
      // 获取当前时间
      const curTime = getTime();
      // 手机号严格验证
      var mobilValid = (rule, value, cb) => {
        // 手机号
        const mobile = /^((1[3|4|5|7|8][0-9]{1})+\d{8})$/;
        if (mobile.test(value)) {
          return cb();
        }
        cb(new Error('请输入正确的手机号!'));
      };
      // 身份证严格验证
      var identityCardValid = (rule, value, cb) => {
        // 身份证正则
        const identityCard = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/;
        if (identityCard.test(value)) {
          return cb();
        }
        cb(new Error('请输入合法的身份证!'));
      };
      return {
        paramsProps: {
          deptName: "",
          deptId: "",
          deptCode: "",
          companyId: "",
          companyName: "",
          hireDate: "",
          post: "",
        },
        activeName: "salaryRcd",
        // activeName: "contractRcd",
        parentEmployeeId: "",
        parentInfoType: "",
        userInfoVisible: true,
        pre: "",
        res: [],
        res1: [],
        res2: [],
        //岗位
        res3: [],
        res4: [],
        res5: [],
        gender: "M",
        salaryStandardList: [],
        localDataSource: localDataSource,
        inputNoEmpty,
        // selectNoEmpty,
        // 选项框select
        selectData: { 
          type: Object,
          defalut: () => ({
            profList: { type: Array, default: () => ([]) }, //职称
            salaryList: { type: Array, default: () => ([]) }, //薪酬模式
            deptNameList: { type: Array, defalut: () => ([]) }, //部门名称
            companyNameList: { type: Array, defalut: () => ([]) }, //公司名称
            employmentModeList: { type: Array, defalut: () => ([]) }, //用工形式
            // titleList: { type: Array, defalut: () => ([]) }, //职务
            employeeStatusList: { type: Array, defalut: () => ([]) }, //员工状态
            salaryLevelList: { type: Array, defalut: () => ([]) }, //薪等
            salaryScaleList: { type: Array, defalut: () => ([]) }, //薪档
            registerTypeList: { type: Array, defalut: () => ([]) }, //籍贯性质
            marryStatusList: { type: Array, defalut: () => ([]) }, //婚姻状态
            politicalStatusList: { type: Array, defalut: () => ([]) }, //政治面貌
            gradeList: { type: Array, defalut: () => ([]) }, //职级
            postList: { type: Array, defalut: () => ([]) }, //岗位
            postTypeList: { type: Array, defalut: () => ([]) }, //岗位类型
            leaveTypeList: { type: Array, defalut: () => ([]) }, //假期类型
          })
        },
        infoForm: {
          // 宁兴字段
          // 用户管理
          salaryStandard: "",//工资标准
          employeeCode: "",//1业务员编码
          employeeName: "",//2业务员名称
          nickName: "",//3昵称
          englishName: "",//4英文名称
          createBy: "",//5创建人
          createName: "",//5创建人
          createTime: "",//6创建时间
          gender: "",//7性别
          professional: "",//8职称
          title: "",//9职务
          postType: "",//10岗位
          grade: "",//11职级
          salaryLevel: "",//12薪等
          salaryScale: "",//13薪档
          salaryType: "",//14薪酬模式
          employeeStatus: "",//15员工状态
          hireDate: "",//16入职日期
          leaveDate: "",//17离职日期
          deptId: "",//18部门
          employeeId: null,//19员工编码
          deptName: "",//20部门名称
          birthDate: "",//21出生日期
          birthPlace: "",//22出生地
          companyId: "",//23公司编号
          idNumber: "",//24身份证
          homeAddress: "",//25家庭住址
          healthStatus: "",//26健康状态
          marryStatus: "",//27婚姻状态
          politicalStatus: "",//28政治面貌
          nation: "",//29民族
          email: "",//30邮箱
          phone: "",//31手机
          post: "",//32岗位
          age: null,//年龄
          validFrom: "",//33现劳动合同开始日期
          validTo: "",//34现劳动合同结束日期
          leadDay: "",//35预警提前天数
          updateBy: "",//36更新人
          updateName: "",//36更新人
          updateTime: "",//37更新时间
          fromDate: "",//38从
          toDate: "",//39至
          oid: "",//40虚拟id(用来删除或查询的row id)
          employmentMode: "",//41用工方式
          // 空字符串
          birthYear: "",//42属相
          starSign: "",//43星座
          registerType: "",//44户藉性质
          registerPlace: "",//45户藉地址
          postRate: "",//46岗位系数
          education: "",//47学历
          graduateInstitution: "",//48毕业院校
          fullTime: "",//49学历取得方式
          specialty: "",//50专业
          workDate: "",//51初始工作日期
          firstContractStartDate: "",//52初签合同开始日期
          firstContractEndDate: "",//53初签合同结束日期
          lastContractStartDate: "",//54续签合同开始日期
          lastContractEndDate: "",//55续签合同结束日期
          contractNo: "",//56合同号
          serviceDate: "",//57核算司龄入职日期
          confirmationDate: "",//58转正日期
          postDate: "",//59担任现职开始日期
          insurancePlace: "",//60社保单位
          fundPlace: "",//61公积金单位
          archivePlace: "",//62档案存放地
          partyPlace: "",//63党工组织关系
          reason: "",//64奖惩记录
          remark: "",//65备注
          companyName: "",//66公司名称
          trialDay: null,//试用期天数
          workYear: null,//司龄
          type1: "",
          manager: "",
          // leaveType: "",//假期类型
        },
        // 合同日期开始
        validFromRes: null,
        infoType: this.optype,
        employeeIdSun: "",
        rules: {
          employeeCode: [inputNoEmpty],
          employeeName: [inputNoEmpty],
          idNumber: [inputNoEmpty, { validator: identityCardValid, trigger: "blur" }],
          // phone: [inputNoEmpty, { validator: mobilValid, trigger: "blur" }],
          nickName: [inputNoEmpty],
          englishName: [inputNoEmpty],
          birthPlace: [inputNoEmpty],
          homeAddress: [inputNoEmpty],
          nation: [inputNoEmpty],
          postType: [{required:true,message:"请选择岗位类型!",trigger: ["change", "blur"], type:"string"}],
          // grade: [{required:true,message:"请选择职位!",trigger:"blur",type:"string"}],
          // salaryLevel: [{required:true,message:"请选择薪等!",trigger:"blur",type:"number"}],
          // salaryScale: [{required:true,message:"请选择薪档!",trigger:"blur",type:"string"}],
          // salaryType: [{ required: true, message: "请选择薪酬模式!", trigger: ["change", "blur"], type: "string" }],
          employeeStatus: [{ required: true, message: "请选择员工状态!", trigger: ["change", "blur"], type: "number" }],
        },
        stepList: [],
      }
    },
    computed: {
      activeIndex() {
        return this.stepList.length
      },
      getValidTo() {
        let validTo = null;
        if(this.infoForm.employmentMode === "无固定期限劳动合同") {
          this.infoForm.validTo = "9999-12-31";
          validTo = "9999-12-31";
        } 
        // else {
        //   this.infoForm.validTo = null;
        //   validTo = null;
        // }
        validTo = this.infoForm.validTo;
        return validTo;
      },
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
      },
      ...mapGetters(['userInfo']),
    },
    created() {
      this.infoForm['createTime'] = getTime()
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.trialDay = 180;
      this.parentEmployeeId = this.oid;
      this.employeeIdSun = this.employeeIdSon;
      this.parentInfoType = this.optype;
      // this.handleDataRefreshHeightCount(this.activeName);
      // console.log();
    },
    watch: {
      "infoForm.deptName": {
        handler: function(newVal, oldVal) {
          // if(newVal !== oldVal) {
            this.paramsProps.deptName = this.infoForm.deptName;
            this.paramsProps.deptId = this.infoForm.deptId;
            this.paramsProps.deptCode = this.infoForm.deptCode;
            this.paramsProps.companyId = this.infoForm.companyId;
            this.paramsProps.companyName = this.infoForm.companyName;
          // }
        },
        immediate: true,
        deep: true
      },
    },
    mounted() {
      this.getData();
      this.getSelectData();
      this.getSalaryStandardList();
      // 孙子组件修改祖先组件的状态
      // this.$bus.$on("handleCancelBus", (e) => {
      //   this.userInfoVisible = e;
      // })
      // console.log('ref', this.$refs.contractRef);
    },
    // beforeDestroy() {
    //   this.$bus.$off("handleCancelBus");
    // },
    // 缓存触发时对table重排避免布局错乱bug
    methods: {
      // 合同记录修改回调
      changeValidDate(params) {
        // let majorEndDate = Date.parse(new Date(this.infoForm.validTo));
        // let ctEndDate = Date.parse(new Date(params.contractEndDate));
        // if(majorEndDate < ctEndDate) {
          this.infoForm.validFrom = params.contractStartDate;
          this.infoForm.validTo = params.contractEndDate;
          this.handleSave();
        // } else {
        //   this.$alert("主表合同日期已是最新日期,无须保存！", "提示", {
        //     type: "warning",
        //     confirmButtonText: "确认"
        //   })
        // }
        // this.getData();
      },
      // 变动记录改变回调
      changeNewValues(params) {
        this.infoForm.deptName = params.deptName?params.deptName:this.infoForm.deptName;
        this.infoForm.deptId = params.deptId?params.deptId:this.infoForm.deptId;
        this.infoForm.deptCode = params.deptCode?params.deptCode:this.infoForm.deptCode;
        this.infoForm.companyId = params.companyId?params.companyId:this.infoForm.companyId;
        this.infoForm.companyName = params.companyName?params.companyName:this.infoForm.companyName;
        this.infoForm.hireDate = params.hireDate?params.hireDate:this.infoForm.hireDate;
        this.infoForm.post = params.post?params.post:this.infoForm.post;
        this.infoForm.employeeStatus = params.employeeStatus?params.employeeStatus:this.infoForm.employeeStatus;
        this.handleSave();
      },
      // 如果变动记录是修改操作，那么只需要刷新主表页面，让后台来操作录入逻辑
      // changeNewValuesUpdate() {
      //   this.getData();
      // },
      // tab选项卡点击事件处理函数
      async handleClick(tab) {
        this.activeName = tab.name;
        if(tab.name === "contractRcd") {
          if(this.$refs.contractRef) {
            this.$refs.contractRef.$refs.tableCard.doLayout();
          }
        } else if(tab.name === "salaryRcd") {
          if(this.$refs.salaryRef) {
            this.$refs.salaryRef.$refs.tableCard.doLayout();
          }
        } else if(tab.name === "rewardAndPunishRcd") {
          if(this.$refs.rewardAndPunishRef) {
            this.$refs.rewardAndPunishRef.$refs.tableCard.doLayout();
          }
        } else if(tab.name === "changeRcd") {
          if(this.$refs.changeRef) {
            this.$refs.changeRef.$refs.tableCard.doLayout();
          }
        }
      },
      //处理数据刷新高度计算
      // handleDataRefreshHeightCount(activeNameVal) {
      //   if (activeNameVal === "salaryRcd") {
      //     const newArr = this.infoForm.kpaItems.map((e) => e);
      //     this.infoForm.kpaItems = [];
      //     setTimeout((_) => {
      //       this.infoForm.kpaItems = newArr;
      //     }, 0);
      //   }
      //   if (activeNameVal === "KPI") {
      //     const newArr = this.infoForm.kpiItems.map((e) => e);
      //     this.infoForm.kpiItems = [];
      //     setTimeout((_) => {
      //       this.infoForm.kpiItems = newArr;
      //     }, 0);
      //   }
      // },
      // closeUserInfo(e) {
      //   this.userInfoVisible = false;
      // },
      async getSalaryStandardList() {
        if(this.parentSalaryType !== "") {
          const { data: res } = await getSalaryStandardLists(this.parentSalaryType);
          this.salaryStandardList = res;
        }
      },
      // 部门变化处理函数 
      async deptChange(val) { 
        const { data: res } = await api_hr.getEmployeeCode(val);
        this.infoForm.employeeCode = res.employeeCode
      },
      // 合同日期设定
      validFromChange(val) {
        if (this.$refs.employeementModeRef.value !== "无固定期限劳动合同") {
          const valSplit = val.split('-');
          this.infoForm.validTo = (parseInt(valSplit[0]) + 3) + "-" + valSplit[1] + "-" + (parseInt(valSplit[2]) - 1);
          return
        } else if (this.$refs.employeementModeRef.value === "无固定期限劳动合同") {
          this.infoForm.validTo = "9999-12-31";
          return
        }
        //  = res;
        // return
      },
      // 监听用工方式改变 让合同结束日期为9999-99-99
      changeToValidTo(val) {
        console.log(val);
        if (val !== "无固定期限劳动合同") {
          this.infoForm.validTo = this.validFromRes;
          return
        } else {
          this.infoForm.validTo = "9999-12-31";
        }
      },
      // 多个手机号码格式处理
      phoneChange(val) {
        let listArr = val.split(';');
        const mobile = /^((1[3|4|5|7|8][0-9]{1})+\d{8})$/;
        for (let i = 0; i < listArr.length; i++) {
          if (listArr.length > 1) {
            if (mobile.test(listArr[i]) && mobile.test(listArr[i + 1])) {
              return this.$message.success("验证成功!");
            } else {
              return this.$message.info("验证失败!");
            }
          } else if (listArr.length == 1) {
            if (mobile.test(listArr[i])) {
              return this.$message.success("验证成功!");
            } else {
              return this.$message.info("验证失败!");
            }
          }
        }
      },
      // 监听入职时间来给司龄赋值处理
      hireDateChange(val) {
        //当前年月日
        const currentTime = dateFormat(new Date(), 'yyyy-MM-dd').split("-");
        const currentTime0 = currentTime[0];//当前年
        const currentTime1 = currentTime[1];//当前月
        const currentTime2 = currentTime[2];//当前日
        //入职年月日
        const hireTime = val.split("-");
        const hireTime0 = hireTime[0];//入职年
        const hireTime1 = hireTime[1];//入职月
        const hireTime2 = hireTime[2];//入职日
        // 判断这个月是月大/月小/平月
        // 计算天数(一年按365天计算)
        // 计算当前总天数
        const curtotalDate = (parseInt(currentTime0) * 365) + (parseInt(currentTime1) * parseInt(calcDate(parseInt(currentTime1)))) + parseInt(currentTime2)
        // 计算入职总天数
        const hiretotalDate = (parseInt(hireTime0) * 365) + (parseInt(hireTime1) * parseInt(calcDate(parseInt(hireTime1)))) + parseInt(hireTime2)
        // 将处理结果赋值给司龄
        this.infoForm.workYear = ((curtotalDate - hiretotalDate) / 365).toFixed(1);
      },
      // 处理身份证获取年龄
      idNumChange(val) {
        //处理日期
        const birthYear = parseInt(val.substr(6, 4));//年
        const birthMonth = parseInt(val.substr(10, 2));//月
        const birthDay = parseInt(val.substr(12, 2));//日
        this.infoForm.birthDate = birthYear + '-' + birthMonth + '-' + birthDay;
        // 处理年龄
        const idNumStr = parseInt(val.substr(6, 4));
        const curYear = parseInt(dateFormat(new Date(), 'yyyy'));
        // console.log(curYear)
        if (val.length === 18) {
          this.infoForm.age = curYear - idNumStr;
          return
        } else if (val.length > 18 || val.length < 18) {
          this.$message.info("身份证号码必须是18位,请您重新输入!");
          this.infoForm.age = null
          return
        }
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api_hr.getEmployeeInfo({ employeeId: this.oid }).then(res => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key]
              }
            }
          });
        }
      },
      // 保存
      handleSave() {
        this.$confirm('确认保存用户信息的' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === 'Add') {
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()

                  api_hr.addEmployee(this.infoForm).then(res => {
                    console.log(res);

                    if (res) {
                      this.$message({
                        type: 'success',
                        message: '用户信息保存成功!'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = 'edit';
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: 'error',
                        message: '保存失败!'
                      })
                    }
                  })
                } else if (this.infoType === 'Update') {
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()
                  //初始化 更新人
                  this.infoForm.updateName = this.userInfo.realName;
                  this.infoForm.updateBy = this.userInfo.userId;
                  api_hr.updateEmployee(this.infoForm).then(res => {
                    if (res.data) {
                      this.$message({
                        type: 'success',
                        message: '修改成功!'
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.getData();
                    } else {
                      this.$message({
                        type: 'error',
                        message: '保存失败!'
                      })
                    }
                  })
                }
              }
            })
          })
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate()
      },
      // 返回
      backList() {
        this.$emit('handleCancel', false)
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'professional',
          }),
          selectApi.getStandardCode({
            codeName: 'salaryType'
          }),
          getDeptNameList({}),
          selectApi.getStandardCode({
            codeName: 'employmentMode'
          }),
          getCompanyNameList({}),
          // api_hr.getEmployeeList({}),
          selectApi.getStandardCode({
            codeName: 'employeeStatus'
          }),
          selectApi.getStandardCode({
            codeName: 'salaryLevel'
          }),
          selectApi.getStandardCode({
            codeName: 'salaryScale'
          }),
          selectApi.getStandardCode({
            codeName: 'registerType'
          }),
          selectApi.getStandardCode({
            codeName: 'marryStatus'
          }),
          selectApi.getStandardCode({
            codeName: 'politicalStatus'
          }),
          selectApi.getStandardCode({
            codeName: 'grade'
          }),
          getPostName({}),
          selectApi.getStandardCode({
            codeName: 'postType'
          }),
          selectApi.getStandardCode({
            codeName: 'leaveType'
          }),
        ])
        // 处理职务
        // this.res = results[5].data.filter(item => {
        //   if (item.title.trim() !== '')
        //     return item.title
        // })
        // this.res1 = this.res.map(item => {
        //   return item.title
        // })
        // this.res2 = Array.from(new Set(this.res1))

        // 处理岗位
        // this.res3 = results[12].data.filter(item => {
        //   if (item.postName.trim() !== '')
        //     return item.postName
        // })
        // this.res4 = this.res3.map(item => {
        //   return item.postName
        // })
        // this.res5 = Array.from(new Set(this.res4))

        this.selectData = {
          profList: results[0].data,
          salaryList: results[1].data,
          deptNameList: results[2].data,
          employmentModeList: results[3].data,
          companyNameList: results[4].data,
          // titleList: this.res2,
          employeeStatusList: results[5].data,
          salaryLevelList: results[6].data,
          salaryScaleList: results[7].data,
          registerTypeList: results[8].data,
          marryStatusList: results[9].data,
          // postTypeList: results[11].data,
          politicalStatusList: results[10].data,
          gradeList: results[11].data,
          postList: results[12].data,
          // postList: this.res5,
          postTypeList: results[13].data,
          leaveTypeList: results[14].data,
        }

      },
      changeSex(value) {
        this.gender = value;
      },
    }
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
    /* tab选项卡 */
    .el-tabs--card>.el-tabs__header .el-tabs__item {
      border-bottom: none;
      border-left: none;
    }

    .el-tabs__item.is-active {
      color: #fff;
      font-weight: 700;
      font-size: 15px;
      background-color: #409eff;
    }
    .el-tabs__header {
      margin: 0 0 1px 0;
    }
    .el-tabs__item {
      color: #000;
      font-weight: 700;
      font-size: 13px;
      background-color: #fff;
    }
    .el-form-item__label {
      width: 123px !important;
    }

    .el-form-item__content {
      margin-left: 123px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
  }

  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  .infoPage {
    position: relative;
    top: 0;
    left: 0;
    z-index: 9;
  }

  .mannager-btns {
    float: right;
    margin-left: 10px;
  }

  .step-title-div {
    .step-title-span {
      line-height: 24px;
      vertical-align: bottom;
      display: inline-block;
      margin-right: 16px;
    }

    .stepTitle {
      font-size: 16px;
      color: #333;
      margin-right: 10px;
    }

    .stepNodeTitle {
      font-size: 16px;
      color: #409EFF;
      margin-right: 10px;
    }

    .el-button--mini {
      padding: 4px 8px;
    }
  }

  .mannager-box {
    .label-span {
      font-size: 14px;
      display: inline-block;
    }

    .el-link {
      margin-left: 10px;
    }
  }

  .el-divider--horizontal {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .flowStep-box {
    padding: 10px 40px 40px 40px;

    .el-form {
      padding: 0;
    }
  }

  .empty-tip {
    padding: 0 20px 20px 20px;
  }

  .label-div {
    padding: 6px 0;

    p {
      margin: 0;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }
</style>