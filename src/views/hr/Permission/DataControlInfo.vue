<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>数据权限{{infoTitle}}</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="120px" size="small">
      <el-row>
        <el-col :span="8">
          <el-form-item label="用户名称" prop="userName">
            <el-select v-model="infoForm.userName" filterable remote reserve-keyword :remote-method="findEmployeeByName"
              placeholder="请输入关键词" :loading="employeeByNameLoading" @change="changeUser">
              <el-option :label="option.groupName" :value="option.groupName" v-for="(option, i) in userByNames"
                :key="i"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="用户类型" prop="userType">
            <el-select v-model="infoForm.userType" @change="changeUserType">
              <el-option :label="option.codeValue" :value="option.codeId" v-for="(option,index) in userTypeList"
                :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据类型" prop="docType">
            <el-select v-model="infoForm.docType" @change="changeDocType">
              <el-option :label="option.codeValue" :value="option.codeId"
                v-for="(option,index) in selectData.docTypeList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="所有者类型" prop="ownerType">
            <el-select v-model="infoForm.ownerType" @change="changeOwnerType">
              <el-option :label="option.codeValue" :value="option.codeId" v-for="(option,index) in ownerTypeList"
                :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="所有者名称" prop="ownerName">
            <el-select v-model="infoForm.ownerName" filterable remote reserve-keyword :remote-method="findOwnerByName"
              placeholder="请输入关键词" :loading="employeeByNameLoading" @change="changeOwner">
              <el-option :label="option.groupName" :value="option.groupName" v-for="(option, i) in ownerByNames"
                :key="i"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否有修改权限" prop="isEdit">
            <el-radio-group v-model="infoForm.isEdit" class="serve-radio-group">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="是否有查询权限" prop="isView">
            <el-radio-group v-model="infoForm.isView" class="serve-radio-group">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建人员" prop="createBy">
            <el-input v-model="infoForm.createBy" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建时间" prop="createTime">
            <el-input v-model="infoForm.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="修改人员" prop="updateBy">
            <el-input v-model="infoForm.updateBy" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="修改时间" prop="updateTime">
            <el-input v-model="infoForm.updateTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import * as api from '@/api/hr/dataControl.js'
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { mapGetters } from 'vuex'
  import { dateFormat } from '@/utils'

  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: 'RoleInfo',
    // components: {
    //  ReviewFlowInfoPerson
    //},
    props: {
      oid: {
        type: String,
        default: ''
      },
      optype: {
        type: String,
        default: 'add'
      }
    },
    data() {
      return {
        noEmpty,
        dialogMannagerVisible: false,
        infoForm: {
          dataControlId: '',
          userId: '',
          userName: '',
          userType: 'user',
          ownerId: '',
          ownerName: '',
          ownerType: 'department',
          docType: '',
          docTitle: '',
          isView: 'Y',
          isEdit: 'Y',
          createBy: '',
          createTime: '',
          updateby: '',
          updateTime: '',
          oid: ''
        },
        userByNames: [],
        userByNameLoading: false,
        ownerByNames: [],
        ownerByNames: false,
        infoType: this.optype,
        reviewrStatusList: [],
        personArr: [],
        reviewrTypeList: [],
        rules: {
          userName: [{ required: true, message: '用户名称不能为空', trigger: 'change' }],
          ownerName: [{ required: true, message: '所有者名称不能为空', trigger: 'change' }],
          docType: [{ required: true, message: '单据类型不能为空', trigger: 'change' }]
        },
        userTypeList: [
          { codeId: 'user', codeValue: '用户' },
          { codeId: 'role', codeValue: '角色' }
        ],
        ownerTypeList: [
          { codeId: 'employee', codeValue: '员工' },
          { codeId: 'department', codeValue: '部门' },
          { codeId: 'company', codeValue: '分公司' },
        ],
        selectData: {
          type: Object,
          defalut: () => ({
            docTypeList: { type: Array, default: () => ([]) }, //单据类型
          })
        },
        baseForm: {
          dataControlId: '',
          userId: '',
          userName: '',
          userType: '',
          ownerId: '',
          ownerName: '',
          ownerType: '',
          docType: '',
          docTitle: '',
          isView: '',
          isEdit: '',
          createBy: '',
          createTime: '',
          updateBy: '',
          updateTime: '',
          oid: ''
        },
      }
    },
    computed: {
      ...mapGetters([
        'userInfo',
      ]),
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
      },
    },
    created() {
      this.infoForm.createTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
      this.infoForm.createBy = this.userInfo.realName

      this.infoForm.updateTime = this.infoForm.createTime
      this.infoForm.updateBy = this.infoForm.createBy

      this.getSelectData()
    },
    methods: {
      // 修改、查阅获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api.getDataControlInfo({ dataControlId: this.oid }).then(res => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key]
              }
            }
          })
        }
      },
      // 表头保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === 'Add') { // 新增表头保存
                  api.insertDataControl(this.infoForm).then(res => {
                    if (res.data) {
                      this.$message({
                        type: 'success',
                        message: '保存成功'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                      this.infoType = 'edit'
                      this.oid = res.data.oid
                    }
                  })
                } else if (this.infoType === 'Update') { // 修改表头保存
                  this.infoForm.updateTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
                  this.infoForm.updateBy = this.userInfo.realName

                  api.updateDataControl(this.infoForm).then(res => {
                    if (res.data) {
                      this.$message({
                        type: 'success',
                        message: '修改成功'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                    }
                  })
                }
              }
            })
          })
      },
      async findEmployeeByName(userName) {
        if (!userName) {
          this.userByNames = []
          return
        }
        this.userByNameLoading = true
        const res = await api.getUserListByName({ userName: userName, userType: this.infoForm.userType })
        if (res.data && res.data.length) this.userByNames = res.data
        this.userByNameLoading = false
      },
      changeUser(val) {
        const item = this.userByNames.find(item => item.groupName === val)
        this.infoForm.userId = item.groupId
      },
      changeUserType(val) {
        this.userByNames = []
        this.infoForm.userId = ''
        this.infoForm.userName = ''
      },
      async findOwnerByName(ownerName) {
        if (!ownerName) {
          this.ownerByNames = []
          return
        }
        this.ownerByNameLoading = true
        const res = await api.getOwnerListByName({ ownerName: ownerName, ownerType: this.infoForm.ownerType })
        if (res.data && res.data.length) this.ownerByNames = res.data
        this.ownerByNameLoading = false
      },
      changeOwner(val) {
        const item = this.ownerByNames.find(item => item.groupName === val)
        this.infoForm.ownerId = item.groupId
      },
      changeOwnerType(val) {
        this.ownerByNames = []
        this.infoForm.ownerId = ''
        this.infoForm.ownerName = ''
      },
      changeDocType(val) {
        const item = this.selectData.docTypeList.find(item => item.codeId === val)
        this.infoForm.docTitle = item.codeValue
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'docType',
          }),
        ])
        this.selectData = {
          docTypeList: results[0].data,
        }
      },
      // 返回
      backList() {
        this.$emit('handleCancel', false)
      },
    },
    mounted() {
      // let p1 = getDictionary('REVIEW_SETTING_STATUS')
      // let p2 = getSelectReviewrTypeList()
      // Promise.all([p1, p2]).then(res => {
      //  this.reviewrStatusList = res[0].data['REVIEW_SETTING_STATUS']
      //  this.reviewrTypeList = res[1].data
      //  this.$nextTick(function () {
      this.getData()
      //  })
      // })
      // if (this.personArr.length === 0) {
      //  getPushDownReviewr().then(res => {
      //    this.personArr = res.data
      //  })
      // }
    }
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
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