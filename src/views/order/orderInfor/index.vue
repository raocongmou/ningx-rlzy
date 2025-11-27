<template>
  <the-page v-loading="loading">
    <div v-if="!dialogState">
      <div class="formBox topForm">
        <div class="formBox-title"><span>企业订单资料</span></div>
        <el-form ref="infoForm" @validate="validateF" :model="infoForm" :rules="rules" label-width="130px" size="small">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单编号" prop="ordNo">
                <el-input maxlength="40" v-model.trim="infoForm.ordNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业成品料号" prop="gdsMtno">
                <el-input maxlength="32" v-model.trim="infoForm.gdsMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="BOM版本" prop="ucnsVerno">
                <el-input v-model.trim="infoForm.ucnsVerno"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="品牌" prop="brand">
                <el-input v-model.trim="infoForm.brand"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户名称" prop="custNm">
                <el-input v-model.trim="infoForm.custNm"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户PO" prop="poOrderno">
                <el-input v-model.trim="infoForm.poOrderno"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="接单日期" prop="ordDate" class="full-width-datepicker">
                <el-date-picker
                  v-model="infoForm.ordDate"
                  :picker-options="pickerStart"
                  @change="setEndDate"
                  value-format="yyyy-MM-dd"
                  type="date">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="出货日期" prop="shipDate" class="full-width-datepicker">
                <el-date-picker
                  v-model="infoForm.shipDate"
                  :picker-options="pickerEnd"
                  @change="setStartDate"
                  value-format="yyyy-MM-dd"
                  type="date">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单数量" prop="ordQty">
                <el-input maxlength="19" v-model.trim="infoForm.ordQty"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单重量" prop="ordWei">
                <el-input v-model.trim="infoForm.ordWei"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单单价" prop="dclUprcAmt">
                <el-input v-model.trim="infoForm.dclUprcAmt"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单币制" prop="dclCurrcd">
                <el-input v-model.trim="infoForm.dclCurrcd"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="备注" prop="rmk">
                <el-input v-model.trim="infoForm.rmk"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业预录入编号" prop="etpsPreentNo">
                <el-input disabled v-model.trim="infoForm.etpsPreentNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="操作人员" prop="createBy">
                <el-input disabled v-model.trim="infoForm.createBy"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="操作时间" prop="updateTime">
                <el-input disabled v-model.trim="infoForm.updateTime"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <!--
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单是否关联手册">
                <el-select v-model="infoForm.isRelateEml">
                  <el-option v-for="item in relateArr"
                  :label="item.text"
                  :value="item.id"
                  :key="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          -->
        </el-form>
      </div>
      <table-card
        ref="tableCard"
        border
        showSelection
        height="360px"
        btnGroup="refresh, search"
        :form="oriData.searchForm"
        :columns="columns"
        noAutoLoad
        @selection-change="handleSeletChange"
        :paginationParam="paginationParam"
        @extraBtnAction="handleToolBtnClick"
        @currentChangeBefore="handleChangeBefore"
        @currentChange="handleRowClick"
        :extraBtns="oriData.btnGroup"
        :getList="fetchData"
        >
        <template v-slot:toolbarBtn>
          <el-button size="mini" title="删除" style="color: red;" @click="handleDelete" icon="el-icon-delete"></el-button>
        </template>
      </table-card>
      <el-dialog title="导入" :visible.sync="dialogImport" width="600px">
        <el-form ref="importForm">
          <el-row>
            <el-col :span="24">
              <el-form-item>
                <UploadAttach
                  ref="upload"
                  name="file"
                  @upLoadCallback="upLoadCallback"
                  accept=".xlsx"
                  :uploadAction="uploadAction"
                  drag
                  placeholder="只能上传xlsx文件，且不超过20M"></UploadAttach>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
    </div>
    <div v-if="dialogState">
      <sc-build v-on:listChild="hiddeChild"></sc-build>
    </div>
    <!--
    <el-dialog title="企业币制转换导入" :visible.sync="dialogState" width="1000px">
      <x-dynamic-form
        ref="sumbitData"
        :inline="true"
        :fields="oriData.FormData"></x-dynamic-form>
    </el-dialog>
    -->
  </the-page>
</template>

<script>
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import UploadAttach from '@/components/UploadAttach'
// import XDynamicForm from '@/components/XDynamicForm'
import * as api from '@/api/erp/erpOrderInfor'
import { verificat } from '@/utils/validate'
import { dateFormat } from '@/utils'
import scBuild from './scBuild.vue'
// eslint-disable-next-line
import { Message, MessageBox } from 'element-ui'

