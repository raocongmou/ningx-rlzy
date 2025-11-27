<template>
  <the-page v-loading="loading">
    <div>
      <div class="formBox topForm">
        <div class="formBox-title"><span>核注清单关联订单</span></div>
        <el-form ref="infoForm" @validate="validateF" :model="infoForm" :rules="rules" label-width="130px" size="small">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单编号" prop="ordNo">
                <x-filter-select hiddenId v-model.trim="infoForm.ordNo" :list="numArr"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="核注清单" prop="bondInvtNo">
                <x-filter-select hiddenId v-model.trim="infoForm.bondInvtNo" :list="etpArr"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="清单序号" prop="gdsSeqno">
                <el-input maxlength="19" @blur="orderHandzlInfor" @keyup.enter.native="orderHandzlInfor" v-model.trim="infoForm.gdsSeqno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="本次申报数量" prop="dclQty">
                <el-input maxlength="19" v-model.trim="infoForm.dclQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申报日期">
                <el-input  disabled v-model.trim="infoForm.dclTime"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料号">
                <el-input disabled v-model.trim="infoForm.gdsMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="备注">
                <el-input v-model.trim="infoForm.rmk"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件成品标志">
                <!--
                <el-input disabled v-model.trim="infoForm.mtpckEndprdMarkcd"></el-input>
                -->
                <x-filter-select disabled hiddenId v-model.trim="infoForm.mtpckEndprdMarkcd" :list="ieFlag"></x-filter-select>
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
    <el-dialog :visible.sync="dialogState" width="400px">
      <el-form>
            <el-row>
              <el-col :span="24">
                <el-form-item label="请输入企业预录入编号">
                  <el-input v-model="models"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogState = false">取消</el-button>
        <el-button type="primary">确 定</el-button>
      </div>
    </el-dialog>
  </the-page>
</template>

<script>
import oriData from './data.js'
import UploadAttach from '@/components/UploadAttach'
import * as api from '@/api/erp/erpOrderInfor'
import { dateFormat } from '@/utils'

export default {
  name: 'orderCheck',
  components: {
    UploadAttach,
  },
  watch: {
    inputType (val) {
      if (val === 'add') {
        this._initD()
      }
    },
    'infoForm.bondInvtNo' (val) {
      if (val) {
        this.orderHandzlInfor()
      }
    }
  },
  data () {
    return {
      oriData,
      dialogImport: false,
      dialogState: false,
      loading: false,
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/orderInv/list/import',
      infoForm: {
        oid: '',
        ordNo: '', // 订单编号
        bondInvtNo: '', // 核注清单
        gdsSeqno: '', // 清单序号
        dclQty: '', // 本次申报数量
        dclTime: '', // 申报日期
        gdsMtno: '', // 料号
        rmk: '', // 备注
        mtpckEndprdMarkcd: '', // 料件成品标志
        updateTime: '', // 操作时间
        createBy: '', // 操作人员
      },
      rules: {
        ordNo: [
          { required: true, message: '商品编码不能为空', trigger: 'blur' },
        ],
        bondInvtNo: [
          { required: true, message: '核注清单不能为空', trigger: 'blur' },
        ],
        gdsSeqno: [
          { required: true, message: '清单序号不能为空', trigger: 'blur' },
        ],
        dclQty: [
          { required: true, message: '申报数量不能为空', trigger: 'blur' },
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
          valueList: []
        },
        {
          name: 'bondInvtNo',
          label: '核注清单',
          type: 'select',
          value: '',
          valueList: [],
        },
        {
          name: 'inputDate',
          groupName: ['createTimeStart', 'createTimeEnd'],
          label: '操作时间',
          type: 'daterange'
        }
      ],
      ieFlag: [
        {
          id: 'I',
          text: '料件'
        },
        {
          id: 'E',
          text: '成品'
        },
      ],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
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
    fetchData: api.orderCheckList,
    deleteData: api.orderCheckDelect,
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
            api.orderCheckEdit(this.infoForm).then(res => {
              this.loading = false
              this.demoObj = {}
              this.getQuery()
              this.$message({
                message: '数据修改成功',
                type: 'success'
              })
            })
          } else {
            api.orderCheckAdd(this.infoForm).then(res => {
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
          api.orderCheckDelect(str.join(',')).then(res => {
            this.$message({
              message: '删除成功',
              type: 'success'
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
      console.log(obj['inputDate'])
      let newObj = {
        ordNo: obj['ordNo'] || '',
        gdsMtno: obj['gdsMtno'] || '',
        createTimeStart: obj['inputDate'] ? obj['inputDate'][0] : '',
        createTimeEnd: obj['inputDate'] ? obj['inputDate'][1] : ''
      }
      api.orderCheckExport(newObj)
    },
    handleCalc () {
      // api.orderInfoCalc
      if (this.selectArr.length !== 1) {
        this.$message.warning('请选择一条需要计算的数据')
      } else {
        if (this.selectArr[0]['status'] === '已计算') {
          this.$message.warning('该数据已经计算')
        } else {
          this.dialogState = true
          // this.loading = true
          // api.orderInfoCalc(this.selectArr[0]['oid']).then(res => {
          //   this.loading = false
          //   this.$message({
          //     message: '计算',
          //     type: 'success'
          //   })
          //   this.getQuery()
          // }).catch(res => {
          //   this.loading = false
          // })
        }
      }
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
        this.$nextTick(() => {
          this.demoObj = Object.assign({}, this.infoForm)
        })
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
      console.log(this.infoForm['oid'])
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
    orderHandzlInfor () {
      if (this.infoForm.bondInvtNo && this.infoForm.gdsSeqno) {
        console.log(this.infoForm.bondInvtNo)
        console.log(this.infoForm.gdsSeqno)
        api.orderCheckInv({
          bondInvtNo: this.infoForm.bondInvtNo,
          gdsSeqno: this.infoForm.gdsSeqno
        }).then(res => {
          this.infoForm.dclTime = res.data.invtDclTime
          this.infoForm.gdsMtno = res.data.gdsMtno
          this.infoForm.mtpckEndprdMarkcd = res.data.mtpckEndprdMarkcd
        })
      }
    }
  },
  created () {
    // this.inputType = 'add'
    this.$nextTick(() => {
      this.getQuery()
      api.orderLossNum().then(res => {
        this.numArr = res.data
        let arr = []
        for (let i = 0; i < this.numArr.length; i++) {
          arr.push({
            label: this.numArr[i].text,
            value: this.numArr[i].id,
          })
        }
        this.searchForm[0].valueList = arr
      })
      api.orderCheckSelect().then(res => {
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
      })
    })
  }
}

</script>
<style>
</style>
