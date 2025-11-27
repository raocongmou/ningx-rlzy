<template>
  <el-dialog
    width="720px"
    :close-on-click-modal="false"
    :title="title || '复核过程'"
    :visible.sync="dialogVisible"
    @opened="handleOpened"
  >
    <div v-loading="loading" style="padding-right: 40px; min-height: 300px">
      <el-timeline class="x-el-timeline--placement-left">
        <el-timeline-item
          v-for="(item, index) in listD"
          :key="index"
          placement="top"
          size="large"
          :timestamp="item.reviewrTime"
          :icon="itemIcon(item.reviewrStatus)"
        >
          <template #dot>
            <span class="dot" :class="itemType(item.reviewrStatus,item.reviewrTime)">{{item.reviewrLevel}}</span>
          </template>
          <div>
            <el-tag
              style="min-width: 5em; margin-right: 10px;"
              :type="itemType(item.reviewrStatus,item.reviewrTime)">{{itemStatusText(item.reviewrStatus)}}
            </el-tag>
            <b style="padding-right: 10px;">{{item.reviewrName}}：</b><span>{{item.reviewrNote}}</span></div>
          <!--<el-card shadow="hover">
            <h4 style="margin:0 0 10px 0;">{{item.reviewrName}}</h4>
            <div>{{item.reviewrNote}}</div>
          </el-card>-->
        </el-timeline-item>
      </el-timeline>
    </div>
  </el-dialog>
</template>

<script>
import { getReviewProcessLog } from '@/api/sas/reviewFlow'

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
      }
    },
    itemType () {
      return (type, time) => {
        if (time) {
          return { '0': 'info', '1': 'primary', '3': 'danger', '2': 'success', '4': 'info', '5': 'primary' }[type] || 'info'
        } else {
          return 'info'
        }
      }
    },
    itemIcon () {
      return (icon) => {
        return { '0': 'el-icon-info', '1': 'el-icon-info', '3': 'el-icon-error', '2': 'el-icon-success', '4': 'el-icon-info', '5': 'el-icon-info' }[icon] || 'el-icon-info'
      }
    },
    itemStatusText () {
      return (status) => {
        return { '0': '制单', '1': '待复核', '3': '退单', '2': '已复核', '4': '申报', '5': '撤回' }[status] || ''
      }
    }
  },
  methods: {
    fetchData () {
      this.loading = true
      getReviewProcessLog(this.params).then(res => {
        this.listD = res.data
      }).finally(() => {
        this.loading = false
      })
    },
    handleOpened () {
      this.listD = []
      this.fetchData()
    }
  },
  mounted () {
  }
}
</script>
