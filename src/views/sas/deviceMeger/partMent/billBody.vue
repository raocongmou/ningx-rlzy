<template>
  <div v-loading="loading">
    <div class="bill--box">
      <el-form size="mini" @validate="validateF" ref="msgForm" :model="form" :rules="rules" label-width="140px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="序号">
              <el-input disabled v-model.trim="form.gNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备案序号" prop="gdsSeqno">
              <el-input
                :disabled="noInput||viewLook"
                @blur="inputCorrection(form,'gdsSeqno','numberString'); handleEnter()"
                @keyup.native="inputCorrection(form,'gdsSeqno', 'numberString')"
                @keyup.enter.native="handleEnter"
                v-model.trim="form.gdsSeqno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="料号" prop="gdsMtno">
              <el-input disabled v-model.trim="form.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="商品编码">
              <el-input disabled v-model.trim="form.gdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称">
              <el-input disabled v-model.trim="form.gdsNm"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="规格型号" prop="spcfModel">
              <el-input disabled v-model.trim="form.spcfModel"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="实际剩余数量" prop="remainQty">
              <el-input :disabled="noInput||viewLook" v-model.trim="form.remainQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="进口数量" prop="impQty">
              <el-input :disabled="noInput||viewLook" v-model.trim="form.impQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结转数量" prop="rotateQty">
              <el-input :disabled="noInput||viewLook||viewLook" v-model.trim="form.rotateQty"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="内销数量" prop="salQty">
              <el-input :disabled="noInput||viewLook" v-model.trim="form.salQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="退运数量" prop="reexpQty">
              <el-input :disabled="noInput||viewLook" v-model.trim="form.reexpQty"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="解除监管数量" prop="releaseQty">
              <el-input :disabled="noInput||viewLook" v-model.trim="form.releaseQty"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input maxlength="64" :disabled="noInput||viewLook" v-model.trim="form.note"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      border
      stripe
      class="noBox"
      style="margin-top:20px;"
      btnGroup="refresh, search"
      :form="searchForm"
      noAutoLoad
      size="mini"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      height="auto"
      :columns="oriData.columns"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      :getList="fetchData">
    </table-card>
    <el-dialog title="不作价设备表体导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item>
              <UploadAttach
                ref="upload"
                name="import"
                @upLoadCallback="upLoadCallback"
                :data="paramData"
                accept=".xls,.xlsx"
                :uploadAction="uploadAction"
                drag
                placeholder="只能上传xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import * as api from '@/api/sas/deviceMeger'
import TableCard from '@/components/TableCard'
import oriData from './bodyData.js'
import { verificat } from '@/utils/validate'
import validateFn from '@/utils/validateFn'
import inputCorrection from '@/utils/inputCorrection'
import UploadAttach from '@/components/UploadAttach'

