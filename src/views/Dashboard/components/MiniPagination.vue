<template>
  <el-pagination
    class="pagination--simple"
    style="padding: 0"
    layout=" prev, jumper, next, total, sizes"
    :page-sizes="[20, 50, 200, 500, 1000]"
    :current-page="paginationD.pageNum"
    :page-size="paginationD.pageSize"
    :total="total"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<script>
export default {
  name: 'MiniPagination',
  props: {
    total: {
      type: Number,
      default: 0
    }
  },
  data () {
    return {
      paginationD: {
        pageNum: 1,
        pageSize: 20
      }
    }
  },
  methods: {
    handleChange () {
      this.$emit('input', this.paginationD)
      this.$emit('change', this.paginationD)
    },
    handleSizeChange (val) {
      this.paginationD.pageSize = val
      this.handleChange()
    },
    handleCurrentChange (val) {
      this.paginationD.pageNum = val
      this.handleChange()
    }
  },
  mounted () {
    this.handleChange()
  }
}
</script>

<style lang="scss" scoped>
.pagination--simple::v-deep {
  .el-pagination__jump {
    font-size: 0;
    margin: 0;
  }

  .el-pagination__sizes {
    margin: 0;

    .el-input--mini {
      margin: 0;
    }
  }
}
</style>
