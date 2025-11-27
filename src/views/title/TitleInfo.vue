<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-项目考核</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="编码值" prop="codeValue">
            <el-input :maxlength="30" v-model="infoForm.codeValue"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="简称" prop="codeName">
            <el-input :maxlength="30" v-model="infoForm.codeName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="编码名称" prop="codeDescription">
            <el-input :maxlength="30" v-model="infoForm.codeDescription"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="序号" prop="codeIndex">
            <el-input :maxlength="30" v-model="infoForm.codeIndex"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="可见" prop="visible">
            <el-input :maxlength="30" v-model="infoForm.visible"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="编码类型" prop="codeType">
            <el-input :maxlength="30" v-model="infoForm.codeType"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="编码长度" prop="codeLen">
            <el-input :maxlength="30" v-model="infoForm.codeLen"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建人" prop="createName">
            <el-input disabled :maxlength="30" v-model="infoForm.createName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="创建时间" prop="createTime">
            <el-date-picker disabled v-model="infoForm.createTime" type="date" placeholder="选择日期时间"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6" v-if="infoType !== 'Add'">
          <el-form-item label="更新人" prop="updateName">
            <el-input disabled :maxlength="30" v-model="infoForm.updateName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="更新时间" prop="updateTime">
            <el-date-picker disabled v-model="infoForm.updateTime" type="date" placeholder="选择日期时间"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import {
    updateTitle,
    addTitle,
    getTitleInfo
  } from "@/api/hr/hrTitleController";
  import localDataSource from "./localDataSource";
  import { getTime } from "@/utils/getCurrentTime"
  import { mapGetters } from 'vuex'
  export default {
    name: "TitleInfo",
    components: {},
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
          id: "",//主键id
          codeId: "",//编码id
          codeValue: "",//编码值
          codeName: "",//简称
          codeDescription: "",//编码名称
          codeIndex: "",//序号
          visible: "",//可见
          codeType: "",//编码类型
          codeLen: "",//编码长度
          createBy: "",//创建人
          createName: "",//创建人
          createTime: "",//创建时间
          updateBy: "",//更新人
          updateName: "",//更新人
          updateTime: "",//更新时间
          fromDate: "",//
          toDate: "",//
          oid: ""//
        },
        infoType: this.optype,
        rules: {},
        stepList: [],
        localDataSource: localDataSource
      };
    },
    created() {
      this.infoForm.createTime = getTime();
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
    },
    computed: {
      activeIndex() {
        return this.stepList.length;
      },
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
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
          this.stepList = [];
          getTitleInfo({ id: this.oid }).then(res => {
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
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm.updateTime = getTime()
                  // 新增保存
                  addTitle(this.infoForm).then(res => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功"
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "edit";
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!"
                      });
                    }
                  });
                } else if (this.infoType === "Update") {
                  // 初始化 更新时间
                  this.infoForm.updateTime = getTime();
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateTitle(this.infoForm).then(res => {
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
              }
            })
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