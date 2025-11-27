<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>密码策略</span></div>
      <el-form
        ref="infoForm"
        :model="formD"
        :rules="rules"
        label-width="130px"
        size="small"
      >
        <el-row>
          <el-col :span="10">
            <el-form-item label="密码至少位数" prop="pwLeng">
              <el-input
                v-model.trim="formD.pwLeng"
                placeholder="密码位数范围:8-18位"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="有效天数" prop="validDay">
              <el-input
                v-model.trim="formD.validDay"
                placeholder="密码有效天数不能超过90天,不能小于1天"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="密码复杂程度:">
              <el-checkbox
                v-model.trim="formD.pwCapitalLetter"
                prop="pwCapitalLetter"
                false-label="N"
                true-label="Y"
              >
                大写字母
              </el-checkbox>
              <el-checkbox
                v-model.trim="formD.pwLittleLetter"
                disabled
                checked
                prop="pwLittleLetter"
                false-label="N"
                true-label="Y"
                >小写字母
              </el-checkbox>
              <el-checkbox
                v-model.trim="formD.pwNumber"
                disabled
                checked
                prop="pwNumber"
                false-label="N"
                true-label="Y"
                >数字
              </el-checkbox>
              <el-checkbox
                v-model.trim="formD.pwSpecoaCharacters"
                prop="pwSpecoaCharacters"
                false-label="N"
                true-label="Y"
                >特殊字符
              </el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center">
          <el-button type="primary" @click="handleSave">保存</el-button>
        </el-row>
      </el-form>
    </div>
  </the-page>
</template>
<script>
import * as api from "@/api/validateRules";
import { objectFill } from "@/utils/commonFn";

export default {
  data() {
    var validatePwLeng = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("请输入密码长度"));
      } else {
        if (!/^[0-9]\d*$/.test(value)) {
          callback(new Error("密码长度只能输入正整数"));
        } else {
          if (value > 18) {
            callback(new Error("密码长度不能大于18位"));
          } else if (value < 8) {
            callback(new Error("密码长度不能小于8位"));
          } else {
            callback();
          }
        }
      }
    };
    var validateValidDay = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("请输入密码有效天数"));
      } else {
        if (!/^[0-9]\d*$/.test(value)) {
          callback(new Error("有效天数只能输入正整数"));
        } else {
          if (value > 90) {
            callback(new Error("有效天数不能大于90天"));
          } else if (value < 1) {
            callback(new Error("有效天数不能小于1天"));
          } else {
            callback();
          }
        }
      }
    };
    return {
      formD: {
        oid: "",
        pwLeng: "",
        validDay: "",
        pwCapitalLetter: "",
        pwLittleLetter: "",
        pwNumber: "",
        pwSpecoaCharacters: "",
      },
      rules: {
        pwLeng: [{ validator: validatePwLeng, trigger: "blur" }],
        validDay: [{ validator: validateValidDay, trigger: "blur" }],
      },
    };
  },
  methods: {
    fetchData() {
      api.getReviewFlowInfo().then((res) => {
        objectFill(this.formD, res.data);
      });
    },
    handleSave() {
      // this.$refs.msgBill.save()
      const saveFn = this.formD.oid ? api.updateReviewFlow : api.addReviewFlow;
      // 提交前先校验一下必填项。
      this.$refs["infoForm"].validate((vaid) => {
        if (vaid) {
          saveFn(this.formD).then((res) => {
            if (res.code === 1) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
            } else {
              this.$message({
                message: res.message,
                type: "warning",
              });
            }
            this.fetchData();
          });
        } else {
          return false;
        }
      });
    },
  },
  created() {
    this.fetchData();
  },
};
</script>
<style lang="scss" scoped>
.success-span {
  color: #67c23a;
}

.danger-span {
  color: #f56c6c;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0s;
}

.slide-enter,
.slide-leave-active {
  opacity: 0;
  transform: translate3d(20px, 0, 0);
}
</style>
