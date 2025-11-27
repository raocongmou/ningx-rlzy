<template>
  <div class="ediMessage-view">
    <el-form v-model="form" size="mini" disabled label-width="72px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="编号">
            <el-input v-model="form.serialNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="监管场所">
            <el-input v-model="form.areaCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据类型">
            <el-input v-model="form.docType"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="业务类型">
            <el-input v-model="form.bizType"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报文名称">
            <el-input v-model="form.fileName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="处理时间">
            <el-input v-model="form.processingTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="处理状态">
            <el-input v-model="form.status"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="处理结果">
            <el-input v-model="form.xmlStatus"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="审批时间">
            <el-input v-model="form.examinTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注">
            <el-input type="textarea" v-model="form.remarks"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="检查信息">
            <el-input type="textarea" v-model="form.checkInfoStr"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="处理原因">
            <el-input type="textarea" v-model="form.processingLogStr"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import * as api from '@/api/edi/messageLog'
export default {
  name: 'MessageLogView',
  props: {
    oid: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      form: {
        serialNo: '',
        areaCode: '',
        docType: '',
        bizType: '',
        fileName: '',
        processingTime: '',
        status: '',
        xmlStatus: '',
        examinTime: '',
        remarks: '',
        checkInfoStr: '',
        processingLogStr: ''
      }
    }
  },
  mounted () {
    this.$nextTick(function () {
      if (this.oid) {
        api.viewEdiMessageLog(this.oid).then(res => {
          if (res.data) {
            for (let key in this.form) {
              this.form[key] = res.data[key]
            }
          }
        })
      }
    })
  }
}
</script>
