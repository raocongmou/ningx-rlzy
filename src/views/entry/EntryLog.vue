<template>
  <the-page>
    <el-card v-loading="loading">
      <h5 class="m-0" slot="header">报关单：{{ $route.query.seqNo }}</h5>
      <ul class="x-timeline list-unstyled" v-if="listD.length > 0">
        <li class="x-timeline__item" v-for="(item, index) in listD" :key="index">
          <span class="x-timeline-date">{{item.createTime}}</span>
          <div class="x-timeline-head">
            <span class="x-timeline-type"></span>
          </div>
          <div class="x-timeline-content">
            <div class="x-timeline-chat">
              {{item.logContent}}<br>
            </div>
          </div>
        </li>
      </ul>
      <el-alert v-if="listD.length === 0" title="没有日志！" :closable="false"></el-alert>
    </el-card>
  </the-page>
</template>
<script>
import ThePage from '@/components/ThePage'
import * as api from '@/api/entry/entryLog'

export default {
  name: 'EntryLog',
  components: { ThePage },
  data () {
    return {
      loading: false,
      listD: []
    }
  },
  methods: {
    handleCancel () {
      this.$router.back()
    },
    getLogData () {
      this.loading = true
      let query = {}
      query.seqNo = this.$route.query.seqNo
      // query.seqNo = '201809291701160001'
      api.getEntryLog(query).then(res => {
        this.listD = res.data
        this.loading = false
      })
    }
  },
  created () {
    this.getLogData()
  }
}
</script>

<style lang="scss" scoped>

/**
日志
 */

.x-timeline {

}

.x-timeline__header,
.x-timeline__item {
  position: relative;
  margin-left: 180px;
  &:before {
    display: block;
    content: '';
    position: absolute;
    left: -2px;
    top: 0;
    height: 100%;
    border-left: 2px solid #e8e8e8;
  }
  &:first-child {
    &:before {
      height: 50%;
      top: auto;
      bottom: 0;
    }
  }
  &:last-child {
    &:before {
      height: 50%;
    }
  }
  &:only-child {
    &:before {
      display: none;
    }
  }
}

.x-timeline-title {
  position: relative;
  display: inline-block;
  min-width: 140px;
  margin: 20px 0 20px -70px;
  padding: 8px 1em;
  text-align: center;
  font-size: 14px;
  border-radius: 2px;
  background: #ccc;
}

.x-timeline-date {
  position: absolute;
  width: 150px;
  left: -180px;
  top: 50%;
  margin-top: -9px;
  text-align: right;
}

.x-timeline-head {
  position: absolute;
  left: -16px;
  top: 50%;
  margin-top: -8px;
  width: 30px;
  text-align: center;
}

.x-timeline-icon {
  display: inline-block;
  width: 30px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  color: #dadcec;
  background-color: #545ca6;
  border-radius: 20px;
  z-index: 10;
}

.x-timeline-type {
  display: inline-block;
  width: 18px;
  height: 18px;
  line-height: 18px;
  text-align: center;
  background-color: #fff;
  border-radius: 100px;
  //border: 2px solid transparent;
  border: 1px solid #545ca6;
}

.x-timeline-content {
  padding: 10px 0;
  margin-left: 35px;
}

.x-timeline-chat {
  position: relative;
  margin: 0;
  padding: 8px;
  max-width: 75%;
  color: #333;
  line-height: 1.6;
  border: 1px solid #f2f2f2;
  border-radius: 10px;
  background-color: #f2f2f2;

  .chat-content-inner {
    white-space: pre-wrap;
    word-break: normal;
  }

  &:before {
    position: absolute;
    margin-top: -8px;
    top: 50%;
    left: -8px;
    display: block;
    height: 0;
    content: "";
    border-style: solid;
    border-width: 3px 8px 6px 0;
    border-color: transparent #f2f2f2 transparent transparent;
  }
}

.x-timeline-msg {
  position: relative;
  margin: 0;
  padding: 8px;
  max-width: 75%;
  color: #333;
  line-height: 1.6;
}

.x-timeline--log {
  .x-timeline-type {
    color: #C6CBD5;
    border-color: #C6CBD5;
  }

}
</style>
