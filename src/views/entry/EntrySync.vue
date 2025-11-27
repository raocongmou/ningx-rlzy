<template>
  <el-card v-loading="loading">
    <div class="search_filter">
      <el-row>
        <el-col :span="8" class="tem">
          <label class="text">企业类别：</label>
          <div class="list">
            <el-select v-model="downForm.etpsCategory">
              <el-option value="A" label="A-报关申报单位"></el-option>
              <el-option value="B" label="B-消费使用/生产销售单位"></el-option>
              <el-option value="C" label="C-报关收发货人"></el-option>
              <el-option value="D" label="D-报关录入单位"></el-option>
            </el-select>
          </div>
        </el-col>
        <el-col :span="8" class="tem">
          <label class="text">单据状态：</label>
          <div class="list">
            <el-select v-model="orderStatus">
              <el-option
                v-for="item in orderStatusArr"
                :key="item.value"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </div>
        </el-col>
      </el-row>
      <el-row class="tem">
        <label class="text">单据入库时间：</label>
        <el-row class="list" style="margin-right:0;">
          <span :class="{'active': status === 'day'}" @click="status = 'day'">当天</span>
          <span :class="{'active': status === 'week'}" @click="status = 'week'">本周</span>
          <span :class="{'active': status === 'month'}" @click="status = 'month'">本月</span>
          <span :class="{'active': status === 'defined'}" @click="()=>{status = 'defined'; dataTime=''}">自定义</span>
          <el-date-picker
            style="margin-left:10px; width: 280px"
            v-if="status === 'defined'"
            v-model="time"
            size="small"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-row>
      </el-row>
      <el-row class="tem" style="margin-top: 30px;">
        <el-button
          type="primary"
          size="small"
          :disabled="!status || !orderStatus"
          @click="downLoadOrder"
          icon="el-icon-download">同步单一窗口报关单
        </el-button>
        <span class="text-danger ml-3">(同步数据请至进出口报关单查看)</span>
        <!--
        <el-button
          style="margin-left:50px;"
          type="warning"
          size="small"
          :disabled="baseObject.dateType && !baseObject.synStatus"
          @click="setSysTime"
          icon="el-icon-setting">自动同步设置
        </el-button>
        <span class="tip-text" v-if="!baseObject.dateType">您还没设置同步时间</span>
        <label v-else style="margin: 0 0 0 10px;">
          <el-radio-group
            size="small"
            @change="changeState"
            v-model="baseObject.synStatus">
            <el-radio-button :label="0">停用</el-radio-button>
            <el-radio-button :label="1">启动</el-radio-button>
          </el-radio-group>
          <span class="tip-text" v-if="baseObject.synStatus">您设置了 <a style="color:#008CFF">{{text}}</a> 同步</span>
          <span class="tip-text" v-else>已停止自动同步</span>
        </label>
        -->
      </el-row>
      <el-row class="tem" style="margin-top:30px;">
        <table-card
          :columns="columns"
          ref="vcUpdataTable"
          class="x-table-card--normal"
          :getList="fetchData">
          <ul class="nav x-nav-tab x-nav-tab--border mb-3" slot="toolbar">
            <li class="nav-link">更新日记</li>
          </ul>
        </table-card>
      </el-row>
      <el-dialog
        title="自动同步设置"
        :visible.sync="dialogVisible"
        v-loading="dialogLoading"
        :close-on-click-modal="false"
        width="600px">
        <el-select
          @change="changeType"
          style="width:30%;"
          v-model="sysFromSet.dateType">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
        <el-select v-if="sysFromSet.dateType==='week'" v-model="sysFromSet.synDay" style="width:30%;">
          <el-option
            v-for="n in 7"
            :key="n"
            :label="weekArr[n-1]"
            :value="n"
          ></el-option>
        </el-select>
        <el-select v-if="sysFromSet.dateType==='month'" v-model="sysFromSet.synDay" style="width:30%;">
          <el-option
            v-for="n in 28"
            :key="n"
            :value="n"
            :label="n+'号'"
          ></el-option>
        </el-select>
        <el-time-select style="width:30%; margin: 0 0 0 10px;"
                        v-if="sysFromSet.dateType"
                        :picker-options="{start: '00:00', step: '01:00', end: '23:30'}"
                        v-model="sysFromSet.synTime">
        </el-time-select>
        <span slot="footer" class="text-right">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button @click="updateTime" :disabled="!sysFromSet.synTime" type="primary">确 定</el-button>
        </span>
      </el-dialog>
    </div>
  </el-card>
</template>
<script>
import TableCard from '@/components/TableCard'
import * as bill from '@/api/entry/bill'

