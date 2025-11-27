export default {
  props: {
    title: {
      type: String,
      default: '预警标题'
    }
  },
  data () {
    return {
      btnGroup: [
        { key: 'CloseWarn', label: '不再提醒', type: 'warning' }
      ],
      columns: []
    }
  },
  methods: {
    closeWarn () {
      return Promise.resolve()
    },
    handleCloseWarn ({ currentRow }) {
      this.$confirm('确认不再提醒吗？', '提示', { type: 'warning' }).then(() => {
        this.closeWarn(currentRow.oid, currentRow).then(res => {
          this.$message.success(res.message || '设置成功')
          this.refresh()
        })
      }).catch(_ => _)
    }
  }
}
