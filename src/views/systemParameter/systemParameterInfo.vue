<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-系统参数</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form 
      style="padding-bottom: 0;" 
      ref="infoForm" 
      v-model="infoForm" 
      label-width="100px" size="small">

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="参数编码">
            <el-input disabled v-model="infoForm.parameterId"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="参数值">
            <el-input :disabled="isDisabled" v-model="infoForm.parameterValue"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="参数说明">
            <el-input disabled v-model="infoForm.parameterName"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="参数备注">
            <el-input disabled v-model="infoForm.remark"/>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import {
    updateSystemParameter,
    getSystemParameterInfo
  } from "@/api/hr/systemParameter";
  import { getTime } from "@/utils/getCurrentTime"
  import { mapGetters } from 'vuex'
  export default {
    name: "SystemParameterInfo",
    props: {
      oid: {
        type: String,
        default: ""
      },
      optype: {
        type: String,
        default: ""
      }
    },
    data() {
      return {
        infoForm: {
          createBy: "",
          createName: "",
          createTime: "",
          fromDate: "",
          id: "",
          oid: "",
          parameterId: "",
          parameterLen: null,
          parameterName: "",
          parameterType: "",
          parameterValue: "",
          remark: "",
          toDate: "",
          updateBy: "",
          updateName: "",
          updateTime: ""
        },
        infoType: this.optype,
      };
    },
    created() {
      this.infoForm.createTime = getTime();
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
    },
    computed: {
      infoTitle() {
        return { Update: "修改", View: "查阅" }[this.infoType] || "";
      },
      isDisabled() {
        if(this.infoType === 'Update') {
          return false;
        } else {
          return true;
        }
      },
      ...mapGetters(['userInfo'])
    },
    mounted() {
      this.getData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          getSystemParameterInfo({ id: this.oid }).then(res => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            }
          });
        }
      },
      // 保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            if (this.infoType === "Update") {
              // 初始化 更新时间
              this.infoForm.updateTime = getTime();
              this.infoForm.updateBy = this.userInfo.userId;
              this.infoForm.updateName = this.userInfo.realName;
              // 修改/保存
              updateSystemParameter(this.infoForm).then(res => {
                if (res.data) {
                  this.$message({
                    type: "success",
                    message: "修改成功!"
                  });
                  for (let key in this.infoForm) {
                    this.infoForm[key] = res.data[key];
                  }
                } else {
                  this.$message({
                    type: "error",
                    message: "保存失败!"
                  });
                }
              });
            }
          })
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate();
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      }
    }
  };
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
      color: #409eff;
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