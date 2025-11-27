<template>
  <div>
    <el-form class="tp-cus-form" :inline="true" label-width="120px">
      <el-row>
        <el-form-item label="模板名称">
          <el-input v-model="modelNo" maxlength="20"></el-input>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label=" ">
          <el-button @click="addModel" type="primary" size="mini">新增</el-button>
          <el-button size="mini" @click="goBack">取消</el-button>
        </el-form-item>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { invHeadModelAdd, invHeadModelCover } from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      oid: '',
      modelNo: ''
    }
  },
  methods: {
    addModel () {
      if (!this.modelNo) {
        this.$message.warning('模板名称不能为空')
        return
      }
      invHeadModelAdd({ oid: this.oid, modelNo: this.modelNo }).then(res => {
        if (res.code === 2001) {
          this.$confirm('模板名称已经存在，请确认是否覆盖?', '提示', { type: 'warning' }).then(_ => {
            this.coverMode()
          }).catch(_ => {
            this.goBack()
          })
        } else if (res.code === 1) {
          this.$message.success(res.message)
          this.goBack()
        }
      }).catch()
    },
    coverMode () {
      invHeadModelCover({ oid: this.oid, modelNo: this.modelNo }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
    },
    echoData (row) {
      this.oid = row.oid
    },
    goBack () {
      this.$emit('closeDia')
    }
  }
}
</script>
