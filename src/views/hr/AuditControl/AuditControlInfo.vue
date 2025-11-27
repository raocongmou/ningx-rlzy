<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>审批设置{{infoTitle}}</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="120px" size="small">
      <el-row>
        <el-col :span="8">
          <el-form-item label="单据类型" prop="docType">
            <el-select v-model="infoForm.docType" @change="changeDocType">
              <el-option :label="option.codeValue" :value="option.codeId"
                v-for="(option,index) in selectData.docTypeList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="部门名称" prop="deptId">
            <el-select v-model="infoForm.deptId" clearable @change="changeDepartment">
              <el-option :label="option.fullName" :value="option.deptId"
                v-for="(option,index) in selectData.departmentList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建人员" prop="createBy">
            <el-input v-model="infoForm.createBy" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="创建时间" prop="createTime">
            <el-input v-model="infoForm.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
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
    <div class="table-box detailForm" style="margin-top: 0px;">
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" :height="360" style="width:100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="明细" align="center">
          <template slot="header">
            <div class="header-div">
              <span class="text">
                明细
                <!--  <span class="btn" @click="dialog = true">批量粘贴</span> -->
                <span class="btn add" @click="addDetail">新增</span>
                <span class="btn" @click="copyDetail">复制</span>
                <span class="btn" @click="deleteDetail">删除</span>
                <span class="btn" @click="clearDetail">清空</span>
              </span>

            </div>
          </template>
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align?col.align:'center'" :minWidth="col.minWidth||''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
  import * as api from '@/api/hr/auditControl.js'
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { getDeptNameList } from '@/api/hr/hrDepartmentController'
  import detailData from './AuditControlDetailData.js'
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
        detailData: detailData(this),
        noEmpty,
        dialogMannagerVisible: false,
        baseDetail: {
          taskId: '',
          processDefId: '',
          serialNo: '',
          actorId: '',
          actorName: '',
          status: '1',
          applySelect: '',
          okSelect: '',
          cancelSelect: '',
          ownerId: '',
          ownerName: '',
          ownerType: 'user'
        },
        userGroup: {
          groupId: '',
          groupName: '',
        },
        infoForm: {
          processDefId: '',
          docType: '',
          docTitle: '',
          deptId: '',
          deptName: '',
          createBy: '',
          createTime: '',
          updateby: '',
          updateTime: '',
          oid: '',
          items: []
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
          docType: [{ required: true, message: '单据类型不能为空', trigger: 'change' }],
          deptName: [{ required: true, message: '部门不能为空', trigger: 'change' }]
        },
        detailFormRules: {
          actorId: [{ validator: this.validateCommon, required: true, message: '请输入节点序号', trigger: 'blur' }, { max: 30, message: '节点序号最大输入长度为50字符', trigger: 'blur' }],
        },
        userTypeList: [
          { codeId: 'user', codeValue: '用户' },
          { codeId: 'role', codeValue: '角色' }
        ],
        actorStatusList: [
          { codeId: '0', codeValue: '开始节点' },
          { codeId: '1', codeValue: '一般节点' },
          { codeId: '99', codeValue: '结束节点' },
        ],
        selectData: {
          type: Object,
          defalut: () => ({
            docTypeList: { type: Array, default: () => ([]) }, //单据类型
            departmentList: { type: Array, default: () => ([]) }, // 部门列表
          })
        },
        baseForm: {
          processDefId: '',
          docType: '',
          docTitle: '',
          deptId: '',
          deptName: '',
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
          api.getAuditControlInfo({ processDefId: this.oid }).then(res => {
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
                  api.insertAuditControl(this.infoForm).then(res => {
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

                  api.updateAuditControl(this.infoForm).then(res => {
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
      changeDocType(val) {
        const item = this.selectData.docTypeList.find(item => item.codeId === val)
        this.infoForm.docTitle = item.codeValue
      },
      changeDepartment(val) {
        const item = this.selectData.departmentList.find(item => item.deptId === val)
        this.infoForm.deptName = item.fullName
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'docType',
          }),
          getDeptNameList({}),
        ])
        this.selectData = {
          docTypeList: results[0].data,
          departmentList: results[1].data,
        }
      },
      addDetail() {
        if (!(this.infoType === 'View')) {
          if (!this.infoForm.items) {
            this.infoForm.items = []
          }
          if (this.validateDetail()) {
            let newDetail = Object.assign({}, this.baseDetail)
            this.infoForm.items.push(newDetail)
          }
        }
      },
      clearDetail() { // 清空表格
        if (!(this.infoType === 'View')) {
          this.infoForm.items = []
        }
      },
      deleteDetail() { // 删除明细
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要删除的明细')
          } else {
            this.infoForm.items.splice(this.infoForm.items.indexOf(this.currentRowKey), 1)
          }
          this.computeTotal()
        }
      },
      copyDetail() { // 复制
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要复制的明细')
          } else {
            if (this.validateDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.items.push(obj);
            }
          }
        }
      },
      changeOwner(row, column, data) {
        let userName = data
        api.getUserListByName({ userName: userName, userType: row.ownerType }).then(res => {
          if (res.data && res.data.length) {
            row.ownerId = res.data[0].groupId
          } else {
            row.ownerId = null
          }
        })
      },
      validateCommon(rule, value, callback) {
        if (!value || value === '') {
          callback(new Error(rule.message || '错误'))
        }
        callback()
      },
      validateDetail() {
        if (this.infoForm.items && this.infoForm.items.length > 0) {
          for (let item of this.infoForm.items) {
            let ruleKeys = Object.keys(this.detailFormRules)
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === '') {
                this.$message.error(this.detailFormRules[fielditem][0].message)
                return false
              }
            }
          }
        }
        return true
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow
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

  .table-box {

    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        padding-left: 300px;
        font-size: 14px;
      }

      .btn {
        float: left;
      }
    }
  }

  .btn {
    line-height: 22px;
    margin-top: 8px;
    font-weight: normal;
    padding: 0px 8px;
    background: #409EFF;
    color: #fff;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin-right: 12px;
    font-size: 12px;

    &:hover {
      background: #d5e1f2;
    }

    &.add {
      background: #409EFF;
      color: white;

      &:hover {
        background: #3c65a4;
      }
    }
  }

  .table-infom {
    margin-top: 20px;
    font-size: 12px;

    table {
      width: 100%;
      border: 1px solid #c9c9c9;

      th {
        line-height: 32px;
        font-weight: bold;
        text-align: center;
        background: #e6e6e6;
        border-bottom: 1px solid #c9c9c9;
      }

      td {
        border-right: 1px solid #c9c9c9;
        border-bottom: 1px solid #c9c9c9;
        line-height: 28px;
      }

      .men-ber {
        width: 130px;
        text-align: center;
        background: #f3f3f3;
      }

      .men-cer {
        width: 130px;
        text-align: left;
        padding-left: 5px;
        background: #f3f3f3;
      }
    }
  }
</style>



<style lang="scss">
  /* .el-input__inner,
   .el-input--medium .el-input__inner,
   .el-input--small .el-input__inner {
    height: 25px !important;
    line-height: 25px !important;
  } */
  .detailForm {

    /* .el-table_header {
      thead {
        &.cell {
          &:before {
            content: "*";
            color: red;
            margin-right: 6px;
          }
        }
      }
    } */
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {
          background-color: #e6e6e6;

          .cell {}
        }
      }

      tr:nth-child(2) {

        th:nth-child(1),
        th:nth-child(2),
        th:nth-child(3),
        th:nth-child(4),
        th:nth-child(5) {
          .cell:before {
            content: '*';
            color: #F56C6C;
            margin-right: 4px;
          }
        }

        th:nth-child(10) {
          color: #b4202b;
        }
      }
    }
  }
</style>
