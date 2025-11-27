<template>
  <div>
    <el-form class="tp-cus-form" :inline="true" label-width="120px">
      <el-row>
        <el-form-item label=" 选择模板">
          <el-select v-model="modelOid">
            <el-option v-for="item in options" :label="item.text" :value="item.id" :key="item.id"></el-option>
          </el-select>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label=" ">
          <el-button type="primary" size="mini" @click="preViewAnnotation">预览</el-button>
          <el-button type="primary" size="mini" @click="submitAnnotation">确定</el-button>
          <el-button size="mini" @click="goBack">取消</el-button>
        </el-form-item>
      </el-row>
    </el-form>
    <el-dialog
      title="核注清单预览"
      width="85%"
      append-to-body
      :visible.sync="preFlag">
      <printCheckList ref="printCheckList" @back="_ => preFlag=false"></printCheckList>
    </el-dialog>
  </div>
</template>
<script>
import { invHeadModelPullDown, generateInv } from '@/api/cop/hlOutboundDeliveryOrder'
import printCheckList from './component/printCheckList'
export default {
  data () {
    return {
      modelOid: '',
      options: [],
      erpStkOidList: '',
      preFlag: false
    }
  },
  mounted () {
    this.getPullDown()
  },
  components: { printCheckList },
  methods: {
    getPullDown () {
      invHeadModelPullDown().then(res => {
        this.options = res.data
      }).catch(_ => {})
    },
    goBack () {
      this.$emit('back')
    },
    preViewAnnotation () {
      if (!this.modelOid) {
        this.$message.warning('模板名称不能为空，请选择')
        return
      }
      this.preFlag = true
      this.$nextTick(_ => {
        this.$refs.printCheckList.getData({ modelOid: this.modelOid, erpStkOidList: this.erpStkOidList })
      })
    },
    submitAnnotation () {
      if (!this.modelOid) {
        this.$message.warning('模板名称不能为空，请选择')
        return
      }
      generateInv({ modelOid: this.modelOid, erpStkOidList: this.erpStkOidList }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
    }
  }
}
</script>
