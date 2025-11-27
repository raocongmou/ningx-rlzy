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
          <el-form-item label="项目名称" prop="itemName">
            <el-input :title="titles" :onmouseover="titles=infoForm.itemName" :maxlength="30"
              v-model="infoForm.itemName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目类型" prop="itemType">
            <el-select v-model="infoForm.itemType">
              <el-option :label="option.codeValue" :value="option.codeValue"
                v-for="(option,index) in selectData.itemTypeList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="考核内容" prop="content">
            <el-input :title="titles3" :onmouseover="titles3=infoForm.content" :maxlength="30"
              v-model="infoForm.content"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="分值" prop="weight">
            <el-input :maxlength="30" v-model="infoForm.weight"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="类型" prop="assessmentType">
            <x-filter-select v-model="infoForm.assessmentType" :list="localDataSource.assessmentType"></x-filter-select>
            <!-- <el-select v-model="infoForm.assessmentType">
              <el-option 
                :label="option.codeValue"
                :value="option.codeId"
                v-for="(option,index) in selectData.assessmentTypeList"
                :key="index"
              >
              </el-option>
            </el-select> -->
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="计算方式" prop="assessmentMode">
            <el-input :title="titles5" :onmouseover="titles5=infoForm.assessmentMode" :maxlength="30"
              v-model="infoForm.assessmentMode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目界定" prop="description">
            <el-input :title="titles6" :onmouseover="titles6=infoForm.description" :maxlength="30"
              v-model="infoForm.description"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="备注" prop="remark">
            <el-input :maxlength="30" v-model="infoForm.remark"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="数据来源" prop="dataSource">
            <el-input :title="titles7" :onmouseover="titles7=infoForm.dataSource" :maxlength="30"
              v-model="infoForm.dataSource"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建人" prop="createName">
            <el-input disabled :maxlength="30" v-model="infoForm.createName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建时间" prop="createTime">
            <el-input disabled :maxlength="30" v-model="infoForm.createTime"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="更新时间" prop="updateTime">
            <el-input disabled :maxlength="30" v-model="infoForm.updateTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="岗位" prop="post">
            <el-select v-model="infoForm.post">
              <el-option :label="option" :value="option" v-for="(option,index) in selectData.postList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="固定项" prop="checkFlag">
            <el-radio-group v-model="infoForm.checkFlag" class="serve-radio-group">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="6" v-if="infoType !== 'Add'">
          <el-form-item label="更新人" prop="updateName">
            <el-input disabled :maxlength="30" v-model="infoForm.updateName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import {
    updateAssessmentStandard,
    addAssessmentStandard,
    getAssessmentStandardInfo
  } from "@/api/hr/hrAssessmentStandardController";
  import localDataSource from "./localDataSource";
  import { getTime } from "@/utils/getCurrentTime"
  import { mapGetters } from 'vuex'
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { getPostName } from '@/api/hr/hrPostController'

  export default {
    name: "AssessmentStandard",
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
        //岗位
        res3: [],
        res4: [],
        res5: [],
        // 选项筐
        selectData: {
          type: Object,
          defalut: () => ({
            // assessmentTypeList: { type:Array, default: () => ([]) },//类型
            itemTypeList: { type: Array, default: () => ([]) },//类型
            postList: { type: Array, defalut: () => ([]) }, //岗位
          })
        },
        titles: "",
        titles2: "",
        titles3: "",
        titles4: "",
        titles5: "",
        titles6: "",
        titles7: "",
        infoForm: {
          post: "",
          assessmentId: null,
          serialNo: null,
          itemName: "",
          itemType: "",
          content: "",
          weight: null,
          assessmentType: "",
          assessmentMode: "",
          description: "",
          remark: "",
          dataSource: "",
          createBy: "",
          createName: "",
          createTime: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          oid: "",
          checkFlag:"",// Y/N
        },
        infoType: this.optype,
        rules: {
          // post: [{required:true,message:"请选择岗位!",trigger:"change",type:"string"}],
        },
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
      this.getSelectData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getAssessmentStandardInfo({ assessmentId: this.oid }).then(res => {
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
                  addAssessmentStandard(this.infoForm).then(res => {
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
                  this.infoForm.updateTime = getTime()
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateAssessmentStandard(this.infoForm).then(res => {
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
      },
      // 选择框回调
      async getSelectData() {
        const results = await Promise.all([
          // selectApi.getStandardCode({
          //   codeName: 'assessmentType'
          // }),
          getPostName({}),
          selectApi.getStandardCode({
            codeName: 'itemType'
          }),
        ])
        // 处理岗位
        this.res3 = results[0].data.filter(item => {
          if (item.postName.trim() !== '')
            return item.postName
        })
        this.res4 = this.res3.map(item => {
          return item.postName
        })
        this.res5 = Array.from(new Set(this.res4))

        this.selectData = {
          // assessmentTypeList: results[0].data,
          itemTypeList: results[0].data,
          postList: this.res5,
        }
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