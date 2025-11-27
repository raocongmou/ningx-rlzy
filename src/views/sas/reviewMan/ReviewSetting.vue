<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>单证复核类型设定</span></div>
      <el-form ref="form" :model="form" label-width="80px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="复核类型" prop="reviewrType">
              <x-filter-select v-model="form.reviewrType" :list="reviewrTypeList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态" prop="status">
              <x-filter-select v-model="form.status" :list="reviewrStatusList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="创建人员" prop="createName">
              <el-input v-model.trim="form.createName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: right">
          <el-button @click="getData" type="primary" size="small">搜索</el-button>
          <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      :extraParam="form"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,delete"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      height="360"
      :deleteList="deleteData"
      :getList="fetchData">
      <div slot="actionColumns" slot-scope="scope">
        <el-button size="mini" plain :type="scope.row.status === 'A'?'warning':'success'" @click="handleAction(scope.row)">{{ scope.row.status === 'A'?'停用':'启用' }}</el-button>
      </div>
    </table-card>
    <el-dialog :visible.sync="dialogEditVisible" :title="editDialogTitle" width="800px">
      <el-form ref="infoForm" :model="infoForm" :rules="rules" label-width="80px" size="small">
        <el-row>
          <el-col :span="12">
            <el-form-item label="复核类型" prop="reviewrType">
              <x-filter-select v-model="infoForm.reviewrType" :list="reviewrTypeList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <x-filter-select v-model="infoForm.status" :list="reviewrStatusList"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center">
          <el-button @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="dialogEditVisible = false" type="defalut" size="small">取消</el-button>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/reviewSetting'
import { getDictionary } from '@/api/common'
const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  name: 'reviewSetting',
  data () {
    const h = this.$createElement
    return {
      form: {
        reviewrType: '',
        status: '',
        createName: ''
      },
      infoForm: {
        reviewrType: '',
        status: 'A'
      },
      optype: 'add',
      editDialogTitle: '',
      dialogEditVisible: false,
      reviewrStatusList: [],
      reviewrTypeList: [],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      ],
      columns: [
        { prop: 'reviewrTypeNm', label: '复核类型', align: 'center' },
        {
          prop: 'statusNm',
          label: '状态',
          align: 'center',
          width: '80px;',
          formatter: (row, column, cellValue, index) => {
            return h('span', { class: row.status === 'A' ? 'success-span' : 'danger-span' }, cellValue)
          }
        },
        { prop: 'createName', label: '创建人员', align: 'center', width: '120px;' },
        { prop: 'createTime', label: '创建时间', align: 'center', width: '160px;' },
        { prop: 'updateName', label: '修改人员', align: 'center', width: '120px;' },
        { prop: 'updateTime', label: '修改时间', align: 'center', width: '160px;' },
      ],
      rules: {
        reviewrType: [noEmpty],
        status: [noEmpty],
      }
    }
  },
  methods: {
    fetchData: api.getReviewrSettingTypeList,
    deleteData: api.deleteReviewrSettingTypeList,
    getData () {
      this.$refs.tableCard.query()
    },
    resetForm () {
      this.$refs.form.resetFields()
    },
    handleSave () {
      this.$refs.infoForm.validate((valid, errorFiled) => {
        if (valid) {
          api.addReviewrSettingType(this.infoForm).then(res => {
            if (res.data) {
              this.$message({
                type: 'success',
                message: '新增成功'
              })
              this.dialogEditVisible = false
              this.getData()
            }
          })
        }
      })
    },
    // 新增
    handleAdd () {
      this.optype = 'add'
      this.editDialogTitle = '新增'
      this.infoForm.reviewrType = ''
      this.infoForm.status = 'A'
      this.dialogEditVisible = true
    },
    // 修改
    handleUpdate () {
      this.optype = 'edit'
      this.editDialogTitle = '修改'
      this.dialogEditVisible = true
    },
    // 启用 停用操作
    handleAction (row) {
      if (row.oid) {
        const data = {
          oid: row.oid,
          reviewrType: row.reviewrType,
          status: row.status === 'A' ? 'D' : 'A'
        }
        api.updateReviewrSettingType(data).then(res => {
          if (res.code === 1) {
            this.$message({
              type: 'success',
              message: row.status === 'A' ? '停用成功' : '启用成功'
            })
            this.getData()
          }
        })
      }
    },
    handleToolBtnClick (key) {
      switch (key) {
        case 'Add':
          this.handleAdd()
          break
        case 'Update':
          this.handleUpdate()
      }
    }
  },
  mounted () {
    getDictionary('REVIEW_SETTING_TYPE,REVIEW_SETTING_STATUS').then(res => {
      if (res.data) {
        this.reviewrStatusList = res.data['REVIEW_SETTING_STATUS']
        this.reviewrTypeList = res.data['REVIEW_SETTING_TYPE']
      }
    })
  }
}
</script>
<style lang="scss" scoped>
  .success-span {
    color: #67c23a;
  }
  .danger-span {
    color: #f56c6c;
  }
</style>
