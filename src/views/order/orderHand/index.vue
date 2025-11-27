<template>
  <the-page v-loading="loading">
    <div>
      <div class="formBox topForm">
        <div class="formBox-title"><span>手册关联订单</span></div>
        <el-form ref="infoForm" @validate="validateF" :model="infoForm" :rules="rules" label-width="130px" size="small">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单编号" prop="ordNo">
                <x-filter-select hiddenId v-model="infoForm.ordNo" :list="numArr"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业预录入编号" prop="etpsPreentNo">
                <x-filter-select hiddenId v-model="infoForm.etpsPreentNo" :list="etpArr"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="备注">
                <el-input v-model.trim="infoForm.rmk"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业成品料号" prop="gdsMtno">
                <el-input maxlength="32" @blur="orderHandzlInfor" @keyup.enter.native="orderHandzlInfor"
                          v-model.trim="infoForm.gdsMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="BOM版本">
                <el-input disabled v-model.trim="infoForm.ucnsVerno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户名称">
                <el-input disabled v-model.trim="infoForm.custNm"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="接单日期">
                <el-input disabled v-model.trim="infoForm.ordDate"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单数量">
                <el-input disabled v-model.trim="infoForm.ordQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单重量">
                <el-input disabled v-model.trim="infoForm.ordWei"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="操作人员">
                <el-input disabled v-model.trim="infoForm.createBy"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="操作时间">
                <el-input disabled v-model.trim="infoForm.updateTime"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <table-card
        ref="tableCard"
        border
        showSelection
        btnGroup="refresh, search"
        :form="searchForm"
        :columns="oriData.columns"
        noAutoLoad
        @selection-change="handleSeletChange"
        :paginationParam="paginationParam"
        @extraBtnAction="handleToolBtnClick"
        @currentChangeBefore="handleChangeBefore"
        @currentChange="handleRowClick"
        :extraBtns="oriData.btnGroup"
        :getList="fetchData">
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
    <el-dialog :visible.sync="dialogState" width="400px" title="请输入企业预录入编号">
      <el-form>
        <el-row>
          <el-col :span="24">
            <el-form-item label="">
              <x-filter-select hiddenId v-model.trim="models" :list="etpArr"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogState = false">取消</el-button>
        <el-button @click="calcFun" type="primary" :loading="calcLoad">确 定</el-button>
      </div>
    </el-dialog>
  </the-page>
</template>

