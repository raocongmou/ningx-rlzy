<template>
  <el-card class="box-card x-table-card">
    <div class="clearfix">
      <slot name="form"></slot>
    </div>
    <slot name="toolbar"></slot>
    <el-table :data="list"
              ref = "tableTree"
              v-loading="listLoading"
              highlight-current-row
              fit
              stripe
              :height="height"
              v-bind="$attrs"
              :row-key="getRowKeys"
              :expand-row-keys="expands"
              :default-expand-all="expand"
              :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
              @current-change="handleTableCurrentChange"
              @sort-change="handleTableSortChange"
              @row-click="handleRowClick">
      <el-table-column
        v-for="col in columns"
        :prop="col.prop"
        :type="col.type"
        :label="col.label"
        :width="col.width"
        :align="col.align"
        :minWidth="col.minWidth||''"
        :sortable="col.sortable"
        :formatter="formatter(col.formatter)"
        :index="(i)=>(((pagination.pageNumber-1) * pagination.pageSize)  + i + 1)"
        :key="col.prop"/>
      <el-table-column v-if='actionColumns' fixed="right" align="center" label="操作" :width="actionColumnWidth">
        <template slot-scope="scope">
          <el-button
            v-for="action in actionColumns"
            :key="action.key"
            :type="action.type || 'text'"
            size="normal"
            :disabled="action.disabled"
            v-show="actionBtnShow(action.hidden, scope.row)"
            @click.native="handleAction(action.key, scope.row, action)"
            v-text="action.label"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-if="isPagination"
      class="table-pagination"
      layout="total, sizes, ->, prev, pager, next, jumper"
      :current-page="pagination.pageNumber"
      :page-sizes="pagination.pageSizes"
      :page-size="pagination.pageSize"
      :total="pagination.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange">
    </el-pagination>
  </el-card>
</template>

<script>
export default {
  name: 'TableCard',
  components: {},
  props: {
    menuType: {
      type: String,
      default: 'ALL'
    },
    expand: {
      type: Boolean,
      default: false
    },
    height: {
      type: [Number, String],
      default: '484px'
    },
    getList: {
      type: Function
    },
    // form: {
    //   type: Object,
    //   default: () => ({})
    // },
    extraParam: {
      type: Object,
      default: () => ({})
    },
    columns: {
      type: Array,
      required: true
    },
    actionColumnWidth: {
      type: String,
      default: '90'
    },
    isPagination: {
      type: Boolean,
      default: true
    },
    actionColumns: Array,
    AutoLoad: Boolean
  },
  data () {
    return {
      list: [],
      getRowKeys (row) {
        return row.id
      },
      expands: [],
      listLoading: false,
      currentRow: null,
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 10,
        'pageNum': 1,
        'total': 0
      },
      form: {}
    }
  },
  computed: {
    formatter () {
      return (fn) => {
        if (typeof fn === 'function') {
          return fn
        } else if (typeof fn === 'string') {
          // 使用全局过滤器格式化单元格内容
          const res = fn.match(/^([^\f\n\r]*)\(([^\f\n\r]*)\)/)
          const name = res ? res[1] : fn
          const args = res ? (res[2] !== '' ? res[2].split(',') : []) : []
          const filter = this.$options.filters[name]
          return filter && ((...val) => {
            const arr = args.map(el => {
              /* eslint-disable no-eval */
              return window.eval(el)
            })
            return filter(val[2], ...arr)
          })
        }
      }
    },
    // hasForm () {
    //   return this.form.length > 0 || this.$slots.form
    // },
    actionBtnShow () {
      return (hidden, row) => {
        if (typeof hidden === 'function') {
          return !hidden(row)
        } else {
          return !hidden
        }
      }
    }
  },
  methods: {
    fetchData (data = {}, str) {
      if (!str) {
        this.pagination = Object.assign({}, {
          'sort': '',
          'sortOrder': '',
          'pageSizes': [10, 20, 30, 40],
          'pageSize': 10,
          'pageNum': 1,
          'total': 0
        })
      }
      this.listLoading = true
      const page = this.pagination
      const query = { dataType: 'S', ...data, ...this.form }
      const listQuery = this.isPagination ? {
        pageSize: page.pageSize,
        pageNum: page.pageNum,
        sort: page.sort,
        sortOrder: page.sortOrder,
        ...query,
      } : query
      this.getList(listQuery).then(res => {
        this.list = res.data[this.menuType]
        page.total = res.total
        this.listLoading = false
      }).catch(res => {
        this.listLoading = false
      })
    },
    // 查询列表
    searchForm () {
      // if (this.form.length > 0) {
      //   this.$refs.dynamicForm.submit().then(data => {
      //     this.fetchData(data)
      //   })
      // } else {
      //   this.fetchData()
      // }
      this.fetchData(this.form, 'page')
    },
    // query
    query () {
      this.searchForm()
    },
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.searchForm()
    },
    handleCurrentChange (val) {
      this.pagination.pageNum = val
      this.searchForm()
    },
    handleSearch () {
      this.searchForm()
    },
    handleTableCurrentChange (currentRow, oldCurrentRow) {
      this.currentRow = currentRow
    },
    handleTableSortChange ({ column, prop, order }) {
      this.pagination.sort = prop
      this.pagination.sortOrder = order
      this.searchForm()
    },
    /**
     * 操作列点击回调
     * @param row
     */
    handleAction (key, row) {
      this.$emit('action', key, row)
    },
    handleRowClick (row, column, event) {
      this.toExpand(row)
    },
    toExpand (row) {
      this.expands.push(row.id)
    }
  },
  mounted () {
    // this.searchForm()
    this.AutoLoad && this.searchForm()
  }
}
</script>