export default {
  name: 'orderInfor',
  components: {
    ThePage,
    TableCard,
    UploadAttach,
    // XDynamicForm,
    scBuild,
  },
  watch: {
    inputType (val) {
      if (val === 'add') {
        this._initD()
      }
    }
  },
  data () {
    const ckOrdQty = (rule, value, callback) => {
      if (value) {
        if (value[0] === '0' && value[1] !== '.') {
          return callback(new Error('数字格式不正确'))
        } else {
          if (verificat.doubleNumberVer(value)) {
            callback()
          } else {
            return callback(new Error('数字格式不正确'))
          }
        }
      } else {
        return callback(new Error('订单数量不能为空'))
      }
    }
    const ckOrdWei = (rule, value, callback) => {
      if (value) {
        if (value[0] === '0' && value[1] !== '.') {
          return callback(new Error('数字格式不正确'))
        } else {
          if (verificat.doubleNumberVer(value)) {
            callback()
          } else {
            return callback(new Error('数字格式不正确'))
          }
        }
      } else {
        callback()
      }
    }
    const h = this.$createElement
    // const _This = this
    return {
      oriData,
      dialogImport: false,
      dialogState: false,
      loading: false,
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/orderInfo/list/import',
      infoForm: {
        oid: '',
        ordNo: '',
        gdsMtno: '',
        ucnsVerno: '',
        brand: '',
        custNm: '',
        poOrderno: '',
        ordDate: '',
        shipDate: '',
        ordQty: '',
        ordWei: '',
        dclUprcAmt: '',
        dclCurrcd: '',
        rmk: '',
        etpsPreentNo: '',
        createBy: '',
        updateTime: '',
      },
      rules: {
        ordNo: [
          { required: true, message: '订单编号不能为空', trigger: 'blur' },
        ],
        gdsMtno: [
          { required: true, message: '成品料号不能为空', trigger: 'blur' },
        ],
        ordQty: [
          { validator: ckOrdQty, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        ordWei: [
          { validator: ckOrdWei, trigger: 'blur' }
        ],
      },
      inputType: '',
      demoObj: {},
      selectArr: [],
      pickerStart: {},
      pickerEnd: {},
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
      columns: [
        { prop: 'gdsSeqno', label: '序号', width: '60px', align: 'center' },
        { prop: 'ordNo', label: '订单编号', width: '80px', align: 'center' },
        { prop: 'gdsMtno', label: '企业成品料号', width: '100px', align: 'center' },
        { prop: 'ucnsVerno', label: 'BOM版本', width: '80px', align: 'center' },
        { prop: 'ordQty', label: '订单数量', width: '80px', align: 'center' },
        { prop: 'ordWei', label: '订单重量', width: '80px', align: 'center' },
        { prop: 'custNm', label: '客户名称' },
        { prop: 'ordDate', label: '接单日期' },
        { prop: 'shipDate', label: '出货日期' },
        {
          prop: 'status',
          label: '状态',
          formatter: (row, column, cellValue, index) => {
            if (cellValue === '已计算') {
              return h('span', {
                style: { color: '#409eff', cursor: 'pointer' },
                on: {
                  click: () => {
                    this.routerPush(row)
                  }
                }
              }, cellValue)
            } else {
              return cellValue
            }
          }
        },
        { prop: 'rmk', label: '备注' },
        { prop: 'updateTime', label: '操作时间', minWidth: 150 },
        { prop: 'createBy', label: '操作人员' },
        { prop: 'etpsPreentNo', label: '企业预录入编号', minWidth: 160 },
        { prop: 'compTime', label: '计算时间', minWidth: 150 },
      ],
    }
  },
  computed: {
    information () {
      return this.$store.getters.userInfo
    },
    createBy () {
      return this.information.userName
    },
  },
  methods: {
    fetchData: api.orderInfoList,
    hiddeChild () {
      this.dialogState = false
      this.$nextTick(() => {
        this.getQuery()
      })
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleAdd () {
      this.clearForm(this.infoForm)
      this.$refs.tableCard.$refs.table.setCurrentRow()
      this._initD()
    },
    formSumbit () {
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.infoForm['oid']) {
            api.orderInfoEdit(this.infoForm).then(res => {
              this.loading = false
              this.demoObj = {}
              this.getQuery()
              this.$message({
                message: '数据修改成功',
                type: 'success'
              })
            }).catch(res => {
              this.loading = false
            })
          } else {
            api.orderInfoAdd(this.infoForm).then(res => {
              this.loading = false
              this.clearForm(this.infoForm)
              this._initD()
              this.demoObj = {}
              this.getQuery()
              this.$message({
                message: '数据新增成功',
                type: 'success'
              })
            }).catch(res => {
              this.loading = false
            })
          }
        }
      })
    },
    handleSave () {
      this.formSumbit()
    },
    handleDelete () {
      if (this.selectArr.length === 0) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        this.$confirm(`确定删除当前选中的${this.selectArr.length}条记录?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let str = []
          for (let i = 0; i < this.selectArr.length; i++) {
            str.push(this.selectArr[i]['oid'])
          }
          api.orderInfoDelect(str.join(',')).then(res => {
            this.$message({
              message: res.message,
              type: 'success',
              dangerouslyUseHTMLString: true
            })
            this.$nextTick(() => {
              this.getQuery()
            })
          })
        })
      }
    },
    handleImport () {
      this.dialogImport = true
    },
    handleExport () {
      let obj = this.$refs.tableCard.$refs.dynamicForm.formData
      let newObj = {
        ordNo: obj['ordNo'] || '',
        gdsMtno: obj['gdsMtno'] || '',
        createTimeStart: obj['inputDate'] ? obj['inputDate'][0] : '',
        createTimeEnd: obj['inputDate'] ? obj['inputDate'][1] : ''
      }
      api.orderInfoExport(newObj)
    },
    handleCalc () {
      if (this.selectArr.length === 0) {
        this.$message.warning('请选择一条需要计算的数据')
      } else {
        let str = []
        let hasMessage = ''
        let noDoMessage = ''
        for (let i = 0; i < this.selectArr.length; i++) {
          if (this.selectArr[i]['etpsPreentNo'] === '' || this.selectArr[i]['etpsPreentNo'] === null) {
            if (this.selectArr[i]['status'] === '已计算') {
              hasMessage += `该订单` + this.selectArr[i]['ordNo'] + `已经计算，是否重新计算<br>`
            }
          } else {
            noDoMessage += '该订单' + this.selectArr[i]['ordNo'] + '已关联手册，不能重新计算!<br>'
          }
          str.push(this.selectArr[i]['oid'])
        }
        if (noDoMessage !== '') {
          MessageBox.alert('<span>' + noDoMessage + '</span>', '信息', {
            confirmButtonText: '确定',
            dangerouslyUseHTMLString: true,
            type: 'warning'
          })
        } else if (hasMessage !== '') {
          this.$confirm(hasMessage, '提示', {
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.computer(str.join(','))
          })
        } else {
          this.computer(str.join(','))
        }
      }
    },
    computer (data) {
      this.loading = true
      api.orderInfoCalc(data).then(res => {
        this.loading = false
        this.$message({
          message: res.message,
          type: 'success',
          dangerouslyUseHTMLString: true
        })
        this.getQuery()
      }).catch(res => {
        this.loading = false
      })
    },
    handleBuild () {
      this.dialogState = true
    },
    _initD () {
      let obj = {
        createBy: this.createBy,
        updateTime: dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
      }
      this.addSetData(this.infoForm, obj)
      this.demoObj = Object.assign({}, this.infoForm)
    },
    addSetData (o, d) {
      for (let i in d) {
        o[i] = d[i]
      }
    },
    clearForm (o) {
      for (let i in o) {
        o[i] = ''
      }
    },
    handleRowClick (row) {
      if (!this.complare()) {
        for (let i in this.infoForm) {
          this.infoForm[i] = row[i]
        }
        this.demoObj = Object.assign({}, this.infoForm)
      }
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.complare() && oldRow) {
        console.log('有修改')
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.demoObj = {}
          this.handleSave()
        }).catch(() => {
          this.demoObj = {}
          next()
        })
      } else {
        next()
      }
    },
    complare () {
      let bol = false
      for (let i in this.demoObj) {
        if (this.demoObj[i] !== this.infoForm[i]) {
          bol = true
          break
        }
      }
      return bol
    },
    validateF () {
      let Timer = setTimeout(() => {
        this.$refs.infoForm.clearValidate()
        clearTimeout(Timer)
      }, 3000)
    },
    getQuery () {
      this.$refs.tableCard.query().then(res => {
        if (res.data.length > 0) {
          this.$nextTick(() => {
            // for (let i in this.infoForm) {
            //   this.infoForm[i] = res.data[0][i]
            // }
            this.demoObj = Object.assign({}, this.infoForm)
            this.$refs.tableCard.$refs.table.setCurrentRow(this.$refs.tableCard.list[0])
          })
        } else {
          this.handleAdd()
        }
      })
    },
    handleSeletChange (val) {
      this.selectArr = val
    },
    upLoadCallback () {
      this.dialogImport = false
      this.demoObj = {}
      this.getQuery()
    },
    setEndDate () {
      this.pickerEnd = Object.assign({}, this.pickerEnd, {
        disabledDate: (time) => {
          let sDate = new Date(Date.parse(this.infoForm.ordDate))
          if (sDate.getFullYear() === time.getFullYear() && sDate.getMonth() === time.getMonth() && sDate.getDate() === time.getDate()) {
            return false
          } else {
            return time.getTime() < sDate
          }
        }
      })
    },
    setStartDate () {
      this.pickerStart = Object.assign({}, this.pickerStart, {
        disabledDate: (time) => {
          let sDate = new Date(Date.parse(this.infoForm.shipDate))
          return time.getTime() > sDate
        }
      })
    },
    routerPush (row) {
      // alert(666666)
      console.log(row)
      this.$router.push({
        path: '/order/orderLoss',
        query: {
          ordNo: row.ordNo,
          gMtno: row.gdsMtno
        }
      })
    }
  },
  created () {
    // this.inputType = 'add'
    this.$nextTick(() => {
      this.getQuery()
    })
  }
}

</script>
<style>
</style>
