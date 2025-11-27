<template>
  <div class="bill--box" v-loading="loading">
    <el-form size="mini" @validate="validateF" ref="msgForm" :model="form" :rules="rules" label-width="140px">
      <el-row>
        <el-col :span="8" style="display:none">
          <el-form-item label="预录入统一编号">
            <el-input v-model.trim="form.seqNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="资料号">
            <el-input :disabled="states===1" v-model.trim="form.decDocNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="核注清单号">
            <el-input :disabled="states===1" v-model.trim="form.bondInvtNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报关单号">
            <el-input :disabled="states===1" v-model.trim="form.entryNo"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="发票号" prop="invoiceNo">
            <el-input :disabled="states===1" v-model.trim="form.invoiceNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出口商名称">
            <el-input :disabled="states===1" v-model.trim="form.exporterName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出口商地址">
            <el-input :disabled="states===1" v-model.trim="form.exporterAddress"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="发票日期">
            <el-date-picker
              v-model="form.invoiceDate"
              value-format="yyyy-MM-dd"
              :disabled="states===1"
              type="date"
              placeholder="选择日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收货商名称">
            <el-input :disabled="states===1" v-model.trim="form.consigneeName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收货商地址">
            <el-input :disabled="states===1" v-model.trim="form.consigneeAddress"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="信用证号">
            <el-input :disabled="states===1" v-model.trim="form.consigneeName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合同号">
            <el-input :disabled="states===1" v-model.trim="form.contractNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合同日期">
            <el-date-picker
              v-model="form.contractDate"
              value-format="yyyy-MM-dd"
              :disabled="states===1"
              type="date"
              placeholder="选择日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="装运工具">
            <el-input :disabled="states===1" v-model.trim="form.transport"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="起始地点">
            <el-input :disabled="states===1" v-model.trim="form.departurePlace"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="目的地点">
            <el-input :disabled="states===1" v-model.trim="form.destination"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="提单号">
            <el-input :disabled="states===1" v-model.trim="form.billNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总毛重(kg)">
            <el-input :disabled="states===1" v-model.trim="form.totalGrossWeight"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总净重(kg)">
            <el-input :disabled="states===1" v-model.trim="form.totalNetWeight"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="总尺寸">
            <el-input :disabled="states===1" v-model.trim="form.totalMeasurement"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总金额(元)">
            <el-input :disabled="states===1" v-model.trim="form.totalPrice"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="签章">
            <el-input :disabled="states===1" v-model.trim="form.signature"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注">
            <el-input :disabled="states===1" v-model.trim="form.note"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { verificat } from '@/utils/validate'

export default {
  components: {},
  props: {
    states: {
      type: Number,
      default: 0
    }
  },
  watch: {
    dialogUploadVisible (v) {
      if (!v) {
        this.$refs.upload.clearFiles()
      }
    }
  },
  data () {
    // 验证总毛重
    const ckTotalGrossWeight = (rule, value, callback) => {
      if (value.length > 0 && this.form.totalNetWeight.length > 0) {
        if (verificat.doubleVer(value) && verificat.doubleVer(this.form.totalNetWeight)) {
          if (parseFloat(value) < parseFloat(this.form.totalNetWeight)) {
            callback(new Error('总毛重必须大于等于总净重'))
          } else {
            callback()
          }
        } else {
          callback(new Error('必须为数字'))
        }
      } else {
        callback()
      }
    }
    // 验证总净重
    const ckTotalNetWeight = (rule, value, callback) => {
      if (value.length > 0 && this.form.totalGrossWeight.length > 0) {
        if (verificat.doubleVer(value) && verificat.doubleVer(this.form.totalGrossWeight)) {
          if (parseFloat(value) > parseFloat(this.form.totalGrossWeight)) {
            callback(new Error('总净重必须小于等于总毛重'))
          } else {
            callback()
          }
        } else {
          callback(new Error('必须为数字'))
        }
      } else {
        callback()
      }
    }
    // 验证总尺寸
    const ckTotalMeasurement = (rule, value, callback) => {
      if (value.length > 0) {
        if (verificat.doubleVer(value)) {
          callback()
        } else {
          callback(new Error('必须为数字'))
        }
      } else {
        callback()
      }
    }
    return {
      form: {
        oid: '',
        seqNo: '', // seq编号
        exporterName: '', // 出口商名称
        exporterAddress: '', // 出口商地址
        consigneeName: '', // 收货商名称
        consigneeAddress: '', // 收货商地址
        decDocNo: '', // 资料编号
        bondInvtNo: '', // 核注清单号
        entryNo: '', // 报关单号
        billNo: '', // 提单号
        invoiceNo: '', // 发票号
        invoiceDate: '', // 发票日期
        contractNo: '', // 合同号
        contractDate: '', // 合同日期
        transport: '', // 装运工具
        departurePlace: '', // 出发地
        destination: '', // 目的地
        totalGrossWeight: 0, // 总毛重
        totalNetWeight: 0, // 总净重
        totalMeasurement: 0, // 总尺寸
        totals: 0, // 总数
        totalPrice: 0, // 总价
        signature: '', // 签章
        note: '', // 备注
      },
      rules: {
        invoiceNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        totalGrossWeight: [
          { validator: ckTotalGrossWeight, trigger: 'blur' },
        ],
        totalNetWeight: [
          { validator: ckTotalNetWeight, trigger: 'blur' },
        ],
        totalMeasurement: [
          { validator: ckTotalMeasurement, trigger: 'blur' },
        ],
      },
      loading: false,
      dialogUploadVisible: false,
    }
  },
  computed: {},
  methods: {
    validateF () {
      let Timer = setTimeout(() => {
        this.$refs.msgForm.clearValidate()
        clearTimeout(Timer)
      }, 3000)
    }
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
