<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>角色{{infoTitle}}</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">
      <el-row>
        <el-col :span="8">
          <el-form-item label="角色名称" prop="roleName">
            <el-input :maxlength="20" v-model="infoForm.roleName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="描述" prop="roleDesc">
            <el-input :maxlength="20" v-model="infoForm.roleDesc"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建人员" prop="createName">
            <el-input v-model="infoForm.createName" disabled></el-input>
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
          <el-form-item label="修改人员" prop="updateName">
            <el-input v-model="infoForm.updateName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="修改时间" prop="updateTime">
            <el-input v-model="infoForm.updateTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider content-position="left">角色管理</el-divider>
    <div class="empty-tip" v-if="!infoForm.oid">
      <el-link :underline="false">请先保存</el-link>
    </div>
  </div>
</template>
<script>
  import * as api from '@/api/systemControl'
  // import ReviewFlowInfoPerson from './ReviewFlowInfoPerson'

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
          id: '',
          roleName: '',
          roleKey: '',
          roleDesc: '',
          createBy: '',
          createTime: '',
          updateby: '',
          updateTime: '',
          oid: ''
        },
        infoType: this.optype,
        reviewrStatusList: [],
        personArr: [],
        reviewrTypeList: [],
        rules: {
          reviewrName: [noEmpty],
          reviewrType: [noEmpty],
          status: [noEmpty],
        },
        setpRules: {
          queueName: [noEmpty],
          node: [noEmpty],
        },
        baseForm: {
          id: '',
          roleName: '',
          roleKey: '',
          roleDesc: '',
          createBy: '',
          createTime: '',
          updateBy: '',
          updateTime: '',
          oid: ''
        },
      }
    },
    computed: {
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
      },
    },
    methods: {
      // 修改、查阅获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api.getRoleInfo({ id: this.oid }).then(res => {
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
                  api.saveRole(this.infoForm).then(res => {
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
                  api.saveRole(this.infoForm).then(res => {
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
</style>