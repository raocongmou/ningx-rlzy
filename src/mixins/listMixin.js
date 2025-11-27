export default function (configs = {}) {
  configs = Object.assign({
    tableCardRef: 'tableCard',
    api: {
      delete () {
        return Promise.resolve()
      },
      deleteById () {
        return Promise.resolve()
      },
    },
  }, configs)

  return {
    methods: {
      fetchData () {
        return Promise.resolve({ data: [], total: 0 })
      },

      query (tempParam) {
        this.$refs[configs.tableCardRef].query(tempParam)
      },

      refresh () {
        this.$refs[configs.tableCardRef].refresh()
      },

      toPage (query, pageName = 'Detail') {
        this.$router.push({
          path: this.$route.path,
          query: {
            _page: pageName,
            action: 'add',
            ...query,
          },
        })
      },

      toDetail (query = {}) {
        this.toPage(query)
      },

      deleteByIds (ids, deleteApi = 'delete') {
        this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
          configs.api[deleteApi](ids).then(res => {
            this.$message.success(res.message || '删除成功')
            this.refresh()
          })
        })
      },

      /* 表格工具栏按钮操作 */
      handleToolBtnClick (key, btn, data) {
        if (this['handle' + key]) {
          this['handle' + key](data, btn)
        } else {
          console.error(`handle${key}(data, btn)方法未定义`)
        }
      },

      /* 表格操作列按钮 */
      handleAction (key, row) {
        if (this['handle' + key]) {
          this['handle' + key]({ currentRow: row })
        } else {
          console.error(`handle${key}(data, btn)方法未定义`)
        }
      },

      /**
       * 刷新
       */
      handleRefresh () {
        this.refresh()
      },

      /**
       * 增加
       */
      handleAdd () {
        this.toDetail()
      },

      /**
       * 删除多选
       * @param selectedRows
       */
      handleDelete ({ selectedRows }) {
        if (selectedRows && selectedRows.length > 0) {
          const idList = selectedRows.map(row => row.oid)
          this.deleteByIds(idList.join(','))
        } else {
          this.$message.warning('请选择删除数据')
        }
      },

      /**
       * 删除单行
       * @param currentRow
       */
      handleDeleteById ({ currentRow }) {
        if (currentRow) {
          this.deleteByIds(currentRow.oid, 'deleteById')
        } else {
          this.$message.warning('请选择删除数据')
        }
      },

      /**
       * 编辑
       * @param currentRow
       */
      handleEdit ({ currentRow }) {
        this.toDetail({
          id: currentRow.oid,
          action: 'edit',
        })
      },

      /**
       * 查阅
       * @param currentRow
       */
      handleView ({ currentRow }) {
        this.toDetail({
          id: currentRow.oid,
          action: 'view',
        })
      },
    },

    activated () {
      if (this.$route.meta.isUseCache) {
        this.refresh()
        this.$route.meta.isUseCache = false
      }
    },
  }
}
