<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-节假日设置</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <!-- <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="年份" prop="year1">
            <el-input v-model="infoForm.year1" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="日期" prop="workDate">
            <el-input v-model="infoForm.workDate" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="星期" prop="weekDay">
            <el-input v-model="infoForm.weekDay" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否上班" prop="isWork">
            <el-select v-model="infoForm.isWork">
              <el-option
                v-for="option in isWorkList" 
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="备注" prop="remark">
            <el-input v-model="infoForm.remark" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建人" prop="createName">
            <el-input disabled v-model="infoForm.createName" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建时间" prop="createTime">
            <el-date-picker 
              v-model="infoForm.createTime" 
              disabled
              value-format="yyyy-MM-dd" 
              type="date"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form> -->
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table 
        :data="infoForm.items" 
        highlight-current-row 
        :show-header="true" 
        border
        size="mini" 
        :height="'calc(100vh - 263px)'"
        style="width: 100%;"
      >
        <el-table-column 
          v-for="col in detailData.columns" 
          :prop="col.prop" 
          :type="col.type" 
          :label="col.label"
          :width="col.width" 
          :align="col.align ? col.align : 'center'" 
          :minWidth="col.minWidth || ''"
          :formatter="col.formatter" 
          :key="col.prop" 
          :disabled="true" 
          class="required" 
        />
      </el-table>
    </div>
  </div>
</template>
<script>
  import { 
    getWorkDateInfo, 
    addWorkDate, 
    updateWorkDate,
    newWorkDate 
  } from "@/api/hr/workDate";
  import { mapGetters } from 'vuex';
  import { dateFormat } from "@/utils";
  import detailData from "./detailData";

  export default {
    name: 'WorkDateInfo',
    props: {
      year1: {
        type: Number,
        default: ""
      },
      month1: {
        type: String,
        default: ""
      },
      optype: {
        type: String,
        default: 'add'
      }
    },
    data() {
      return {
        height: 'calc(100vh - (30 + 79 + 29 + 79 + 40))',
        // height: 'calc(100vh - (30 + 79 + 29 + 79 + 40 + 85))',
        detailData: detailData(this),
        isWorkList: [
          { label: "是", value: "Y" },
          { label: "否", value: "N" }
        ],
        infoForm: {
          createBy: "",
          createName: "",
          createTime: "",
          id: "",
          isWork: "",
          items: [],
          oid: "",
          remark: "",
          serialNo: null,
          updateBy: "",
          updateName: "",
          updateTime: "",
          weekDay: "",
          workDate: "",
          year1: null
        },
        infoType: this.optype,
        rules: {},
      }
    },
    computed: {
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
      },
      ...mapGetters(['userInfo'])
    },
    created() {
      if(this.optype === "Add") {
        newWorkDate({ year1: dateFormat(new Date(), "yyyy") }).then(res => {
          // res.data.items.forEach(item => {
          //   if(item.workDate.split("-")[1] === this.month1) {
          //     this.infoForm.items.push(item);
          //   }
          // })
          this.infoForm.items.push(...res.data.items);
        });
        this.infoForm.createName = this.userInfo.realName;
        this.infoForm.createBy = this.userInfo.userId;
        this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      }
    },
    mounted() {
      this.getData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if(this.year1) {
          getWorkDateInfo({ year1: this.year1 }).then(res => {
            if (res.data) {
              res.data.items.forEach(item => {
                if(item.workDate.split("-")[1] === this.month1) {
                  this.infoForm.items.push(item);
                }
              })
              for (let key in this.infoForm) {
                if(key !== items) {
                  this.infoForm[key] = res.data[key];
                }
              };
            };
          });
        };
      },
      validate() {
        return true;
      },
      // 保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
        .then(() => {
          if (this.validate()) {
            if (this.infoType === 'Add') { // 新增保存
              addWorkDate(this.infoForm).then(res => {
                if (res) {
                  this.$message({
                    type: 'success',
                    message: '新增成功'
                  })
                  for (let key in this.infoForm) {
                    this.infoForm[key] = res.data[key]
                  }
                  this.infoType = 'Update';
                } else {
                  this.$message({
                    type: 'error',
                    message: '保存失败!'
                  })
                }
              })
            } else if (this.infoType === 'Update') { // 修改/保存
              //更新时间
              this.infoForm.updateTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
              //初始化 更新人
              this.infoForm.updateName = this.userInfo.realName;
              this.infoForm.updateBy = this.userInfo.userId;
              updateWorkDate(this.infoForm).then(res => {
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