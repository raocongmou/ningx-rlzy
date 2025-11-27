<template>
  <div class="task-bar">
    <div class="task-bar__header">
      <h6 class="tit">后台任务列表</h6>
      <TaskbarNav
        class="taskbar-nav--group"
        style="font-size: 14px"
        v-model="formD.createName"
        :list="navD"/>
      <TaskbarNav
        v-if="formD.createName === '1'"
        class="taskbar-nav--tab"
        style="font-size: 14px"
        v-model="formD.status"
        :list="subNavD"/>
      <TaskbarNav
        v-else
        class="taskbar-nav--tab"
        style="font-size: 14px"
        v-model="formD.statusTa"
        :list="subNavD"/>
    </div>
    <!-- <el-scrollbar class="task-bar__body" wrap-class="task-bar__body-inner">
      <div class="tasks">
        <div v-if="currentListD.length === 0" style="text-align: center; color: #999">
          <span>没有任务信息！</span>
        </div>
        <TaskbarItem
          v-for="task in currentListD"
          :key="task.oid"
          :task="task"
        ></TaskbarItem>
      </div>
    </el-scrollbar> -->
  </div>
</template>
<script>
import { createDate } from '@/utils'
import { 
  // getTaskStatusList, 
  stopTaskStatusList } from '@/api/optStatusTask'
import TaskbarNav from './TaskbarNav'
// import TaskbarItem from './TaskbarItem'

export default {
  name: 'Taskbar',
  components: {
    TaskbarNav,
    // TaskbarItem,
  },
  data () {
    return {
      navD: [
        { label: '1', text: '我操作的' },
        { label: '2', text: 'TA操作的' },
      ],
      subNavD: [
        { label: '', text: '全部' },
        { label: 'N', text: '未处理' },
        { label: 'C', text: '处理中' },
        { label: 'E', text: '处理异常' },
        { label: 'Y', text: '处理完成' },
      ],
      // listD: [],
      formD: {
        createName: '1',
        status: '',
        statusTa: '',
      }
    }
  },
  computed: {
    currentListD () {
      return this.listD.filter(item => {
        if (this.formD.createName === '1') {
          return item.createName === this.$store.getters.userId && (this.formD.status === '' || item.status === this.formD.status)
        } else {
          return item.createName !== this.$store.getters.userId && (this.formD.statusTa === '' || item.status === this.formD.statusTa)
        }
      })
    },
  },
  methods: {
    fetchData () {
      getTaskStatusList(res => {
        const newList = (res.data || []).sort((a, b) => {
          return createDate(b.createTime).getTime() - createDate(a.createTime).getTime()
        })
        if (this.listD.length) {
          newList.forEach(item => {
            const oldItem = this.listD.find(el => el.oid === item.oid)
            if (oldItem && oldItem.status !== item.status) {
              this.notification(item)
            } else if (!oldItem) {
              this.notification(item)
            }
          })
        }
        this.listD = newList
      })
    },
    notification (task) {
      // 只提示最近6秒内更新的异步导入状态
      const isShowNotify = ((new Date()).getTime() - createDate(task.updateTime).getTime()) <= 60000
      if (isShowNotify) {
        if (document.getElementById(task.oid)) {
          document.getElementById(task.oid).click()
        } else {
          // iframe发起的导入，完成时向iframen内广播
          if (task.status === 'Y') {
            try {
              const asyncImportData = JSON.stringify({ asyncImportId: task.oid })
              const frames = window.frames
              for (let i = 0; i < frames.length; i++) {
                frames[i].postMessage(asyncImportData, '*')
              }
            } catch (error) {
              console.error(error)
            }
          }
        }
        this.$notify({
          position: 'bottom-right',
          type: { N: 'info', C: 'warning', E: 'error', Y: 'success' }[task.status],
          title: { N: '未处理', C: '处理中', E: '异常', Y: '完成' }[task.status],
          message: task.operate,
        })
      }
    },
  },
  mounted () {
    // this.fetchData()
  },
  destroyed () {
    stopTaskStatusList()
  }
}
</script>

<style lang="scss">
@import "~@/styles/variables.scss";
.task-bar {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-color: #f2f2f3;
  display: flex;
  flex-direction: column;
}

.task-bar__header {
  padding: 20px;

  .tit {
    margin: 0 0 20px 0;
    font-size: 16px;
    color: #666;
  }
}

.task-bar__body {
  position: relative;
  flex: 1;
  width: 100%;
}

.task-bar__body-inner {
  overflow-x: hidden;
}

.tasks {
  padding: 0 20px 20px;
}

.task {
  display: flex;
  padding: 10px;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
  overflow: hidden;
  border: 1px solid #d0d0d0;
  border-radius: 5px;
  background-color: #fff;
}

.task__status {
  display: inline-block;
  width: 56px;
  height: 56px;
  font-size: 14px;
  color: #fff;
  text-align: center;
  border-radius: 56px;
  line-height: 56px;
  background-color: $--color-primary;

  &.info {
    background-color: $--color-info;
  }

  &.warning {
    position: relative;
    background-color: $--color-warning;

    &:after {
      display: block;
      content: '';
      position: absolute;
      left: -4px;
      top: -4px;
      width: 64px;
      height: 64px;
      border: 2px solid rgba(255, 255, 255, 0);
      border-left-color: #4895ff;
      border-right-color: #4895ff;
      border-radius: 56px;
      animation: rotating 3s linear infinite;
    }
  }

  &.error {
    background-color: $--color-danger;
  }

  &.success {
    background-color: $--color-success;
  }
}

.task__inner {
  flex: 1;
  padding-left: 10px;
  overflow: hidden;
}

.task-title {
  display: flex;
  color: #999;
  font-size: 12px;
  justify-content: space-between;
}

.task-content {
  font-weight: bold;
  padding: 10px 0 10px 0;
}

.task-result {
  word-break: break-word;
  max-height: 48px;
  overflow: hidden;
  transition: max-height 0.3s cubic-bezier(0.7, 0.3, 0.1, 1);
}

.task-footer {
  padding-top: 10px;
  color: #999;
  font-size: 12px;
}
</style>
