<template>
  <div class="formBox topForm infoPage">
    <div class="formBox-title">
      <span>单证复核流程-{{infoTitle}}</span>
    </div>
    <el-form
      style="padding-bottom: 0;"
      ref="infoForm"
      :model="infoForm"
      :rules="rules"
      :disabled="infoType === 'View'"
      label-width="100px"
      size="small"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="流程名称" prop="reviewrName">
            <el-input :maxlength="20" v-model="infoForm.reviewrName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="复核类型" prop="reviewrType">
            <x-filter-select v-model="infoForm.reviewrType" :list="reviewrTypeList"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="状态" prop="status">
            <!-- <x-filter-select v-model="infoForm.status" :list="reviewrStatusList"></x-filter-select> -->
            <el-select v-model="infoForm.status">
              <el-option
                v-for="item in reviewrStatusList"
                :key="item.id"
                :value="item.id"
                :label="item.text"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="创建人员" prop="createName">
            <el-input v-model="infoForm.createName" disabled></el-input>
          </el-form-item>
        </el-col>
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
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="修改时间" prop="updateTime">
            <el-input v-model="infoForm.updateTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row style="text-align: center">
      <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存表头</el-button>
      <el-button @click="backList" type="defalut" size="small">返回</el-button>
    </el-row>
    <el-divider content-position="left">流程队列</el-divider>
    <div class="empty-tip" v-if="!infoForm.oid">
      <el-link :underline="false">请先保存表头</el-link>
    </div>
    <div class="flowStep-box" v-if="infoForm.oid">
      <el-row class="mannager-box">
        <span class="label-span">高阶主管：{{ bakMannagerForm.reviewrId || '暂无' }}</span>
        <el-link
          class="stepTitle"
          v-if="bakMannagerForm.oid"
          :underline="false"
          icon="el-icon-user"
        >{{bakMannagerForm.reviewrName}}</el-link>
        <el-link
          class="stepTitle"
          v-if="bakMannagerForm.oid"
          :underline="false"
          icon="el-icon-message"
        >{{bakMannagerForm.reviewrEmail}}</el-link>
        <slot v-if="infoType !== 'View'">
          <el-button
            class="mannager-btns"
            v-if="bakMannagerForm.oid"
            @click="handleEditMannager"
            type="primary"
            size="mini"
            icon="el-icon-edit"
          ></el-button>
          <el-button
            class="mannager-btns"
            v-if="!bakMannagerForm.oid"
            @click="handleAddMannager"
            type="primary"
            size="mini"
            icon="el-icon-plus"
          >添加高阶主管</el-button>
        </slot>
      </el-row>
      <el-divider></el-divider>
      <el-steps direction="vertical" :active="activeIndex">
        <el-step :key="item.oid" v-for="(item, index) in stepList">
          <div class="step-title-div" slot="title">
            <span class="step-title-span">{{item.queueName || '暂无'}}</span>
            <el-link
              class="stepNodeTitle"
              v-if="item.node === '1'"
              :underline="false"
              icon="el-icon-circle-plus-outline"
            >{{'节点'}}</el-link>
            <el-button
              @click="handleEditReviewPerson(item,index)"
              v-if="personEditVisble(index)"
              type="primary"
              size="mini"
              icon="el-icon-edit"
            ></el-button>
            <el-button
              @click="handleDeleteReviewPerson(item,index)"
              v-if="personDelVisble(index)"
              type="danger"
              size="mini"
              icon="el-icon-delete"
            ></el-button>
          </div>
          <template #description>
            <el-card v-if="!item.oid || personEditingIndex === index">
              <el-form
                :model="item"
                :id="'flowPersonForm'+index"
                :name="'flowPersonForm'+index"
                :ref="'flowPersonForm'+index"
                :rules="setpRules"
                label-width="100px"
                size="mini"
              >
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="列表名称" prop="queueName" >
                      <el-input v-model.trim="item.queueName"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="节点" prop="node">
                      <el-select v-model="item.node" placeholder="请选择">
                        <el-option
                          v-for="item in nodeOptions"
                          :key="item.node"
                          :label="item.label"
                          :value="item.node"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-button
                      style="margin-left: 20px;"
                      @click="handleSaveReviewPerson(item,index)"
                      type="primary"
                      size="mini"
                    >保存</el-button>
                    <el-button
                      v-if="personEditingIndex !== null"
                      style="margin-left: 20px;"
                      @click="cancelPerson(item,index)"
                      size="mini"
                    >取消</el-button>
                  </el-col>
                </el-row>
              </el-form>
            </el-card>

            <div class="label-div"  v-if="item.oid && personEditingIndex !== index">
              <!-- <el-link icon="el-icon-message">{{item.reviewrEmail}}</el-link> -->
              <p>
                <span>创建人员: {{item.createName}}</span>
                <span>创建时间: {{item.createTime}}</span>
                <span>修改人员: {{item.updateName}}</span>
                <span>修改时间: {{item.updateTime}}</span>
              </p>
            </div>
            <review-flow-info-person
              v-if="item.oid"
              :person-list="item.personList"
              :personArr="personArr"
              :nodeOid="item.oid"
              :settingOid="oid"
              :reviewrLevel="item.reviewrLevel"
              :infoType="infoType"
              @formSave="getData"
            />
          </template>
        </el-step>
      </el-steps>
    </div>
    <el-dialog
      title="添加主管"
      :modal-append-to-body="false"
      @close="handleDialogMannagerClose"
      :visible.sync="dialogMannagerVisible"
      width="800px"
    >
      <el-form
        ref="mannagerForm"
        :model="mannagerForm"
        :rules="setpRules"
        size="small"
        label-width="80px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="名称" prop="reviewrId">
              <x-filter-select
                @change="handleReviewrIdChange(mannagerForm)"
                size="small"
                v-model="mannagerForm.reviewrId"
                :list="personArr"
              ></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="reviewrEmail">
              <el-input v-model.trim="mannagerForm.reviewrEmail"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center;">
          <el-button @click="handleSaveMannager" size="small" type="primary">保存</el-button>
          <el-button @click="dialogMannagerVisible = false" size="small" type="defalut">取消</el-button>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import * as api from '@/api/sas/reviewFlowSetting'
