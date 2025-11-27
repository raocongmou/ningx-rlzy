<template>
  <the-page>
    <el-card header="原产地证管理预警提示">
      <el-button type="primary" size="mini" @click="dialogVisible = true">设置</el-button>
      <div :key="refreshKey">
        <OriLimitDateWarn></OriLimitDateWarn>
      </div>
    </el-card>
    <Setting :visible.sync="dialogVisible" @success="handleSettingSuccess"></Setting>
  </the-page>
</template>

<script>
import OriLimitDateWarn from './components/OriLimitDateWarn'
import Setting from './Setting'

export default {
  name: 'OriginWarning',
  components: {
    OriLimitDateWarn,
    Setting
  },
  data () {
    return {
      refreshKey: 1,
      dialogVisible: false
    }
  },
  computed: {},
  methods: {
    handleSettingSuccess () {
      this.refreshKey += 1
    }
  },
  mounted () {
  }
}
</script>
