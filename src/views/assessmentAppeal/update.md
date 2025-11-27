```js
#region
<el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules"
        :disabled="infoType === 'View'" label-width="120px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName">
              <el-select v-model="infoForm.employeeName" filterable remote reserve-keyword disabled
                :remote-method="findEmployeeByName" placeholder="请输入关键词" :loading="userByNameLoading"
                @change="changeEmployeeName" ref="employeeRef" clearable>
                <el-option :label="option.employeeName" :value="option.employeeName" v-for="(option, i) in userByNames"
                  :key="i"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门名称" prop="deptName">
              <el-input disabled placeholder="请输入简称" v-model="infoForm.deptName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-input disabled placeholder="请输入岗位" v-model="infoForm.post">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申诉日期" prop="applicantSignDate">
              <el-date-picker disabled v-model="infoForm.applicantSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col 
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2' 
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue' 
            : this.infoForm.auditStatus === 'N' ? 'font-color-red' 
            : ''"
            :span="6">
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option, index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建人" prop="createName">
              <el-input disabled v-model="infoForm.createName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申诉人签字" prop="employeeSign">
              <el-input disabled placeholder="请输入申诉人签字" v-model="infoForm.employeeSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申诉人签字日期" prop="employeeSignDate">
              <el-date-picker disabled v-model="infoForm.employeeSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          
          <el-col :span="6">
            <el-form-item label="调查人签字" prop="auditorSign">
              <el-input placeholder="请输入调查人签字" v-model="infoForm.auditorSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="调查人签字日期" prop="auditorSignDate">
              <el-date-picker v-model="infoForm.auditorSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="申诉人意见" prop="description">
              <el-input placeholder="请输入申诉人意见" v-model="infoForm.description">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="复核人签字" prop="checkerSign">
              <el-input placeholder="请输入复核人签字" v-model="infoForm.checkerSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="复核人签字日期" prop="checkerSignDate">
              <el-date-picker v-model="infoForm.checkerSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="创建日期" prop="createTime">
              <el-date-picker v-model="infoForm.createTime" type="date" disabled placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申请人签字" prop="applicantSign">
              <el-input placeholder="请输入申请人签字" v-model="infoForm.applicantSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="考核人签字" prop="managerSign">
              <el-input placeholder="请输入考核人签字" v-model="infoForm.managerSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="考核人签字日期" prop="managerSignDate">
              <el-date-picker v-model="infoForm.managerSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="申诉内容" prop="content">
              <el-input type="textarea" placeholder="请输入申诉内容" v-model="infoForm.content" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="申诉调查结果" prop="result">
              <el-input type="textarea" placeholder="请输入申诉调查结果" v-model="infoForm.result" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      #endregion