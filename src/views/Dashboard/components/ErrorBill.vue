<template>
  <div>
    <div class="card-header no-border" style="margin-top: 20px; height: 28px">
      <span class="left-span">
        <i class="yichang" />
        <span>异常单据信息</span>
      </span>
      <div style="float: right; display: flex">
        <mini-pagination
          v-model="paginationData"
          :total="paginationTotal"
          @change="handleRefreshErrorBill"
        />
        <!--        <el-button-group round>
                  <slot name="toolbarBtn"></slot>
                  <el-button size="mini" title="刷新" icon="el-icon-refresh" @click="handleRefreshErrorBill"></el-button>
                </el-button-group>-->
      </div>
    </div>
    <div class="card-body" style="padding-top: 12px">
      <table-card
        ref="tableCard"
        class="card-box-inner-box"
        stripe
        tight
        no-pagination
        no-auto-load
        size="default"
        height="240px"
        min-height="180px"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        rowKey="rownum"
        :extraParam="paginationData"
        :defaultCkFirstItem="false"
        :columns="columns"
        :getList="fetchData"
      >
      </table-card>
    </div>
  </div>

</template>

<script>
import { getErrorBillList } from '@/api/homepage'
import MiniPagination from './MiniPagination'

export default {
  name: 'ErrorBill',
  components: {
    MiniPagination
  },
  data () {
    return {
      paginationTotal: 0,
      paginationData: {
        pageNum: 1,
        pageSize: 20
      },
      columns: [
        { prop: 'bizType', label: '单据类型', width: '128px' },
        { prop: 'seqNo', label: '单据编号', width: '164px' },
        { prop: 'errorStatus', label: '异常状态', width: '96px' },
        { prop: 'errorCause', label: '异常原因' },
        { prop: 'dclTime', label: '申报时间', width: '96px' }
      ]
    }
  },
  methods: {
    fetchData: getErrorBillList,
    // 刷新按钮
    handleRefreshErrorBill (v) {
      this.$refs.tableCard.query(v).then(res => {
        this.paginationTotal = res.total
      })
    }
  }
}
</script>
