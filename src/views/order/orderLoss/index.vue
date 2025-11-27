<template>
  <the-page v-loading="loading">
    <div v-if="!dialogState">
      <div class="formBox topForm">
        <div class="formBox-title"><span>订单单损耗资料</span></div>
        <el-form ref="infoForm" @validate="validateF" :model="infoForm" :rules="rules" label-width="130px" size="small">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单编号" prop="ordNo">
                <x-filter-select hiddenId v-model.trim="infoForm.ordNo" :list="numArr"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业成品料号" prop="gMtno">
                <el-input maxlength="32" @blur="getGdsInfo" @keyup.enter.native="getGdsInfo" v-model.trim="infoForm.gMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="成品料号" prop="gdsMtno">
                <el-input disabled v-model.trim="infoForm.gdsMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="成品商品编码">
                <el-input disabled v-model.trim="infoForm.exgGdecd"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="成品名称">
                <el-input disabled v-model.trim="infoForm.exgGdsNm"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="成品规格型号">
                <el-input disabled v-model.trim="infoForm.exgGdsSpcfModelDesc"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="成品归并后序号">
                <el-input disabled v-model.trim="infoForm.exgGdsSeqno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业料件料号" prop="entImgMtno">
                <el-input maxlength="32" @blur="geMtpInfo" @keyup.enter.native="geMtpInfo" v-model.trim="infoForm.entImgMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件料号"  prop="mtpckMtno">
                <el-input disabled v-model.trim="infoForm.mtpckMtno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件商品编码">
                <el-input disabled v-model.trim="infoForm.imgGdecd"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件名称">
                <el-input disabled v-model.trim="infoForm.imgGdsNm"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件规格型号">
                <el-input disabled v-model.trim="infoForm.imgGdsSpcfModelDesc"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="料件归并后序号">
                <el-input disabled v-model.trim="infoForm.imgGdsSeqno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="BOM版本" prop="ucnsVerno">
                <el-input v-model.trim="infoForm.ucnsVerno"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业单耗数量" prop="ucnsQty">
                <el-input disabled v-model.trim="infoForm.ucnsQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="企业净耗数量" prop="netUseupQty">
                <el-input maxlength="19" v-model.trim="infoForm.netUseupQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="有形损耗率" prop="tgblLossRate">
                <el-input maxlength="19" v-model.trim="infoForm.tgblLossRate"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="无形损耗率" prop="intgbLossRate">
                <el-input maxlength="19" v-model.trim="infoForm.intgbLossRate"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="保税料件比例" prop="bondMtpckPrpr">
                <el-input maxlength="19" v-model.trim="infoForm.bondMtpckPrpr"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="操作时间">
                <el-input disabled v-model.trim="infoForm.updateTime"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="操作人员">
                <el-input disabled v-model.trim="infoForm.createBy"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="备注">
                <el-input v-model.trim="infoForm.rmk"></el-input>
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
        :form="oriData.searchForm"
        :columns="oriData.columns"
        noAutoLoad
        :paginationParam="paginationParam"
        @selection-change="handleSeletChange"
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
import * as api from '@/api/erp/erpOrderInfor'
import { verificat } from '@/utils/validate'
import UploadAttach from '@/components/UploadAttach'
import { dateFormat, GetQueryString } from '@/utils'

