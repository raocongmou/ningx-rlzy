<template>
  <el-dialog
    width="720px"
    :close-on-click-modal="false"
    :title="title || '归类过程'"
    :visible.sync="dialogVisible"
    @opened="handleOpened"
  >
    <div v-loading="loading" style="padding-right: 40px; min-height: 300px">
      <el-timeline class="x-el-timeline--placement-left" v-if="listD.length">
        <el-timeline-item
          v-for="(item, index) in listD"
          :key="index"
          placement="top"
          size="large"
          :timestamp="item.reviewrTime"
          :icon="itemIcon(item.reviewrStatus)"
        >
          <template #dot>
            <span class="dot" :class="itemType(item.reviewrStatus,item.reviewrTime)">{{ item.reviewrLevel }}</span>
          </template>
          <div>
            <el-tag
              style="min-width: 5em; margin-right: 10px;"
              :type="itemType(item.reviewrStatus,item.reviewrTime)">{{ itemStatusText(item.reviewrStatus) }}
            </el-tag>
            <b style="padding-right: 10px;">{{ item.reviewrName }}：</b><span>{{ item.reviewrNote }}</span></div>
          <!--<el-card shadow="hover">
            <h4 style="margin:0 0 10px 0;">{{item.reviewrName}}</h4>
            <div>{{item.reviewrNote}}</div>
          </el-card>-->
        </el-timeline-item>
      </el-timeline>

      <el-alert v-else type="info" center show-icon :closable="false">
        <template #title>{{ loading ? '加载中...' : '没有归类过程！' }}</template>
      </el-alert>
    </div>
  </el-dialog>
</template>

<script>
import { getReviewProcessLog } from '@/api/sas/sasReviewStatusLog'

export default {
  name: 'DialogReviewProcess',
  props: {
    title: String,
    visible: Boolean,
    params: Object,
  },
  data () {
    return {
      listD: [],
      loading: false,
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
    itemType () {
      return (type, time) => {
        if (time) {
          return {
            'N': 'info',
            'D1': 'primary',
            'D2': 'danger',
            'D3': 'success',
            'D4': 'info',
            'T1': 'primary',
            'D5': 'info',
            'T2': 'danger',
            'P': 'success',
          }[type] || 'info'
        } else {
          return 'info'
        }
      }
    },
    itemIcon () {
      return (icon) => {
        return {
          '0': 'el-icon-info',
          '1': 'el-icon-info',
          '3': 'el-icon-error',
          '2': 'el-icon-success',
          '4': 'el-icon-info',
          '5': 'el-icon-info',
        }[icon] || 'el-icon-info'
      }
    },
    itemStatusText () {
      return (status) => {
        return {
          'N': '待归类',
          'D1': '待要素补充',
          'D2': '要素已补充',
          'D3': '待归类校对',
          'D4': '校对通过',
          'T1': '校对不通过',
          'D5': '待复核',
          'T2': '退复核',
          'P': '归类完成',
        }[status] || ''
      }
    },
  },
  methods: {
    fetchData () {
      this.loading = true
      getReviewProcessLog(this.params.billOid).then(res => {
        this.listD = res.data
      }).finally(() => {
        this.loading = false
      })
    },
    handleOpened () {
      this.listD = []
      this.fetchData()
    },
  },
  mounted () {
  },
}
</script>
