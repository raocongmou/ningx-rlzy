<template>
  <div style="margin-bottom: 20px">
    <div style="margin-bottom: 10px" v-if="infoType !== 'View'">
      <el-button size="mini" type="primary" @click="handleAddPerson()">新增</el-button>
      <el-button size="mini" type="primary" @click="handleEditPerson()">修改</el-button>
      <el-button size="mini" type="primary" @click="handleDelPerson()">删除</el-button>
    </div>
    <div style="width: 90%">
      <el-table
        ref="'tableCard"
        :data="personList"
        stripe
        border
        highlight-current-row
        height="auto"
        class="noBox"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        @current-change="handleCurrentChange"
      >
        <el-table-column prop="reviewrId" label="复核者"></el-table-column>
        <el-table-column prop="reviewrName" label="复核者名称"></el-table-column>
        <el-table-column prop="reviewrEmail" label="复核者邮箱" width="160px"></el-table-column>
        <el-table-column prop="createName" label="创建人员"></el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160px"></el-table-column>
        <el-table-column prop="updateName" label="修改人员"></el-table-column>
        <el-table-column prop="updateTime" label="修改时间" width="160px"></el-table-column>
      </el-table>
    </div>

    <el-dialog
      :visible.sync="dialogVisible"
      title="复核人员"
      width="800px"
      append-to-body
    >
      <el-form
        ref="personForm"
        :model="personForm"
        :rules="personRules"
        size="small"
        label-width="100px"
      >
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="复核名称" prop="reviewrId">
              <x-filter-select
                @change="handleReviewrIdChange(personForm.reviewrId)"
                size="mini"
                v-model="personForm.reviewrId"
                :list="personArr"
              ></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="复核者邮箱" prop="reviewrEmail">
              <el-input v-model.trim="personForm.reviewrEmail"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center">
          <el-button @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="dialogVisible=false" type="defalut" size="small">返回</el-button>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import * as api from '@/api/sas/reviewSettingPerson'
const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  name: 'ReviewFlowInfoPerson',
  props: {
    personList: {
      type: Array,
      default: () => []
    },
    personArr: {
      type: Array,
      default: () => []
    },
    nodeOid: String,
    settingOid: String,
    reviewrLevel: Number,
    infoType: String
  },
  data () {
    return {
      currentRow: null,
      personForm: {
        oid: '',
        settingOid: this.settingOid,
        parentoid: this.nodeOid,
        reviewrId: '',
        reviewrEmail: '',
        reviewrLevel: this.reviewrLevel,
        reviewrName: ''
      },
      dialogVisible: false,
      personRules: {
        reviewrEmail: [noEmpty],
        reviewrId: [noEmpty],
      },
    }
  },
  methods: {
    handleAddPerson () {
      for (let key in this.personForm) {
        if (!['reviewrLevel', 'parentoid', 'settingOid'].includes(key)) {
          this.personForm[key] = ''
        }
      }
      this.personForm.parentoid = this.nodeOid
      this.dialogVisible = true
    },
    handleEditPerson () {
      if (this.currentRow) {
        this.personForm = Object.assign({}, this.currentRow)
        this.personForm.settingOid = this.settingOid
        this.dialogVisible = true
      } else {
        this.$message.warning('请选择数据!')
      }
    },
    handleDelPerson () {
      if (this.currentRow) {
        this.$confirm(`确定删除当前选中的记录?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          api.deleteReviewSettingPerson(this.currentRow.oid).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.$emit('formSave', this.personForm)
          })
        })
      } else {
        this.$message.warning('请选择数据!')
      }
    },
    handleSave () {
      this.$refs.personForm.validate((valid) => {
        if (valid) {
          this.personForm.reviewrName = this.getRealNameById(this.personForm.reviewrId)
          if (this.personForm.oid === '') {
            api.addReviewSettingPerson(this.personForm).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.$emit('formSave', this.personForm)
              }
            })
          } else {
            api.updateReviewSettingPerson(this.personForm).then(res => {
              if (res.data) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.$emit('formSave', this.personForm)
              }
            })
          }
        }
      })
    },
    handleCurrentChange (row) {
      this.currentRow = row
    },
    // 选择用户时获取用户默认邮箱
    handleReviewrIdChange (reviewrId) {
      if (reviewrId && this.personArr.length > 0) {
        for (let i = 0; i < this.personArr.length; i++) {
          if (this.personArr[i].id === reviewrId) {
            this.personForm.reviewrEmail = this.personArr[i].email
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
  }
}
</script>
