<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-公司资料</span>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="备注" prop="docTitle">
            <el-input :maxlength="30" placeholder="请输入备注" v-model="infoForm.docTitle"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="等级" prop="salaryScale">
            <el-input :maxlength="30" placeholder="请输入等级" v-model="infoForm.salaryScale"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="年度绩效资金比例" prop="scalePercentDescription">
            <el-input :maxlength="30" placeholder="请输入年度绩效资金比例" v-model="infoForm.scalePercentDescription"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="评分说明" prop="scoreDescription">
            <el-input :maxlength="30" disabled v-model="infoForm.scoreDescription"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="人员分布" prop="proportionDescription">
            <el-input :maxlength="30" disabled v-model="infoForm.proportionDescription"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建人" prop="createName">
            <el-input :maxlength="30" disabled v-model="infoForm.createName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建时间" label-width="112px" prop="createTime">
            <el-date-picker v-model="infoForm.createTime" ref="createTime" autocomplete disabled
              value-format="yyyy-MM-dd" type="date"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6" v-if="infoType !== 'Add'">
          <el-form-item label="更新人" prop="updateName">
            <el-input :maxlength="30" placeholder="请输入更新人" disabled v-model="infoForm.updateName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="更新时间" prop="updateTime">
            <el-date-picker v-model="infoForm.updateTime" ref="updateTime" autocomplete disabled
              value-format="yyyy-MM-dd" type="date"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <el-row style="text-align: center">
      <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
      <el-button @click="backList" type="defalut" size="small">返回</el-button>
    </el-row>

  </div>
</template>
<script>
  import * as api_hr from '@/api/hr/hrAssessmentScaleDescriptionController'
  import localDataSource from './localDataSource'
  import { getTime } from '@/utils/getCurrentTime'
  import { mapGetters } from 'vuex'

  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: 'AssessmentScaleDescriptionInfo',
    components: {
    },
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
      // 获取当前用户真实名字
      const createPerson = this.$parent._routerRoot.$store.getters.realName;
      // 获取当前时间
      // const curTime = getTime();
      return {
        localDataSource: localDataSource,
        noEmpty,
        infoForm: {
          docEntry: "", //主键id
          docNo: "", //单据号
          docTitle: "", //单据题头
          salaryScale: "", //等级
          scalePercentDescription: "", //年度绩效资金比例
          scoreDescription: "", //scoreDescription
          proportionDescription: "", //人员分布
          remark: "", //备注
          createName: "", //创建人名称
          createBy: "", //创建人
          createTime: "", //创建时间
          updateName: "", //更新人名称
          updateBy: "", //更新人
          updateTime: "", //更新时间
          oid: "",	//
          fromDate: "",
          toDate: "",
        },
        infoType: this.optype,
        rules: {
          companyId: [{ required: true, message: "公司编码不能为空", trigger: "blur" }],
          companyName: [{ required: true, message: "公司名称不能为空", trigger: "blur" }],
        },
        stepList: [],
      }
    },
    computed: {
      activeIndex() {
        return this.stepList.length
      },
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
      },
      ...mapGetters(['userInfo'])
    },
    created() {
      this.infoForm['createTime'] = getTime()
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
    },
    mounted() {
      this.getData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api_hr.getAssessmentScaleDescriptionInfo({ docEntry: this.oid }).then(res => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            }
          })
        }
      },
      // 保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === 'Add') { // 新增保存
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()
                  api_hr.addAssessmentScaleDescription(this.infoForm).then(res => {
                    if (res) {
                      this.$message({
                        type: 'success',
                        message: '新增成功'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                      this.infoType = 'edit'
                      this.oid = res.data.oid
                    } else {
                      this.$message({
                        type: 'error',
                        message: '保存失败!'
                      })
                    }
                  })
                } else if (this.infoType === 'Update') { // 修改/保存
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()
                  //初始化 更新人
                  this.infoForm.updateName = this.userInfo.realName;
                  this.infoForm.updateBy = this.userInfo.userId;
                  api_hr.updateAssessmentScaleDescription(this.infoForm).then(res => {
                    if (res.data) {
                      this.$message({
                        type: 'success',
                        message: '修改成功!'
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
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
    },
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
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