<template>
  <el-dialog
    width="900px"
    :close-on-click-modal="false"
    :title="title || '单据处理过程'"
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
        >
          <template #dot>
            <span class="dot" :class="itemType(item.reviewrStatus)">{{listD.length-index}}</span>
          </template>
          <div style="display: flex;width: 100%;">
            <div style="width: 15%;">
              <p style="margin-top:6px;text-align: center"><b>{{item.reviewrType}}</b></p>
            </div>
            <div style="width: 35%;display:flex">
              <el-tag
                style="min-width: 5em; margin-right: 10px;"
                :type="itemType(item.reviewrStatus)">{{item.reviewrStatusName}}
              </el-tag>
              <p style="margin-top: 6px">
                <b style="padding-right: 10px;">操作人：{{item.reviewrName}}</b>
              </p>
            </div>
            <div style="width: 50%;">
              <span style="font-size: 12px">{{item.reviewrNote?item.reviewrNote:''}}</span>
            </div>
          </div>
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
import { selectSasReviewLogList } from '@/api/sas/reviewFlow'

export default {
  name: 'DialogReview',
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
      return (code) => {
        if (code.includes('T')) {
          return 'danger'
        } else if (code.includes('P')) {
          return 'success'
        } else if (code.includes('D')) {
          return 'primary'
        } else if (code.includes('N')) {
          return 'warning'
        } else {
          return 'info'
        }
        /* if (time) {
              return { '0': 'info', '1': 'primary', '3': 'danger', '2': 'success', '4': 'info', '5': 'primary' }[code] || 'info'
            } else {
              return 'info'
            } */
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
    /* itemStatusText () {
          return (status) => {
            return { '0': '制单', '1': '待复核', '3': '退单', '2': '已复核', '4': '申报', '5': '撤回' }[status] || ''
          }
        } */
  },
  methods: {
    fetchData () {
      this.loading = true
      console.log('打印billoid', this.params)
      selectSasReviewLogList(this.params).then(res => {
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
<style lang="scss" scoped>
.dot.primary {
  color: #409eff;
}

.dot.success {
  color: #67c23a;
}

.dot.warning {
  color: #E6A23C;
}

.dot.danger {
  color: #f56c6c;
}

.dot.info {
  color: #909399;
}

.el-tag.el-tag--primary {
  background-color: #e4f1ff;
  border-color: #d7eee8;
  color: #409eff;
}
</style>
