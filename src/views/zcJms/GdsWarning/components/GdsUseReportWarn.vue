<template>
  <div class="warn-box">
    <div class="warn-box__title">《减免税货物使用状况报告书》预警提示</div>
    <el-table :data="listD" stripe size="mini">
      <el-table-column label="预警提示">
        <div> 每年1季度需向主管海关递交《减免税货物使用状况报告书》，请及时办理！</div>
      </el-table-column>
      <el-table-column label="操作" width="90px">
        <template #default="scope">
          <el-button type="warning" size="normal" @click="handleCloseWarn(scope.row)">不再提醒</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
import { selectZcJmsWarnparasetWarning, zcJmsWarnparasetCloseWarning } from '@/api/crrc/zcJmsWarnparaset'

export default {
  data () {
    return {
      listD: []
    }
  },
  methods: {
    fetchData () {
      selectZcJmsWarnparasetWarning().then(res => {
        if (res.data) {
          this.listD = Array.isArray(res.data) ? res.data : [res.data]
        } else {
          this.listD = []
        }
      })
    },
    handleCloseWarn (row) {
      this.$confirm('确认不再提醒吗？', '提示', { type: 'warning' }).then(() => {
        zcJmsWarnparasetCloseWarning(row.oid).then(res => {
          this.fetchData()
        })
      }).catch(_ => _)
    }
  },
  mounted () {
    this.fetchData()
  }
}
</script>

<style lang="scss" scoped>
@import "../style.scss";
</style>
