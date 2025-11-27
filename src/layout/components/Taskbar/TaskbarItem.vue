<template>
  <div class="task">
    <span class="task__status" :class="status(task.status)">{{statusText(task.status)}}</span>
    <div class="task__inner">
      <div class="task-title">
        <span title="任务加入时间">{{task.createTime}}</span>
        <span class="task-time" title="运行时长" v-if="task.status!=='N'">
          <i class="el-icon-time"></i>
          <task-stopwatch :time="task.createTime"
                          v-if="task.createTime ===task.updateTime || task.status === 'C'"></task-stopwatch>
          <span v-else>{{elapsedTime(task.createTime, task.updateTime)}}</span> 秒
        </span>
      </div>
      <div class="task-content"><i class="el-icon--link"/>
        <router-link
          class="task-time-start"
          v-if="frontComment.fullPath"
          title="打开操作页面"
          :to="frontComment.fullPath"
        ><i style="padding-right: 0.5em" class="el-icon-link"/><strong>{{task.operate}}</strong></router-link>
        <span class="task-time-start" v-else><strong>{{task.operate}}</strong></span>
      </div>
      <div
        class="task-result"
        ref="elResult"
        :style="resultStyle"
        v-html="task.result"
      ></div>
      <el-button v-if="hasMoreToggle" type="text" @click="handleMoreToggle">{{moreToggle?'收起':'展开'}}</el-button>
      <div class="task-footer">
        <span title="操作人员"><i class="el-icon-user"></i> <span>{{task.createName}}</span></span>
      </div>
    </div>
  </div>
</template>
<script>
import { createDate } from '@/utils'
import TaskStopwatch from './TaskStopwatch'

export default {
  name: 'TaskbarItem',
  components: {
    TaskStopwatch
  },
  props: {
    task: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      moreToggle: false,
      hasMoreToggle: false,
    }
  },
  computed: {
    resultStyle () {
      return this.moreToggle ? `max-height: ${this.$refs.elResult.scrollHeight}px` : ''
    },
    status () {
      return (v) => {
        return { N: 'info', C: 'warning', E: 'error', Y: 'success' }[v]
      }
    },
    statusText () {
      return (v) => {
        return { N: '未处理', C: '处理中', E: '异常', Y: '完成' }[v]
      }
    },
    elapsedTime () {
      return (start, end) => {
        const sTime = createDate(start).getTime()
        const eTime = createDate(end).getTime()
        return (eTime - sTime) / 1000
      }
    },
    frontComment () {
      return this.task.frontComment ? JSON.parse(this.task.frontComment) : {}
    }
  },
  methods: {
    handleMoreToggle () {
      this.moreToggle = !this.moreToggle
    },
    showMoreToggleBtn () {
      const elResult = this.$refs.elResult
      const onTransitionEnd = () => {
        this.hasMoreToggle = this.resultStyle && elResult.clientHeight > 48
          ? true
          : elResult.scrollHeight > elResult.clientHeight
        elResult.removeEventListener('transitionend', onTransitionEnd)
      }
      onTransitionEnd()
      elResult.addEventListener('transitionend', onTransitionEnd)
    }
  },
  updated () {
    this.showMoreToggleBtn()
  },
  mounted () {
    this.hasMoreToggle = this.$refs.elResult.scrollHeight > this.$refs.elResult.clientHeight
  }
}
</script>
