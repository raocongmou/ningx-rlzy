<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>{{infoTitle}}-消息发布</span>
      <div>
        <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
        <el-button @click="backList" type="defalut" size="small">返回</el-button>
      </div>
    </div>
    <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
      label-width="100px" size="small">
      <el-row>
        <el-col :span="6">
          <el-form-item label="消息标题" prop="newsTitle">
            <el-input v-model="infoForm.newsTitle" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发布标志" prop="publishFlag">
            <el-radio-group v-model="infoForm.publishFlag" class="serve-radio-group" disabled>
              <el-radio label="Y" value="Y">已发布</el-radio>
              <el-radio label="N" value="N">未发布</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发布人" prop="publishName">
            <el-input disabled v-model="infoForm.publishName" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发布时间" prop="publishTime">
            <el-date-picker v-model="infoForm.publishTime" disabled
              value-format="yyyy-MM-dd" type="date" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="文件名称" prop="fileName">
            <el-input disabled v-model="infoForm.fileName" placeholder="请输入文件名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="1" >
          <el-upload
            action="/api/tscp-filesystem/file/upload/"
            :show-file-list="false"
            :limit="9999"
            :before-upload="beforeFileUpload"
            :on-success=" function(res,file) { return uploadSuccess(res,file) } ">
            <el-button slot = "trigger" size="small" type="primary">上传</el-button>
          </el-upload>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="消息内容" prop="newsContent">
            <el-input v-model="infoForm.newsContent" type="textarea" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
  import { 
    addNews, 
    getNewsInfo, 
    updateNews, 
  } from "@/api/hr/news";
  import { getTime } from '@/utils/getCurrentTime'
  import { mapGetters } from 'vuex'

  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: 'CompanyInfo',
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
      // 获取当前时间
      // const curTime = getTime();
      return {
        noEmpty,
        infoForm: {
          createBy: "",
          createName: "",
          createTime: "",
          fileName: "",//文件名
          fileUrl: "",//存放的地址
          fileUuid: "",
          fromDate: "",
          id: "",
          newsContent: "",//消息内容
          newsTitle: "",//消息标题
          oid: "",
          publishFlag: "",//发布标志 y-已发布 n-未发布
          publishName: "",//发布名称
          publishTime: "",//发布时间
          toDate: "",
          updateBy: "",
          updateName: "",
          updateTime: ""
        },
        infoType: this.optype,
        rules: {
          // companyId: [{ required: true, message: "公司编码不能为空", trigger: "blur" }],
          // companyName: [{ required: true, message: "公司名称不能为空", trigger: "blur" }],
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
      this.infoForm.publishName = this.userInfo.realName;
      this.infoForm.publishFlag = 'N';
    },
    mounted() {
      this.getData();
    },
    methods: {
      beforeFileUpload (file) {
        const isFileSize = file.size / 1024 / 1024 < 50
        if (!isFileSize) {
          this.$message.error('上传文件大小不能超过50M!')
          return false
        }
        return true
      },
      uploadSuccess (response, file) {
        this.infoForm.fileName = response.data[0].fileName
        this.infoForm.fileUuid = response.data[0].fileId
        this.infoForm.fileUrl = response.data[0].fileUrl
        // if(this.infoForm.fileName !== "") {
        //   this.infoForm.fileName = this.infoForm.fileName + response.data[0].fileName.subString(response.data[0].fileName.indexOf("\.")); 
        // }
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          getNewsInfo({ id: this.oid }).then(res => {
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
                this.infoForm['publishTime'] = getTime()
                if (this.infoType === 'Add') { // 新增保存
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()
                  addNews(this.infoForm).then(res => {
                    if (res) {
                      this.$message({
                        type: 'success',
                        message: '新增成功'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                      this.infoType = 'Update'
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
                  updateNews(this.infoForm).then(res => {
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
    .el-textarea__inner {
      height: 200px;
      text-align: left;
      border: 1px solid #e6dede;
      overflow-y: scroll;
      margin-top: 8px;
      font-size: 14px;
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