<template>
  <the-page>
    <el-card class="box-card x-table-card" shadow="never" header="企业出货数据清洗">
      <div style="margin-bottom: 20px">
        <edit-form ref="vcEditForm"></edit-form>
      </div>
      <table-card
        ref="tableCard"
        v-loading="loading"
        class="noBox x-table-card--normal"
        border
        stripe
        showSelection
        size="small"
        :extraBtns="btnGroup"
        :paginationParam="paginationParam"
        :columns="oriData.tableData.columns"
        :form="oriData.form"
        @currentChange="handleRowClick"
        @currentChangeBefore="handleChangeBefore"
        @extraBtnAction="handleToolBtnClick"
        btnGroup="refresh,search"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        height="360"
        :getList="fetchData">
      </table-card>
    </el-card>
    <el-dialog title="批量修改" width="600px" :visible.sync="dialogCd" >
      <el-form style="padding-top:30px" :model="changeDataForm" label-width="120px">
        <el-form-item label="关务备注">
          <el-radio-group v-model="changeDataForm.customsRmk">
            <el-row>
              <el-col :span="12"><el-radio label="一般贸易（自己报关）">一般贸易（自己报关）</el-radio></el-col>
              <el-col :span="12"><el-radio label="加工贸易（自己报关）">加工贸易（自己报关）</el-radio></el-col>
            </el-row>
            <el-row style="margin-top:10px;">
              <el-col :span="12"><el-radio label="一般贸易（发外报关）">一般贸易（发外报关）</el-radio></el-col>
              <el-col :span="12"><el-radio label="加工贸易（发外报关）">加工贸易（发外报关）</el-radio></el-col>
            </el-row>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="外发报关行编码">
          <el-input size="small" style="width:320px" v-model.trim="changeDataForm.outEntryNo"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogCd = false">取 消</el-button>
        <el-button type="primary" @click="changeFData">确 定</el-button>
      </span>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/sasDeclShipmentInfo'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import EditForm from './EditForm'

export default {
  name: 'ShipmentDataCleaning',
  components: {
    ThePage,
    TableCard,
    EditForm
  },
  watch: {
    dialogCd (v) {
      if (v === false) {
        this.changeDataForm = {
          customsRmk: '',
          outEntryNo: ''
        }
      }
    }
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImport: false,
      infoStatus: 'edit',
      infoItem: {},
      queryFormD: {},
      changeDataForm: {
        customsRmk: '',
        outEntryNo: ''
      },
      dialogCd: false,
      paginationParam: {
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
      },
      btnGroup: [
        // { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'success' },
        {
          key: 'Delete',
          label: '删除',
          type: 'danger',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => ['2', '3', '4'].includes(el.chkStatus)) >= 0
            } else {
              return true
            }
          }
        },
        {
          key: 'Freeze',
          label: '冻结',
          type: 'warning',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => ['2', '4'].includes(el.chkStatus)) >= 0
            } else {
              return true
            }
          }
        },
        { key: 'Export', label: '导出', type: 'primary' },
        {
          key: 'Split',
          label: '自动分单',
          type: 'primary',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => el.chkStatus !== '1') >= 0
            } else {
              return true
            }
          }
        },
        {
          key: 'ChangeDate',
          label: '批量设置',
          type: 'primary',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => el.chkStatus !== '1') >= 0
            } else {
              return true
            }
          }
        },
      ],
    }
  },
  computed: {
    onlyEdit: function () {
      return this.infoStatus === 'edit'
    },
    onlyAdd: function () {
      return this.infoStatus === 'add'
    }
  },
  methods: {
    fetchData (params) {
      this.queryFormD = params
      return api.selectSasDeclShipmentInfo(params)
    },
    // deleteData: api.deleteSasDeclShipmentInfoByList,
    getData () {
      this.$refs.vcEditForm.reset()
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    getInfo (id) {
      if (id) {
        api.viewInfo(id).then(res => {
          this.$refs.vcEditForm.setValue(res.data)
        })
      }
    },
    getSelectedIds () {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard.getSelectedRows() || []).map(el => el.oid)
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    changeFData () {
      if (this.changeDataForm.customsRmk === '' && this.changeDataForm.outEntryNo === '') {
        this.dialogCd = false
      } else {
        this.getSelectedIds().then(ids => {
          api.modifyByList(ids, this.changeDataForm).then(res => {
            this.getData()
            this.$message.success('设置成功！')
            this.dialogCd = false
          })
        })
      }
    },
    handleRowClick (row, event, column) {
      console.log('setValues', 'handleRowClick')
      // this.getInfo(row.oid)
      this.$refs.vcEditForm.reset()
      this.$refs.vcEditForm.setValues(row)
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.$refs.vcEditForm.hasChanged()) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.handleSave()
        }).catch(() => {
          next()
        })
      } else {
        next()
      }
    },
    // 导出
    handleExport () {
      api.exportExcel(this.queryFormD)
    },
    // 冻结
    handleFreeze () {
      this.getSelectedIds().then(ids => {
        api.freezeByList(ids).then(res => {
          this.getData()
          this.$message.success('冻结成功！')
        })
      })
    },
    // 自动分单
    handleSplit () {
      this.getSelectedIds().then(ids => {
        api.autoPartSheetByList(ids).then(res => {
          this.getData()
          this.$message.success('分单成功！')
        })
      })
    },
    handleAdd () {
      this.infoStatus = 'add'
      this.$refs.vcEditForm.reset()
    },
    handleDelete () {
      this.getSelectedIds().then(ids => {
        api.deleteSasDeclShipmentInfoByList(ids).then(res => {
          this.getData()
          this.$message.success('删除成功！')
        })
      })
    },
    handleSave (res) {
      this.$refs.vcEditForm.save().then(res => {
        this.getData()
      })
    },
    handleChangeDate () {
      this.dialogCd = true
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>
