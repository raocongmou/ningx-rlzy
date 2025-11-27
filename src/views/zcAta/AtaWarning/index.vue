<template>
  <the-page>
    <el-card header="ATA单证册管理预警提示">
      <el-button type="primary" size="mini" @click="dialogVisible = true">设置</el-button>
      <div style="float: right">
        <el-button-group round>
          <slot name="toolbarBtn"></slot>
          <el-button size="mini" title="刷新" icon="el-icon-refresh" @click="refreshAll()"></el-button>
        </el-button-group>
      </div>
      <div :key="refreshKey">
        <AtaAppDateWarn ref="appDate"></AtaAppDateWarn>
        <AtaComeDateWarn ref="comeDate"></AtaComeDateWarn>
        <AtaAppTempGoodsDateWarn ref="appTempGoodsDate"></AtaAppTempGoodsDateWarn>
        <AtaComeTempGoodsDateWarn ref="comeTempGoodsDate"></AtaComeTempGoodsDateWarn>
      </div>
    </el-card>
    <Setting :visible.sync="dialogVisible" @success="handleSettingSuccess"></Setting>
  </the-page>
</template>

<script>
import AtaAppDateWarn from './components/AtaAppDateWarn'
import AtaComeDateWarn from './components/AtaComeDateWarn'
import AtaAppTempGoodsDateWarn from './components/AtaAppTempGoodsDateWarn'
import AtaComeTempGoodsDateWarn from './components/AtaComeTempGoodsDateWarn'
import Setting from './Setting'

export default {
  name: 'AtaWarning',
  components: {
    AtaAppDateWarn,
    AtaComeDateWarn,
    AtaAppTempGoodsDateWarn,
    AtaComeTempGoodsDateWarn,
    Setting,
  },
  data () {
    return {
      refreshKey: 1,
      dialogVisible: false,
    }
  },
  computed: {},
  methods: {
    handleSettingSuccess () {
      this.refreshKey += 1
    },
    refreshAll () {
      this.$refs.appDate.$refs.tableCard.query()
      this.$refs.comeDate.$refs.tableCard.query()
      this.$refs.appTempGoodsDate.$refs.tableCard.query()
      this.$refs.comeTempGoodsDate.$refs.tableCard.query()
    },
  },
  mounted () {
  },
}
</script>
