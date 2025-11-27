<template>
  <the-page>
    <div class="iframePage">
      <div style="float:left">
        <el-form ref="associativeTableForm" :model="assform" size="mini">
          <el-form-item ref="orderNo" label="订单号" label-width="96px" prop="orderNo">
            <el-input v-model.trim="assform.orderNo" style="width:150px"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div style="float:left">
        <el-form ref="associativeTableForm" :model="assform" size="mini">
          <el-form-item ref="invoiceNo" label="发票号" label-width="96px" prop="invoiceNo">
            <el-input v-model.trim="assform.invoiceNo" style="width:150px"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div style="float:left;margin:0 40px">
        <el-button class="el-button el-button--primary el-button--mini is-plain" @click="handSave">保存</el-button>
      </div>
      <x-iframe
        height="auto"
        :src="srcUrlEntryEidt"
        @message="handleMessage"></x-iframe>
    </div>
  </the-page>
</template>
<script>
import {
  viewSasAssociativeTable,
  editSasAssociativeTable,
  getUrlEntry,
} from '@/api/sas/associativeTable'
export default {
  computed: {
    srcUrlEntryEidt () {
      return getUrlEntry(this.$route.query)
    }
  },
  data () {
    return {
      assform: {
        orderNo: '',
        seqNo: '',
        invoiceNo: ''
      }
    }
  },
  methods: {
    getInfoData () {
      viewSasAssociativeTable(this.$route.query.seqNo).then(res => {
        if (res.data) {
          for (let key in this.assform) {
            this.assform[key] = res.data[key]
          }
        }
      })
    },
    handleMessage () {
    },
    handSave () {
      editSasAssociativeTable(this.assform).then(res => {
        this.$message.success('保存成功')
      }).catch(e => {
        this.$message.success('保存购货单号失败,请联系管理员')
      })
    },
  },
  created () {
    this.assform.seqNo = this.$route.query.seqNo
    this.getInfoData()
  }
}
</script>
<style lang="scss" scoped>
.iframePage {
  width: 100%;

  iframe {
    border: none;
  }

  .paddingBox {
    padding: 20px 25px 0 25px;
  }
}
</style>
