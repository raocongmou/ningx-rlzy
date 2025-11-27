<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-部门</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="部门编码" prop="deptCode">
            <el-input class="el-input-width" :maxlength="30" placeholder="请输入部门编码" v-model="infoForm.deptCode">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="部门名称" prop="deptName">
            <el-input class="el-input-width" :maxlength="100" placeholder="请输入部门名称" v-model="infoForm.deptName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="启用日期" prop="startDate">
            <el-date-picker v-model="infoForm.startDate" type="date" class="el-input-width" placeholder="选择日期时间"
              value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="终止日期" prop="endDate">
            <el-date-picker v-model="infoForm.endDate" type="date" class="el-input-width" placeholder="选择日期时间"
              value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="部门全称" prop="fullName">
            <el-input class="el-input-width" :maxlength="100" placeholder="请输入部门全称" v-model="infoForm.fullName">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="备注" prop="remark">
            <el-input class="el-input-width" :maxlength="30" placeholder="请输入备注" v-model="infoForm.remark"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建人" prop="createName">
            <el-input class="el-input-width" :maxlength="30" disabled v-model="infoForm.createName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建时间" prop="createTime">
            <el-date-picker v-model="infoForm.createTime" type="date" disabled class="el-input-width"
              placeholder="选择日期时间" value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="6" v-if="infoType !== 'Add'">
          <el-form-item label="更新人" prop="updateName">
            <el-input class="el-input-width" :maxlength="30" disabled placeholder="请输入更新人"
              v-model="infoForm.updateName">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="上级部门" prop="parentId">
            <el-select v-model="infoForm.parentId">
              <el-option :label="option.deptName" :value="option.deptId"
                v-for="(option, index) in selectData.deptNameList" :key="index">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="工资分摊" prop="gzft">
            <el-radio-group v-model="infoForm.gzft" class="serve-radio-group">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import * as api_hr from "@/api/hr/hrDepartmentController";
  import {
    getDeptNameList
  } from "@/api/hr/hrDepartmentController";
  import localDataSource from "./localDataSource";
  import { getTime } from "@/utils/getCurrentTime";
  import { mapGetters } from 'vuex'

  const noEmpty = { required: true, message: "此项不能为空", trigger: "blur" };
  export default {
    name: "DepartmentInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "add",
      },
    },
    data() {
      // 获取当前时间
      // const curTime = getTime();
      return {
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, defalut: () => [] }, //部门名称
          }),
        },
        localDataSource: localDataSource,
        noEmpty,
        // 是否显示更新人
        updateByVisible: false,
        infoForm: {
          // 宁兴字段
          // 部门管理
          gzft: null,//工资分摊
          deptId: null,
          deptCode: "",
          deptName: null,
          abbrName: "",
          deptType: "",
          vendorNo: "",
          companyId: null,
          deptLevel: "",
          parentId: "",
          managerId: "",
          startDate: "",
          endDate: "",
          fullName: "",
          remark: "",
          createBy: "",
          createName: "",
          createTime: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          fromDate: "",
          toDate: "",
        },
        infoType: this.optype,
        rules: {
          deptCode: [
            { required: true, message: "部门编码不能为空", trigger: "blur" },
          ],
          abbrName: [
            { required: true, message: "简称不能为空", trigger: "blur" },
          ],
          deptName: [
            { required: true, message: "部门全称不能为空", trigger: "blur" },
          ],
          deptStatus: [
            { required: true, message: "部门状态不能为空", trigger: "blur" },
          ]
        },
        stepList: [],
      };
    },
    computed: {
      activeIndex() {
        return this.stepList.length;
      },
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
      ...mapGetters(['userInfo'])
      // presentUpdateBy () {
      //   return this.infoType === "Update" ? !updateByVisible : updateByVisible
      // }
    },
    created() {
      this.infoForm["createTime"] = getTime();
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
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
          api_hr.getDepartmentInfo({ deptId: this.oid }).then((res) => {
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
                  // 新增保存
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = getTime();

                  api_hr.addDepartment(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功!",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "edit";
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                } else if (this.infoType === "Update") {
                  // 修改保存
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = getTime();
                  this.infoForm.updateName = this.userInfo.realName;
                  this.infoForm.updateBy = this.userInfo.userId;

                  api_hr.updateDepartment(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "修改成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                }
              }
            })
          })
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
        ]);

        this.selectData = {
          deptNameList: results[0].data,
        };
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate();
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      },
    },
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
      margin: 0px;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }

  // .el-input-width {
  //   width: 280px;
  // }
</style>