export default {
  name: 'EntrySync',
  components: {
    TableCard,
  },
  watch: {
    // weekStep (val) {
    //   this.sysFromSet.synDay = val
    // },
    // monthStep (val) {
    //   this.sysFromSet.synDay = val
    // },
    baseObject (val) {
      const dateType = {
        'day': '天',
        'week': this.weekArr[val.synDay - 1],
        'month': '月' + val.synDay + '号',
      }[val.dateType] || ''
      this.text = `每${dateType} ${val.synTime}`
    },
  },
  data () {
    return {
      loading: false,
      status: '',
      dataTime: '',
      dialogVisible: false,
      dialogLoading: false,
      radio: '',
      options: [
        {
          value: 'day',
          label: '每天',
        }, {
          value: 'week',
          label: '每周',
        }, {
          value: 'month',
          label: '每月',
        },
      ],
      orderStatusArr: [
        {
          value: '0',
          label: '未结关',
        }, {
          value: '1',
          label: '已结关',
        },
      ],
      dataType: '',
      time: '',
      weekArr: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      weekStep: 1,
      monthStep: 1,
      columns: [
        { prop: 'taskCode', label: '同步任务号' }, // 列的属性与 el-table-column 的属性是一样的
        { prop: 'createName', label: '操作员' },
        { prop: 'synStatusName', label: '状态' },
        { prop: 'updateTime', label: '同步时间' },
        { prop: 'synTypeName', label: '同步类型' },
        { prop: 'synContent', label: '同步内容' },
        { prop: 'synResult', label: '同步结果' },
      ],
      sysFromSet: {
        // synStatus: 0,
        // dateType: '',
        // synDay: 0,
        // synTime: ''
      },
      baseObject: {},
      text: '',
      orderStatus: '',
      downForm: {
        etpsCategory: '',
        tableFlag: '',
        dateType: '',
        beginTime: '',
        endTime: '',
      },
    }
  },
  methods: {
    fetchData: bill.sysDiary,
    setSysTime () {
      this.dialogVisible = true
      this.sysFromSet = Object.assign({}, this.baseObject)
    },
    changeType () {
      this.sysFromSet.synTime = ''
      this.sysFromSet.synDay = 1
      this.sysFromSet = { ...this.sysFromSet }
    },
    updateTime () {
      let type = ''
      if (!this.baseObject.dateType) {
        type = 'add'
      } else {
        type = 'update'
      }
      this.sysFromSet.synStatus = 1
      this.dialogLoading = true
      bill.upDataTime(type, this.sysFromSet).then(res => {
        this.dialogLoading = false
        this.dialogVisible = false
        this.baseObject = { ...res.data }
      }).catch(e => {
        this.dialogLoading = false
      })
    },
    changeState () {
      this.loading = true
      bill.upDataTime('update', this.baseObject).then(res => {
        if (this.baseObject.synStatus === 0) {
          this.$message('已停止自动更新')
        } else {
          this.$message('已开启自动更新')
        }
        this.loading = false
        this.baseObject = { ...res.data }
      }).catch(e => {
        this.loading = false
        if (this.baseObject.synStatus === 0) {
          this.baseObject.synStatus = 1
        } else {
          this.baseObject.synStatus = 0
        }
      })
    },
    getTimeConfig () {
      this.loading = true
      bill.sysConfig().then(res => {
        this.loading = false
        this.baseObject = res.data || {}
      }).catch(e => {
        this.loading = false
      })
    },
    downLoadOrder () {
      this.downForm.tableFlag = this.orderStatus
      this.downForm.dateType = this.status
      this.downForm.beginTime = this.time[0] || ''
      this.downForm.endTime = this.time[1] || ''
      this.loading = true
      bill.synEntryFromSingleWindow(this.downForm).then(res => {
        this.$message('已开始同步')
        this.loading = false
        this.$refs.vcUpdataTable.query()
      }).catch(e => {
        this.loading = false
      })
    },
  },
  created () {
    this.getTimeConfig()
  },
}
</script>
<style lang="scss" scoped>
.search_filter {
  overflow: hidden;

  .tem {
    margin-bottom: 10px;
    position: relative;
    overflow: hidden;

    .text {
      float: left;
      width: 110px;
      font-size: 14px;
      line-height: 32px;
      height: 32px;
      color: #333;
    }

    .list {
      margin-left: 110px;
      margin-right: 60px;

      span {
        display: inline-block;
        text-align: center;
        min-width: 70px;
        padding-left: 0;
        line-height: 32px;
        cursor: pointer;
        color: #999;

        &.active {
          border: 1px solid #008cff;
          color: #008cff;
          background: url('/static/img/choise.png') no-repeat right -1px;
        }
      }
    }

    .more {
      position: absolute;
      right: 0;
      top: 0;
      width: 60px;
      text-align: center;
      height: 32px;
      line-height: 32px;
      color: #008cff;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .spe {
    .el-button {
      padding: 10px 20px;
    }
  }

  .tip-text {
    margin-left: 10px;
    font-size: 12px;
    color: #999;
  }
}
</style>
