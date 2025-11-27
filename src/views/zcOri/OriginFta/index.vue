<template>
  <the-page>
    <el-card>
      <template #header>
        <b>协定税率查询</b>
      </template>
      <div class="fta-content">
        <h4 style="margin-top: 0;">请到中国自由贸易区服务网查询</h4>
        <el-link style="font-size: 18px" href="http://fta.mofcom.gov.cn/" target="_blank">http://fta.mofcom.gov.cn/
        </el-link>
      </div>
    </el-card>
  </the-page>
</template>
<script>
export default {
  name: 'OriginFta'
}
</script>

<style lang="scss" scoped>
.fta-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 360px;
  font-size: 22px;
}
</style>