export default {
  components: {
    TableCard,
    UploadAttach
  },
  props: {
    viewLook: {
      type: Boolean,
      default: false
    },
    checkType: {
      type: String,
      default: ''
    }
  },
  watch: {
    'form.emlNo' (val) {
      api.getSasDocDecHeadList({ emlNo: val }).then(res => {

      })
    },
    dialogImport (v) {
      if (!v) {
        this.$refs.upload.clearFiles()
      }
    }
  },
  data () {
    const ckOrdWei = (rule, value, callback) => {
      if (value.length > 0) {
        if (value[0] === '0' && value[1] && value[1] !== '.') {
          return callback(new Error('数字格式不正确'))
        } else {
          if (verificat.doubleNumberVer(value)) {
            let arr = value.split('.')
            if (arr[0].length > 14 || (arr[1] && arr[1].length > 5)) {
              return callback(new Error('数字格式不正确'))
            } else {
              callback()
            }
            // callback()
          } else if (value === '0') {
            callback()
          } else {
            return callback(new Error('数字格式不正确'))
          }
        }
      } else {
        callback()
      }
    }
    return {
      oriData,
      dialogImport: false,
      uploadAction: process.env.VUE_APP_BASE_API + '/npts/nptsNoValuationList/import',
      form: {
        oid: '',
        gNo: '', // 序号
        gdsSeqno: '', // 备案序号
        gdsMtno: '', // 料号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        spcfModel: '', // 规格型号
        remainQty: '', // 剩余数量
        impQty: '', // 进口数量
        rotateQty: '', // 结转数量
        salQty: '', // 内销数量
        reexpQty: '', // 退运数量
        releaseQty: '', // 解除监管数量
        note: '', // 备注
      },
      rules: {
        gdsSeqno: [
          { required: true, message: '不能为空', trigger: 'blur' },
          { validator: validateFn('number', '备案序号为数字'), trigger: 'blur' },
        ],
        gdsMtno: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        spcfModel: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        remainQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        impQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        rotateQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        salQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        reexpQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        releaseQty: [
          { validator: ckOrdWei, trigger: 'blur' },
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      },
      emlNo: '',
      seqNo: '',
      selectArr: [],
      loading: false,
      noInput: true,
      states: '',
      demoObj: {}
    }
  },
  computed: {
    searchForm () {
      return [
        {
          name: 'currType',
          label: 'currType',
          type: 'hidden',
          value: this.checkType
        },
        {
          name: 'seqNo',
          label: 'seqNo',
          type: 'hidden',
          value: this.seqNo
        },
        {
          name: 'gdsMtno',
          label: '料号',
          type: 'text',
          value: ''
        },
        {
          name: 'gdecd',
          label: '商品编码',
          type: 'text',
          value: ''
        },
        {
          name: 'gdsNm',
          label: '商品名称',
          type: 'text',
          value: ''
        },
      ]
    },
    btnGroup () {
      return [
        { key: 'Add', label: '新增', disabled: this.viewLook, type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', disabled: this.viewLook, type: 'primary' },
        { key: 'Delete', label: '删除', disabled: this.viewLook, type: 'danger', icon: 'el-icon-delete' },
        { key: 'Import', label: '导入', disabled: this.viewLook, type: 'primary' },
      ]
    },
    paramData () {
      return {
        param1: this.seqNo,
        param2: this.emlNo
      }
    }
  },
  methods: {
    inputCorrection,
    fetchData: api.deviceBodyList,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleDelete () {
      this.$confirm(`确定删除当前选中的数据?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        api.deleteDeviceBody(this.form['oid']).then(res => {
          this.$message({
            message: '删除成功',
            type: 'success'
          })
          // this.$refs.tableCard.query()
          this.getQuery()
        })
      })
    },
    handleImport () {
      this.dialogImport = true
    },
    handleEnter () {
      if (this.form.gdsSeqno && this.emlNo) {
        this.loading = true
        api.checkImgByEmlNo({
          emlNo: this.emlNo,
          gdsSeqno: this.form.gdsSeqno
        }).then(res => {
          this.loading = false
          if (res.data.length > 0) {
            this.form.gdsMtno = res.data[0].gdsMtno
            this.form.gdecd = res.data[0].gdecd
            this.form.gdsNm = res.data[0].gdsNm
            this.form.spcfModel = res.data[0].endprdGdsSpcfModelDesc
          } else {
            this.$message.warning('备案序号不存在')
          }
        }).catch(res => {
          this.loading = false
        })
      }
    },
    handleAdd () {
      this.noInput = false
      this.clearForm()
      this.states = 'add'
      this.demoObj = {}
      // this.$refs.tableCard.pagination.total
      this.form.gNo = this.$refs.tableCard.pagination.total + 1
    },
    handleSave () {
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.states === 'add') {
            let obj = Object.assign({
              seqNo: this.seqNo,
              emlNo: this.emlNo
            }, this.form)
            api.addDeviceBody(obj).then(res => {
              this.loading = false
              this.noInput = true
              this.clearForm()
              this.getQuery()
              this.states = ''
              this.$message({
                message: '数据新增成功',
                type: 'success'
              })
            }).catch(res => {
              this.loading = false
            })
          } else {
            api.updateDeviceBody(this.form).then(res => {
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
          }
        }
      })
    },
    clearForm () {
      for (let i in this.form) {
        this.form[i] = ''
      }
    },
    handleRowClick (row) {
      console.log(row)
      if (!this.complare()) {
        this.states = 'edit'
        this.noInput = false
        for (let i in this.form) {
          this.form[i] = row[i]
        }
        this.demoObj = Object.assign({}, this.form)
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
        })
      } else {
        next()
      }
    },
    complare () {
      let bol = false
      for (let i in this.demoObj) {
        if (this.demoObj[i] !== this.form[i]) {
          bol = true
          break
        }
      }
      return bol
    },
    getQuery (val) {
      this.$refs.tableCard.query().then(res => {
        if (res.data.length > 0) {
          if (this.states === 'add') {
            for (let i in this.form) {
              this.form[i] = res.data[0][i]
            }
            this.demoObj = Object.assign({}, this.form)
            this.noInput = false
            this.states = 'edit'
          }
        } else {
          this.clearForm()
          this.states = ''
          this.noInput = true
        }
      })
    },
    validateF () {
      let Timer = setTimeout(() => {
        this.$refs.msgForm.clearValidate()
        clearTimeout(Timer)
      }, 3000)
    },
    upLoadCallback () {
      this.dialogImport = false
      this.getQuery()
    },
  },
  created () {
    // api.deviceDataList().then(res => {
    //   console.log(res)
    // })
    // this.form.dclTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
  }
}
</script>
<style lang="scss" scoped>
.label-span {
  font-size: 14px;
  display: inline-block;
  padding: 0 5px;
}
</style>
