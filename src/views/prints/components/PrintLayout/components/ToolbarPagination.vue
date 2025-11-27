<template>
  <div class="toolbar-pagination">
    <el-button class="pbtn" type="info" title="第一页" :disabled="isFirst" @click="first">
      <svg-icon icon-class="prev-first"></svg-icon>
    </el-button>
    <el-button class="pbtn" type="info" title="上页" :disabled="isFirst" @click="prev">
      <svg-icon icon-class="prev"></svg-icon>
    </el-button>
    <el-input class="pinput" :value="currentPage + '/ ' + pageTotal" readonly></el-input>
    <el-button class="pbtn" type="info" title="下页" :disabled="isLast" @click="next">
      <svg-icon icon-class="next"></svg-icon>
    </el-button>
    <el-button class="pbtn" type="info" title="最后一页" :disabled="isLast" @click="last">
      <svg-icon icon-class="next-last"></svg-icon>
    </el-button>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'

export default {
  name: 'ToolbarPagination',
  data () {
    return {}
  },
  computed: {
    pageTotal () {
      return this.$store.getters.printPagination.total
    },
    currentPage () {
      return this.$store.getters.printPagination.current
    },
    isFirst () {
      return this.currentPage === 1
    },
    isLast () {
      return this.currentPage === this.pageTotal
    }
  },
  methods: {
    ...mapMutations({
      setPage: 'SET_PAGINATION',
      setTotal: 'SET_PAGINATION_TOTAL',
      setCurrent: 'SET_PAGINATION_CURRENT'
    }),
    go (num) {
      const cur = num < 1 ? 1 : (num > this.pageTotal ? this.pageTotal : num)
      let unEmit = this.currentPage === 1 && num === 1
      unEmit = unEmit || (this.currentPage === this.pageTotal && num === this.pageTotal)
      unEmit = unEmit || num < 1 || num > this.pageTotal
      this.setCurrent(cur)
      if (!unEmit) {
        this.$emit('update:current', cur)
        this.$emit('change', num)
      }
    },
    prev () {
      this.go(this.currentPage - 1)
    },
    next () {
      this.go(this.currentPage + 1)
    },
    first () {
      this.go(1)
    },
    last () {
      this.go(this.pageTotal)
    }
  }
}
</script>

<style lang="scss">
.toolbar-pagination {
  .pbtn {
    padding: 0.56em 0.71em;
    color: #B3B3B3;
    background-color: #eee;
    border: none;
    & + .pbtn {
      margin-left: 5px;
    }
    &:hover {
      background-color: #ddd;
    }
    &.is-disabled:hover {
      color: #B3B3B3;
      background-color: #eee;
    }
  }
  .pinput {
    width: 70px;
    > input {
      height: 30px;
      text-align: center;
      line-height: 30px;
    }
  }
}
</style>
