<template>
  <the-page>
    <el-card header="减免税货物管理预警提示">
      <el-button type="primary" size="mini" @click="dialogVisible = true">设置</el-button>
      <div :key="refreshKey">
        <GdsLimitDateWarn></GdsLimitDateWarn>
        <DevLimitDateWarn></DevLimitDateWarn>
        <GdsUseReportWarn></GdsUseReportWarn>
      </div>
    </el-card>
    <Setting :visible.sync="dialogVisible" @success="handleSettingSuccess"></Setting>
  </the-page>
</template>

<script>
import DevLimitDateWarn from './components/DevLimitDateWarn'
import GdsLimitDateWarn from './components/GdsLimitDateWarn'
import GdsUseReportWarn from './components/GdsUseReportWarn'
import Setting from './Setting'

export default {
  name: 'GdsWarning',
  components: {
    DevLimitDateWarn,
    GdsLimitDateWarn,
    GdsUseReportWarn,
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
