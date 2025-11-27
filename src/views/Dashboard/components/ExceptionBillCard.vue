<template>
  <table-card
    ref="tableCard"
    title="异常单据信息"
    border
    stripe
    tight
    no-pagination
    size="default"
    height="280"
    row-class-name="text-center"
    header-cell-class-name="text-center"
    :defaultCkFirstItem="false"
    :columns="columns"
    :getList="fetchData"
  >
    <li class="f1"></li>
    <li class="f2"></li>
    <li class="f3"></li>
    <li class="f4"></li>
    <li class="f5"></li>
  </table-card>
</template>

<script>
export default {
  name: 'ExceptionBillCard',
  data () {
    return {
      columns: [
        { prop: 'f1', label: '单据类型' },
        { prop: 'f2', label: '单据编号' },
        { prop: 'f3', label: '异常状态' },
        { prop: 'f4', label: '异常原因' },
        { prop: 'f5', label: '申报时间' }
      ]
    }
  },
  methods: {
    fetchData () {
      return Promise.resolve({
        data: [
          { f1: 'xxxxxxx', f2: 'xxxxxxx', f3: 'xxxxxxx', f4: 'xxxxxxx', f5: 'xxxxxxx' },
          { f1: 'xxxxxxx', f2: 'xxxxxxx', f3: 'xxxxxxx', f4: 'xxxxxxx', f5: 'xxxxxxx' },
          { f1: 'xxxxxxx', f2: 'xxxxxxx', f3: 'xxxxxxx', f4: 'xxxxxxx', f5: 'xxxxxxx' },
          { f1: 'xxxxxxx', f2: 'xxxxxxx', f3: 'xxxxxxx', f4: 'xxxxxxx', f5: 'xxxxxxx' },
          { f1: 'xxxxxxx', f2: 'xxxxxxx', f3: 'xxxxxxx', f4: 'xxxxxxx', f5: 'xxxxxxx' },
        ],
        total: 0
      })
    }
  }
}
</script>