import * as personApi from '@/api/sas/reviewSettingPerson'
import * as nodeApi from '@/api/sas/reviewSettingNode'
// import validator from '@/utils/validateFn'
import { getDictionary } from '@/api/redis'
import { getSelectReviewrTypeList } from '@/api/sas/reviewSetting'
import { getPushDownReviewr } from '@/api/sas/reviews'
import ReviewFlowInfoPerson from './ReviewFlowInfoPerson'

const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  name: 'ReviewFlowInfo',
  components: {
    ReviewFlowInfoPerson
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
  data () {
    return {
      noEmpty,
      dialogMannagerVisible: false,
      infoForm: {
        oid: '',
        reviewrName: '',
        reviewrType: '',
        status: 'A',
        createName: '',
        createTime: '',
        updateName: '',
        updateTime: ''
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
        oid: '',
        reviewrName: '',
        reviewrId: '',
        reviewrEmail: '',
        reviewrLevel: 1,
        createName: '',
        createTime: '',
        updateName: '',
        updateTime: '',
        parentoid: ''
      },
      mType: '',
      mannagerForm: {
        oid: '',
        reviewrName: '',
        reviewrId: '',
        reviewrEmail: '',
        reviewrLevel: 9, // 高阶主管默认级别 9
        createName: '',
        createTime: '',
        updateName: '',
        updateTime: '',
        parentoid: '',
        settingOid: this.oid,
      },
      bakMannagerForm: {},
      bakPersonForm: {},
      dialogMannagerKey: '',
      stepList: [],
      nodeList: [],
      personEditingIndex: null, // 处于修改状态的人员序号
      nodeOptions: [{
        node: '1',
        label: '是'
      }, {
        node: '0',
        label: '否'
      }]
    }
  },
  computed: {
    activeIndex () {
      return this.stepList.length
    },
    infoTitle () {
      return { 'Add': '新增', 'Update': '修改', 'View': '查阅' }[this.infoType] || ''
    },
  },
  methods: {
    // 修改、查阅获取数据
    getData () {
      if (this.oid) {
        this.stepList = []
        api.getReviewFlowInfo(this.oid).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key]
            }
            // 加载复核队列
            this.getPersonList(this.oid)
          }
        })
      }
    },
    // 获取复核人员队列
    getPersonList (id) {
      if (id) {
        let params = {
          parentoid: id
        }
        nodeApi.getReviewSettingNode(params).then(res => {
          if (res.data) {
            res.data.map(item => {
              this.$set(this.stepList, item.reviewrLevel - 1, item) // 确保添加元素可响应
            })
            if (this.stepList.length < 8 && this.infoType !== 'View') { // 流程最多8级
              let newStepItem = Object.assign({}, this.baseForm)
              newStepItem.reviewrLevel = this.stepList.length + 1
              this.stepList.push(newStepItem)
            }
          }
        })
        let oids = {
          oid: id
        }
        personApi.selectMaxReviewrLevel(oids).then(res => {
          if (res.data) {
            this.bakMannagerForm = Object.assign({}, res.data)
          }
        })
      }
    },
    // 表头保存
    handleSave () {
      this.$refs.infoForm.validate((valid, errorFiled) => {
        if (valid) {
          if (this.infoType === 'Add') { // 新增表头保存
            api.addReviewFlow(this.infoForm).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '表头保存成功'
                })
                for (let key in this.infoForm) {
                  this.infoForm[key] = res.data[key]
                }
                this.infoType = 'edit'
                // 新增保存成功显示复核队列
                this.stepList.push(Object.assign({}, this.baseForm))
                this.oid = res.data.oid
              }
            })
          } else if (this.infoType === 'Update') { // 修改表头保存
            api.updateReviewFlow(this.infoForm).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '表头修改成功'
                })
                for (let key in this.infoForm) {
                  this.infoForm[key] = res.data[key]
                }
              }
            })
          }
        }
      })
    },
    // 保存复核人员
    handleSaveReviewPerson (item, index) {
      if (!this.bakMannagerForm.oid) {
        this.$message({
          type: 'warning',
          message: '请先添加高阶主管'
        })
        return
      }
      if (item) {
        this.$refs['flowPersonForm' + index][0].validate((valid, errorFiled) => {
          if (valid) {
            if (!item.oid) { // 新增保存
              let data = Object.assign({}, item)
              data.reviewrName = this.getRealNameById(data.reviewrId)
              data.parentoid = this.infoForm.oid
              // personApi.addReviewSettingPerson(data).then(res => {
              nodeApi.addReviewSettingNode(data).then(res => {
                if (res.data) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$set(this.stepList, index, res.data)
                  // 保存成功增加一个人员步骤
                  if (this.stepList.length < 8) { // 流程最多8级
                    let newStepItem = Object.assign({}, this.baseForm)
                    newStepItem.reviewrLevel = this.stepList.length + 1
                    this.personEditingIndex = null
                    // this.stepList.push(newStepItem)
                    this.getData()
                  }
                }
              })
            } else { // 修改保存
              let data = Object.assign({}, item)
              data.reviewrName = this.getRealNameById(data.reviewrId)
              data.parentoid = this.infoForm.oid
              // personApi.updateReviewSettingPerson(data).then(res => {
              nodeApi.updateReviewSettingNode(data).then(res => {
                if (res.data) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$nextTick(function () {
                  // this.$set(this.stepList, index, res.data)
                    this.personEditingIndex = null
                    this.getData()
                  })
                }
              })
            }
          }
        })
      }
    },
    // 复核人员编辑按钮点击事件
    handleEditReviewPerson (item, index) {
      if (this.personEditingIndex !== index && this.personEditingIndex !== null) { // 当前人员编辑状态切换到其他人员的编辑，还原上一个人员的信息
        this.$set(this.stepList, this.personEditingIndex, this.bakPersonForm)
      }
      this.bakPersonForm = Object.assign({}, item)
      this.personEditingIndex = index
    },
    // 修改取消还原信息
    cancelPerson (item, index) {
      this.$set(this.stepList, index, this.bakPersonForm)
      this.personEditingIndex = null
    },
    // 删除复核人员
    handleDeleteReviewPerson (item, index) {
      if (item.oid) {
        // personApi.deleteReviewSettingPerson(item.oid).then(res => {
        nodeApi.deleteReviewSettingNode(item.oid).then(res => {
          this.$message({
            type: 'success',
            message: '删除成功'
          })
          if (index === 7) {
            let emptyPerson = Object.assign({}, this.baseForm)
            emptyPerson.reviewrLevel = index + 1
            this.$set(this.stepList, index, emptyPerson)
          } else {
            this.stepList.splice(index, 1)
            this.stepList[this.stepList.length - 1].reviewrLevel = this.stepList.length
          }
        })
      }
    },
    // 添加高阶主管按钮事件
    handleAddMannager () {
      this.mannagerForm.reviewrId = ''
      this.mannagerForm.reviewrEmail = ''
      this.dialogMannagerVisible = true
    },
    // 保存高阶主管
    handleSaveMannager () {
      this.$refs.mannagerForm.validate((valid, errorFiled) => {
        if (valid) {
          let data = Object.assign({}, this.mannagerForm)
          data.parentoid = this.infoForm.oid
          data.reviewrName = this.getRealNameById(data.reviewrId)
          if (!data.oid) { // 新增
            personApi.addReviewSettingPerson(data).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                for (let key in this.mannagerForm) {
                  this.mannagerForm[key] = res.data[key]
                }
                this.bakMannagerForm = Object.assign({}, this.mannagerForm)
                this.dialogMannagerVisible = false
              }
            })
          } else { // 修改
            personApi.updateReviewSettingPerson(data).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '修改成功'
                })
                for (let key in this.mannagerForm) {
                  this.mannagerForm[key] = res.data[key]
                }
                this.bakMannagerForm = Object.assign({}, this.mannagerForm)
                this.dialogMannagerVisible = false
              }
            })
          }
        }
      })
    },
    // 修改高阶主管
    handleEditMannager () {
      this.dialogMannagerVisible = true
    },
    // 删除高阶主管
    handleDeleteMannager () {
      personApi.deleteReviewSettingPerson(this.mannagerForm.oid).then(res => {
        this.$message({
          type: 'success',
          message: '删除成功'
        })
        for (let key in this.mannagerForm) {
          if (key !== 'reviewrLevel') {
            this.mannagerForm[key] = ''
          }
        }
        this.bakMannagerForm = Object.assign({}, this.mannagerForm)
      })
    },
    // 关闭弹窗清除表单清除验证
    handleDialogMannagerClose () {
      this.$refs.mannagerForm.clearValidate()
    },
    // 返回
    backList () {
      this.$emit('handleCancel', false)
    },
    // 流程人员是否可修改
    personEditVisble (index) {
      if (this.stepList[index]) {
        return this.infoType !== 'View' && this.stepList[index].oid !== ''
      }
    },
    // 流程人员是否可删除
    personDelVisble (index) {
      if (this.stepList[index]) {
        let isLastItem = false
        if (this.stepList[index].oid !== '' && (this.stepList.length - 1) === index) {
          isLastItem = true
        }
        if (this.stepList[index + 1]) {
          if (this.stepList[index + 1].oid === '' && this.stepList[index].oid !== '') {
            isLastItem = true
          }
        }
        return this.infoType !== 'View' && isLastItem
      }
    },
    // 选择用户时获取用户默认邮箱
    handleReviewrIdChange (item) {
      if (item.reviewrId && this.personArr.length > 0) {
        for (let i = 0; i < this.personArr.length; i++) {
          if (this.personArr[i].id === item.reviewrId) {
            item.reviewrEmail = this.personArr[i].email
            break
          }
        }
      }
    },
    // 根据id获取对应名称
    getRealNameById (id) {
      if (id && this.personArr.length > 0) {
        let realName = ''
        for (let i = 0; i < this.personArr.length; i++) {
          if (this.personArr[i].id === id) {
            realName = this.personArr[i].text
            break
          }
        }
        return realName
      } else {
        return ''
      }
    }
  },
  mounted () {
    let p1 = getDictionary('REVIEW_SETTING_STATUS')
    let p2 = getSelectReviewrTypeList()
    Promise.all([p1, p2]).then(res => {
      this.reviewrStatusList = res[0].data['REVIEW_SETTING_STATUS']
      this.reviewrTypeList = res[1].data
      this.$nextTick(function () {
        this.getData()
      })
    })
    if (this.personArr.length === 0) {
      getPushDownReviewr().then(res => {
        this.personArr = res.data
      })
    }
  }
}
</script>
<style lang="scss" scoped>
::v-deep{
  .el-step__description.is-finish{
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
