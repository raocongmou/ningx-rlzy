<template>
  <div class="warn-box">
    <div class="warn-box__title">{{ title }}</div>
    <table-card
      ref="tableCard"
      stripe
      tight
      noPagination
      size="mini"
      height="auto"
      :visualHeight="0"
      :columns="columns"
      :getList="fetchData"
      :actionColumns="actionColumns"
      @action="handleAction"
    >
    </table-card>
  </div>
</template>

<script>
import { selectAtaAppTempGoodsDateWarning, zcAtaAppCloseWarning } from '@/api/crrc/zcAtaApphead'

export default {
  props: {
    title: {
      type: String,
      default: '下列出境单证册暂时出境货物将满六个月需复运进境，请及时处理：'
    }
  },
  data () {
    return {
      columns: [
        { minWidth: '120', prop: 'ataNo', label: '出境单证册号' },
        { minWidth: '120', prop: 'outDate', label: '货物出境日期' }
      ],
      actionColumns: [
        { key: 'CloseWarn', label: '不再提醒', type: 'warning' }
      ]
    }
  },
  methods: {
    fetchData (params) {
      return new Promise((resolve, reject) => {
        selectAtaAppTempGoodsDateWarning().then(res => {
          res.data = res.data ? res.data[1] : []
          resolve(res)
        }).catch(reject)
      })
    },
    handleAction (key, row) {
      if (this['handle' + key]) {
        this['handle' + key]({ currentRow: row })
      } else {
        console.error(`handle${key}(data, btn)方法未定义`)
      }
    },
    handleCloseWarn (row) {
      let data = row.currentRow
      data.warnFlag = '2'
      return new Promise((resolve, reject) => {
        zcAtaAppCloseWarning(data).then(res => {
          if (res.code === 1) {
            this.$message.success('设置成功！')
            this.$refs.tableCard.query()
          }
        })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "../style.scss";
</style>
