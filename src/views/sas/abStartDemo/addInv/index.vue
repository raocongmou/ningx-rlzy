<template>
  <the-page>
      <div class="formBox topForm">
        <div class="formBox-title"><span>发票详情</span></div>
        <el-form ref="invForm" :model="invForm" label-width="130px" size="small">
          <el-row :gutter="20" style="margin-bottom: 20px">
            <el-button>返回</el-button>
            <el-button type="primary" @click="sendInvBtn">提交</el-button>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="资料号">
                <el-input v-model.trim="invForm.abs_seq_no" ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="核注清单号">
                <el-input v-model.trim="invForm.abs_seq_no" ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="报关单号">
                <el-input v-model.trim="invForm.abs_seq_no" ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发票编号">
                <el-input v-model.trim="invForm.abs_seq_no"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="出口商名称">
                <el-input v-model.trim="invForm.abs_seq_no"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="出口商地址">
                <el-input v-model.trim="invForm.abs_seq_no"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发票日期">
                <el-date-picker
                  v-model="invForm.abs_ordDate"
                  type="date"
                  placeholder="选择日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="收货商名称">
                <el-input v-model="invForm.abs_seq_no"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="收货商地址">
                <el-input v-model="invForm.abs_seq_no"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
  </the-page>
</template>

<script>
import ThePage from '@/components/ThePage'
import * as AbsDateFormat from '@/utils/index'
import request from '@/utils/request'

export default {
  name: 'addInv',
  components: {
    ThePage
  },
  data () {
    return {
      invForm: {
        abs_id: '',
        abs_seq_no: '', // 发票单号
        abs_ordDate: '', // 发票日期
      },
      pickerOptions: {
        disabledDate (time) {
          return time.getTime() > Date.now()
        }
      },
      invDate: ''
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
    sendInvBtn: function () {
      console.log(AbsDateFormat.dateFormat(this.invForm.abs_ordDate))
      let obj = {
        'billNo': 'string',
        'bondInvtNo': 'string',
        'consigneeAddress': 'string',
        'consigneeName': 'string',
        'contractDate': '2019-07-19 09:50:00.503',
        'contractNo': 'string',
        'createBy': 'string',
        'createName': 'string',
        'createTime': '2019-07-19 09:50:00.503',
        'decDocNo': 'string',
        'departurePlace': 'string',
        'destination': 'string',
        'entryNo': 'string',
        'exporterAddress': 'string',
        'exporterName': 'string',
        'invoiceDate': '2019-07-19 09:50:00.503',
        'invoiceNo': 'string',
        'note': 'string',
        'oid': 'string',
        'seqNo': 'string',
        'signature': 'string',
        'totalGrossWeight': 'string',
        'totalMeasurement': 'string',
        'totalNetWeight': 'string',
        'totalPrice': 'string',
        'totals': 'string',
        'transport': 'string',
        'updateBy': 'string',
        'updateName': 'string',
        'updateTime': '2019-07-19 09:50:00.504'
      }
      console.log(obj)
      addInvHead(obj).then(res => {
        console.log(res.data)
      })
    }
  },
  created () {
    this.$nextTick(() => {

    })
  }
}

function addInvHead (params) {
  return request({
    url: '/sas/sasAbStartDemoInvoice/list/add',
    method: 'post',
    params
  })
}

</script>
<style>
</style>
