<template>
  <the-page>
    <div class="timeline-box" style="background-color: #fff;padding: 20px;overflow: hidden;">
      <el-timeline>
        <el-timeline-item
          placement="top"
          v-for="(item, index) in activties"
          :key="index"
          :timestamp="item.timestamp"
          :type="item.type"
          :icon="item.icon"
          :size="item.size"
        >
        <el-card>
          <h4 style="margin: 0;">{{item.content}}</h4>
          <p>{{item.rmk}}</p>
        </el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </the-page>
</template>
<script>
export default {
  data () {
    return {
      activties: [
        {
          timestamp: '2019-06-26 01:22',
          content: '张三',
          type: 'success',
          icon: 'el-icon-success',
          size: 'large',
          rmk: '关注下1号批次的料件数据'
        },
        {
          timestamp: '2019-06-26 03:00',
          content: '李四',
          type: 'success',
          icon: 'el-icon-success',
          size: 'large',
          rmk: '1号批次的料件数据无误'
        },
        {
          timestamp: '2019-06-26 06:50',
          content: '王五',
          type: 'danger',
          icon: 'el-icon-error',
          size: 'large',
          rmk: '总价有误,马上修改'
        },
        {
          timestamp: '--',
          content: '赵六',
          type: 'priamry',
          size: 'large'
        },
        {
          timestamp: '--',
          content: '田七',
          type: 'priamry',
          size: 'large'
        }
      ]
    }
  }
}
</script>
<style lang="scss" scoped>
  .timeline-box {
    width: 800px;
    li {
      list-style: none;
    }
  }
  .el-card .el-card__body {
    padding: 10px!important;
  }
</style>