<script>
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import UploadAttach from '@/components/UploadAttach'
import * as api from '@/api/erp/erpOrderInfor'
import { dateFormat } from '@/utils'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  name: 'orderHand',
  components: {
    ThePage,
    TableCard,
    UploadAttach,
    XFilterSelect
  },
  watch: {
    inputType (val) {
      if (val === 'add') {
        this._initD()
      }
    },
    'infoForm.ordNo' (val) {
      if (val) {
        this.orderHandzlInfor()
      }
    },
  },
  data () {
    return {
      oriData,
      dialogImport: false,
      dialogState: false,
      loading: false,
      calcLoad: false,
      queue: true,
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/orderEml/list/import',
      infoForm: {
        oid: '',
        ordNo: '', // 订单编号
        etpsPreentNo: '', // 企业预录入编号
        rmk: '', // 备注
        ucnsVerno: '', // BOM版本
        gdsMtno: '', // 成品料号
        custNm: '', // 客户名称
        ordDate: '', // 接单日期
        shipDate: '', // 出货日期
        ordQty: '', // 订单数量
        ordWei: '', // 订单重量
        updateTime: '', // 操作时间
        createBy: '', // 操作人员
      },
      rules: {
        ordNo: [
          { required: true, message: '商品编码不能为空', trigger: 'blur' },
        ],
        gdsMtno: [
          { required: true, message: '企业成品料号不能为空', trigger: 'blur' },
        ],
        etpsPreentNo: [
          { required: true, message: '企业预录入编号不能为空', trigger: 'blur' },
        ],
      },
      inputType: '',
      demoObj: {},
      selectArr: [],
      numArr: [],
      etpArr: [],
      models: '',
      searchForm: [
        {
          name: 'ordNo',
          label: '订单编号',
          type: 'select',
          value: '',
          valueList: [],
        },
        {
          name: 'etpsPreentNo',
          label: '企业预录入编号',
          type: 'select',
          value: '',
          valueList: [],
        },
        {
          name: 'inputDate',
          groupName: ['createTimeStart', 'createTimeEnd'],
          label: '操作时间',
          type: 'daterange',
        },
      ],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0,
      },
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
    fetchData: api.orderHandList,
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
            api.orderHandEdit(this.infoForm).then(res => {
              this.loading = false
              this.demoObj = {}
              this.getQuery()
              this.$message({
                message: '数据修改成功',
                type: 'success',
              })
            }).catch(res => {
              this.loading = false
            })
          } else {
            api.orderHandAdd(this.infoForm).then(res => {
              this.loading = false
              this.clearForm(this.infoForm)
              this._initD()
              this.demoObj = {}
              this.getQuery()
              this.$message({
                message: '数据新增成功',
                type: 'success',
              })
            }).catch(res => {
              this.loading = false
            })
          }
        }
      })
    },
    handleSave () {
      let Timer = setTimeout(() => {
        if (this.queue) {
          this.formSumbit()
        } else {
          this.queue = true
        }
        clearTimeout(Timer)
      }, 300)
    },
    handleDelete () {
      if (this.selectArr.length === 0) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        this.$confirm(`确定删除当前选中的${this.selectArr.length}条记录?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          let str = []
          for (let i = 0; i < this.selectArr.length; i++) {
            str.push(this.selectArr[i]['oid'])
          }
          api.orderHandDelect(str.join(',')).then(res => {
            this.$message({
              message: res.message,
              type: 'success',
              dangerouslyUseHTMLString: true,
            })
            this.getQuery()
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
        createTimeEnd: obj['inputDate'] ? obj['inputDate'][1] : '',
      }
      api.orderHandExport(newObj)
    },
    handleCalc () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message.warning('当前数据为空')
      } else {
        api.orderHandetps().then(res => {
          this.etpArr = res.data
          // this.etpArr.splice(2, 1)
          let arr = []
          for (let i = 0; i < this.etpArr.length; i++) {
            arr.push({
              label: this.etpArr[i].text,
              value: this.etpArr[i].id,
            })
          }
          this.searchForm[1].valueList = arr
          this.dialogState = true
        })
      }
    },
    calcFun () {
      if (this.models.length === 0) {
        this.$message.warning('请选择企业预录入编号')
      } else {
        this.calcLoad = true
        api.orderHandCalc({ etpsPreentNo: this.models }).then(res => {
          this.$message({
            message: '计算',
            type: 'success',
          })
          this.dialogState = false
          this.getQuery()
        }).finally(() => {
          this.calcLoad = false
        })
      }
    },
    _initD () {
      let obj = {
        createBy: this.createBy,
        updateTime: dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss'),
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
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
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
    orderHandzlInfor () {
      if (this.infoForm.ordNo && this.infoForm.gdsMtno) {
        this.queue = false
        api.orderHandzlInfor({
          ordNo: this.infoForm.ordNo,
          gdsMtno: this.infoForm.gdsMtno,
        }).then(res => {
          this.infoForm.ucnsVerno = res.data.ucnsVerno
          this.infoForm.custNm = res.data.custNm
          this.infoForm.ordDate = res.data.ordDate
          this.infoForm.shipDate = res.data.shipDate
          this.infoForm.ordQty = res.data.ordQty
          this.infoForm.ordWei = res.data.ordWei
          this.queue = true
        })
      }
    },
  },
  created () {
    api.orderLossNum().then(res => {
      this.numArr = res.data
      console.log('cccc==>', res.data)
      let arr = []
      for (let i = 0; i < this.numArr.length; i++) {
        arr.push({
          label: this.numArr[i].text,
          value: this.numArr[i].id,
        })
      }
      this.searchForm[0].valueList = arr
    })
  },
  mounted () {
    this.$nextTick(() => {
      api.orderHandetps().then(res => {
        this.etpArr = res.data
        let arr = []
        for (let i = 0; i < this.etpArr.length; i++) {
          arr.push({
            label: this.etpArr[i].text,
            value: this.etpArr[i].id,
          })
        }
        this.searchForm[1].valueList = arr
      })
    })
  },
}

</script>
<style>
</style>
