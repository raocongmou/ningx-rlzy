<template>
  <div v-loading="loading">
    <div class="bill--box">
      <el-form size="mini" ref="msgForm" :model="form" :rules="rules" label-width="140px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="序号" prop="serialNo">
              <el-input disabled v-model.trim="form.serialNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input maxlength="25" :disabled="viewLook" v-model.trim="form.goodsName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品规格" prop="goodsSpecification">
              <el-input maxlength="25" :disabled="viewLook" v-model.trim="form.goodsSpecification"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="包装方式" prop="packingType">
              <x-filter-select v-model="form.packingType" :disabled="viewLook"
                               :list="dataSource.packingType"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数量" prop="quantity">
              <el-input :disabled="viewLook" v-model.trim="form.quantity"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单位" prop="unit">
              <x-filter-select v-model="form.unit" :disabled="viewLook"
                               :list="dataSource.unit"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="毛重(kg)" prop="grossWeight">
              <el-input :disabled="viewLook" v-model.trim="form.grossWeight"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="净重(kg)" prop="netWeight">
              <el-input :disabled="viewLook" v-model.trim="form.netWeight"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="尺寸(m³)" prop="measurement">
              <el-input :disabled="viewLook" v-model.trim="form.measurement"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="唛头" prop="mark">
              <el-input maxlength="25" :disabled="viewLook" v-model="form.mark"></el-input>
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
  </div>
</template>

<script>
import * as api from '@/api/sas/packingList'
import TableCard from '@/components/TableCard'
import oriData from './bodyData.js'
import { verificat } from '@/utils/validate'
import validateFn from '@/utils/validateFn'
import { loadDataSource } from '@/api/redis'

export default {
  components: {
    TableCard
  },
  props: {
    viewLook: {
      type: Boolean,
      default: false
    },
    checkType: {
      type: String,
      default: ''
    },
    seqNo: {
      type: String,
      default: ''
    }
  },
  watch: {
    'form.price' (val) {
      this.form.totalPrice = this.form.price * this.form.quantity
    },
    'form.quantity' (val) {
      this.form.totalPrice = this.form.price * this.form.quantity
    }
  },
  data () {
    // 验证毛重
    const ckGrossWeight = (rule, value, callback) => {
      if (value.length > 0 && this.form.netWeight.length > 0 && verificat.doubleVer(value) && verificat.doubleVer(this.form.netWeight)) {
        if (parseFloat(value) < parseFloat(this.form.netWeight)) {
          callback(new Error('毛重必须大于等于净重'))
        } else {
          callback()
        }
      } else {
        callback(new Error('必须为非负数，并且大于0'))
      }
    }
    // 验证净重
    const ckNetWeight = (rule, value, callback) => {
      if (value.length > 0 && this.form.grossWeight.length > 0 && verificat.doubleVer(value) && verificat.doubleVer(this.form.grossWeight)) {
        if (parseFloat(value) > parseFloat(this.form.grossWeight)) {
          callback(new Error('净重必须小于等于毛重'))
        } else {
          callback()
        }
      } else {
        callback(new Error('必须为非负数，并且大于0'))
      }
    }
    return {
      oriData,
      form: {
        oid: '',
        serialNo: '', // 序号
        seqNo: this.seqNo, // 单据编号
        goodsName: '', // 商品名称
        goodsSpecification: '', // 商品规格
        packingType: '', // 包装方式
        mark: '', // 唛头
        grossWeight: '', // 毛重
        netWeight: '', // 净重
        measurement: '', // 尺寸
        quantity: '', // 数量
        unit: '', // 单位
      },
      rules: {
        serialNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        goodsName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        goodsSpecification: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        packingType: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        unit: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        grossWeight: [
          { required: true, message: '不能为空', trigger: 'blur' },
          { validator: ckGrossWeight, trigger: 'blur' },
        ],
        netWeight: [
          { required: true, message: '不能为空', trigger: 'blur' },
          { validator: ckNetWeight, trigger: 'blur' },
        ],
        measurement: [
          { required: true, message: '不能为空', trigger: 'blur' },
          { validator: validateFn('doubleNumber', '必须为非负数，并且大于0'), trigger: 'blur' },
        ],
        quantity: [
          { required: true, message: '不能为空', trigger: 'blur' },
          { validator: validateFn('number', '必须为数字'), trigger: 'blur' },
        ],
        mark: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      },
      dataSourceKeys: {
        packingType: 'codCusWrap', // 包装方式
        unit: 'codCusUnit', // 单位
      },
      dataSource: {},
      selectArr: [],
      loading: false,
      noInput: true,
      states: '', // add:新增 edit:修改
      demoObj: {}
    }
  },
  computed: {
    searchForm () {
      return [
        {
          name: 'seqNo',
          label: '单据编号',
          type: 'hidden',
          value: this.seqNo
        },
        {
          name: 'goodsName',
          label: '商品名称',
          type: 'text',
          value: ''
        },
        {
          name: 'goodsSpecification',
          label: '商品规格',
          type: 'text',
          value: ''
        }
      ]
    },
    btnGroup () {
      return [
        { key: 'Add', label: '新增', disabled: this.viewLook, type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', disabled: this.viewLook, type: 'primary', icon: 'el-icon-save' },
        { key: 'Delete', label: '删除', disabled: this.viewLook, type: 'danger', icon: 'el-icon-delete' },
      ]
    },
    paramData () {
      return {
        param1: this.seqNo
      }
    }
  },
  methods: {
    fetchData: api.packingListDtBody,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleDelete () {
      this.$confirm(`确定删除当前选中的数据吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        api.deletePackingListDt(this.form['oid']).then(res => {
          this.$message({
            message: '删除成功',
            type: 'success'
          })
          this.getQuery()
        })
      })
    },
    handleAdd () {
      this.noInput = false
      this.clearForm()
      this.states = 'add'
      this.demoObj = {}

      api.getNextSerialNo(this.seqNo).then(res => {
        this.form.serialNo = res.data
      }).catch(res => {
      })

      this.form.seqNo = this.seqNo

      let obj = {
        quantity: '0',
      }

      Promise.all([
      ]).then(res => {
        this.addSetData(this.form, obj)
      })
    },
    addSetData (o, d) {
      for (let i in d) {
        o[i] = d[i]
      }
    },
    handleSave () {
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          this.loading = true
          let obj = Object.assign({}, this.form)
          if (this.states === 'add') {
            api.addPackingListDt(obj).then(res => {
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
            api.updatePackingListDt(obj).then(res => {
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
      if (this.complare()) {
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
  },
  created () {
    loadDataSource(this.dataSourceKeys).then(res => {
      this.dataSource = res
    })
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