export default {
  name: 'orderLoss',
  components: {
    UploadAttach
  },
  watch: {
    inputType (val) {
      if (val === 'add') {
        this._initD()
      }
    },
    orderSH (val) {
      this.infoForm.ucnsQty = val === 'NaN' ? '' : val
    },
  },
  data () {
    const ckNumber = (rule, value, callback) => {
      if (value !== '') {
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
    const ckRate = (rule, value, callback) => {
      if (value && value !== '0' && value !== 0) {
        if (verificat.doubleNumberVer(value) && value >= 0 && value <= 100) {
          callback()
        } else {
          return callback(new Error('只能为0到100的数字'))
        }
      } else {
        callback()
      }
    }
    return {
      oriData,
      dialogImport: false,
      dialogState: false,
      loading: false,
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/orderUcnsDt/list/import',
      infoForm: {
        oid: '',
        ordNo: '', // 订单编号
        gMtno: '', // 企业成品料号
        gdsMtno: '', // 成品料号
        exgGdecd: '', // 成品商品编码
        exgGdsNm: '', // 成品名称
        exgGdsSpcfModelDesc: '', // 成品规格型号
        exgGdsSeqno: '', // 成品归并后序号
        entImgMtno: '', // 企业料件料号
        mtpckMtno: '', // 料件料号
        imgGdecd: '', // 料件商品编码
        imgGdsNm: '', // 料件名称
        imgGdsSpcfModelDesc: '', // 料件规格型号
        imgGdsSeqno: '', // 料件归并后序号
        ucnsVerno: '', // 单耗版本号
        ucnsQty: '', // 单耗数量
        netUseupQty: '', // 净耗数量
        tgblLossRate: '', // 有形损耗率
        intgbLossRate: '', // 无形损耗率
        bondMtpckPrpr: '', // 保税料件比例
        rmk: '', // 备注
        updateTime: '', // 操作时间
        createBy: '', // 操作人员
        etpsPreentNo: '', // 企业预录入编号
        imgDclUprcAmt: '', // 原始料件单价
        exgDclUprcAmt: '', // 原始成品单价
      },
      rules: {
        ordNo: [
          { required: true, message: '商品编码不能为空', trigger: 'blur' },
        ],
        gMtno: [
          { required: true, message: '企业成品料号不能为空', trigger: 'blur' },
        ],
        gdsMtno: [
          { required: true, message: '成品料号不能为空', trigger: 'blur' },
        ],
        entImgMtno: [
          { required: true, message: '企业料件料号不能为空', trigger: 'blur' },
        ],
        mtpckMtno: [
          { required: true, message: '料件料号不能为空', trigger: 'blur' },
        ],
        ucnsVerno: [
          { required: true, message: 'BOM版本号不能为空', trigger: 'blur' },
        ],
        ucnsQty: [
          { required: true, message: '单耗数量不能为空', trigger: 'blur' },
        ],
        netUseupQty: [
          { validator: ckNumber, trigger: 'blur' },
          { required: true, message: '净耗数量不能为空', trigger: 'blur' },
        ],
        tgblLossRate: [
          { validator: ckRate, trigger: 'blur' },
          { required: true, message: '有形损耗率不能为空', trigger: 'blur' },
        ],
        intgbLossRate: [
          { validator: ckRate, trigger: 'blur' },
          { required: true, message: '无形损耗率不能为空', trigger: 'blur' },
        ],
        bondMtpckPrpr: [
          { validator: ckRate, trigger: 'blur' },
        ],
      },
      inputType: '',
      demoObj: {},
      selectArr: [],
      numArr: [],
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
    orderSH () {
      return (parseFloat(this.infoForm.netUseupQty) / (1 - parseFloat(this.infoForm.tgblLossRate) / 100 - parseFloat(this.infoForm.intgbLossRate) / 100)).toFixed(5) || ''
    }
  },
  methods: {
    fetchData: api.orderLossList,
    deleteData: api.orderLossDelect,
    hiddeChild () {
      this.dialogState = false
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
      if (parseFloat(this.infoForm.tgblLossRate) + parseFloat(this.infoForm.intgbLossRate) >= 100) {
        this.$message.warning('有形损耗率+无形损耗率必须小于100！')
        return
      }
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.infoForm['oid']) {
            api.orderLossEdit(this.infoForm).then(res => {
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
            api.orderLossoAdd(this.infoForm).then(res => {
              this.loading = false
              this.demoObj = {}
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
          api.orderLossDelect(str.join(',')).then(res => {
            this.$message({
              message: res.message,
              type: 'success',
              dangerouslyUseHTMLString: true
            })
            // this.$refs.tableCard.query()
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
      api.orderLossExport(newObj)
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
      // this.infoForm.intgbLossRate = '0'
      // this.infoForm.bondMtpckPrpr = '100'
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
        if (i === 'ucnsQty') {
          continue
        }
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
    // 返填成品信息
    getGdsInfo () {
      if (this.infoForm.gMtno) {
        api.orderLossGdsInfo({ gMtno: this.infoForm.gMtno, mtpck: 'E' }).then(res => {
          this.infoForm.gdsMtno = res.data.gdsMtno
          this.infoForm.exgGdecd = res.data.gdecd
          this.infoForm.exgGdsNm = res.data.gdsNm
          this.infoForm.exgGdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.infoForm.exgGdsSeqno = res.data.gdsSeqno
          this.infoForm.exgDclUprcAmt = res.data.exgDclUprcAmt
        })
      }
    },
    // 返填料件信息
    geMtpInfo () {
      if (this.infoForm.entImgMtno) {
        api.orderLossGdsInfo({ gMtno: this.infoForm.entImgMtno, mtpck: 'I' }).then(res => {
          this.infoForm.mtpckMtno = res.data.gdsMtno
          this.infoForm.imgGdecd = res.data.gdecd
          this.infoForm.imgGdsNm = res.data.gdsNm
          this.infoForm.imgGdsSpcfModelDesc = res.data.gdsSpcfModelDesc
          this.infoForm.imgGdsSeqno = res.data.gdsSeqno
          this.infoForm.imgDclUprcAmt = res.data.imgDclUprcAmt
        })
      }
    }
  },
  created () {
    // this.inputType = 'add'
    // if (ordNo) {
    //   this.$refs.tableCard.$refs.dynamicForm.formData.ordNo = ordNo
    // } else {

    // }
    this.$nextTick(() => {
      let ordNo = GetQueryString('ordNo')
      if (!ordNo) {
        this.getQuery()
        api.orderLossNum().then(res => {
          this.numArr = res.data
        })
      }
    })
  },
  activated () {
    let ordNo = GetQueryString('ordNo')
    let gMtno = GetQueryString('gMtno')
    if (ordNo) {
      this.$refs.tableCard.$refs.dynamicForm.formData.ordNo = ordNo
      this.$refs.tableCard.$refs.dynamicForm.formData.gMtno = gMtno
      this.getQuery()
    }
  }
}

</script>
<style>
</style>
