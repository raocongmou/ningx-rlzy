<template>
  <div class="bill--box" v-loading="loading">
    <el-form size="mini" @validate="validateF" ref="msgForm" :model="form"  :rules="rules" label-width="140px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="资料号">
            <el-input :disabled="states===1" v-model.trim="form.decDocNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8" style="display:none">
          <el-form-item label="预录入统一编号">
            <el-input v-model.trim="form.seqNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="核注清单号">
            <el-input maxlength="32" :disabled="states===1" v-model.trim="form.bondInvtNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报关单号">
            <el-input maxlength="32" :disabled="states===1" v-model.trim="form.entryNo"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="提单号">
            <el-input  maxlength="32" :disabled="states===1" v-model.trim="form.billNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出口商名称">
            <el-input maxlength="25" :disabled="states===1" v-model.trim="form.exporterName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出口商地址">
            <el-input maxlength="100" :disabled="states===1" v-model.trim="form.exporterAddress"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="发票号" prop="invoiceNo">
           <el-input maxlength="32" :disabled="states===1" v-model.trim="form.invoiceNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收货商名称">
            <el-input maxlength="25" :disabled="states===1" v-model.trim="form.consigneeName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收货商地址">
             <el-input maxlength="100" :disabled="states===1" v-model.trim="form.consigneeAddress"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="发票日期" prop="invoiceDate">
             <el-date-picker
                value-format="yyyy-MM-dd"
                :disabled="states===1"
                v-model="form.invoiceDate">
             </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合同号">
            <el-input maxlength="32" :disabled="states===1" v-model.trim="form.contractNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合同日期" prop="contractDate">
             <el-date-picker
                value-format="yyyy-MM-dd"
                :disabled="states===1"
                v-model="form.contractDate">
             </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="总毛重(kg)" prop="totalGrossWeight">
             <el-input :disabled="states===1" v-model.trim="form.totalGrossWeight"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总净重(kg)" prop="totalNetWeight">
             <el-input :disabled="states===1" v-model.trim="form.totalNetWeight"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总尺寸(m³)" prop="totalMeasurement">
             <el-input :disabled="states===1" v-model.trim="form.totalMeasurement"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="装箱日期" prop="packingDate">
             <el-date-picker
                value-format="yyyy-MM-dd"
                :disabled="states===1"
                v-model="form.packingDate">
             </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="签章">
            <el-input :disabled="states===1" v-model="form.signature" style="width:180px"></el-input>
            <input type="button" :disabled="states===1" value="..." @click="handleUpload" style="cursor:pointer;width:30px;" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
         <el-form-item label="创建日期" prop="createTime">
             <el-date-picker
                value-format="yyyy-MM-dd HH:mm:ss"
                disabled
                v-model="form.createTime">
             </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" >
            <el-input maxlength="255" :disabled="states===1" v-model="form.note"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-dialog title="上传签章" :visible.sync="dialogUploadVisible" width="500px">
      <el-form ref="msgForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="signature">
              <UploadAttach
                ref="upload"
                @upLoadCallback="uploadCallback"
                accept=".jpg,.png,.bmp"
                :uploadAction="uploadAction"
                drag
                placeholder="只能上传jpg、png、bmp的图片，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { verificat } from '@/utils/validate'
import UploadAttach from '@/components/UploadAttach'

export default {
  components: {
    UploadAttach
  },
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
        seqNo: '', // 预录入统一编号
        decDocNo: '', // 资料编号
        exporterName: '', // 出口商名称
        exporterAddress: '', // 出口商地址
        consigneeName: '', // 收货商名称
        consigneeAddress: '', // 收货商地址
        bondInvtNo: '', // 核注清单号
        entryNo: '', // 报关单号
        billNo: '', // 提单号
        invoiceNo: '', // 发票号
        invoiceDate: '', // 发票日期
        contractNo: '', // 合同号
        contractDate: '', // 合同日期
        totalGrossWeight: '', // 总毛重
        totalNetWeight: '', // 总净重
        totalMeasurement: '', // 总尺寸
        signature: '', // 签章
        packingDate: '', // 装箱日期
        createTime: '', // 创建时间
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
      uploadAction: '/sas/sasPackingListDt/list/uploadSignature'
      // states: 0, // 0隐藏， 1查阅， 2新增， 3修改
    }
  },
  computed: {
  },
  methods: {
    uploadCallback () {
    },
    handleUpload () {
      this.dialogUploadVisible = true
    },
    validateF () {
      let Timer = setTimeout(() => {
        this.$refs.msgForm.clearValidate()
        clearTimeout(Timer)
      }, 3000)
    }
  },
  created () {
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
