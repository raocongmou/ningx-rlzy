<template>
  <div>
  <el-table
    style="width: 100%"
    :data="data"
    v-loading="loading"
    highlight-current-row
    fit
    stripe
    ref="oriImgTable">
    <el-table-column label="成品" align="center">
      <el-table-column
        v-for="col in columns"
        :prop="col.prop"
        :type="col.type"
        :label="col.label"
        :width="col.width"
        :min-width="col.minWidth"
        :align="col.align"
        :minWidth="col.minWidth||''"
        :show-overflow-tooltip="col.showOverflowTooltip || false"
        :key="col.prop"/>
    </el-table-column>
    <el-table-column label="HS编码" align="center">
      <el-table-column
        v-for="col in columnsHS"
        :prop="col.prop"
        :type="col.type"
        :label="col.label"
        :width="col.width"
        :min-width="col.minWidth"
        :align="col.align"
        :minWidth="col.minWidth||''"
        :show-overflow-tooltip="col.showOverflowTooltip || false"
        :key="col.prop"/>
    </el-table-column>
  </el-table>
  <el-pagination
    class="table-pagination"
    layout="->, prev, pager, next, jumper, total, sizes"
    :current-page="pagination.pageNumber"
    :page-sizes="pagination.pageSizes"
    :page-size="pagination.pageSize"
    :total="pagination.total"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange">
  </el-pagination>
  </div>
</template>
<script>
import * as api from '@/api/erp/hsCodeCheck'
export default {
  props: {
    docType: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      data: [],
      loading: false,
      queryData: {},
      columns: [
        { 'prop': 'emsNo', 'label': '账册编号' },
        { 'prop': 'gdsSeqno', 'label': '备案序号' },
        { 'prop': 'gdsMtno', 'label': '料号' },
        { 'prop': 'inputCopName', 'label': '企业名称' },
        { 'prop': 'gdsSpcfModelDesc', 'label': '企业规格' },
        { 'prop': 'gdecd', 'label': '商品编码' },
        { 'prop': 'lawfUnitcdNm', 'label': '法定单位' },
        { 'prop': 'secdLawfUnitcdNm', 'label': '法定第二单位' }
      ],
      columnsHS: [
        { 'prop': 'codets', 'label': '商品编码' },
        { 'prop': 'unit1Nm', 'label': '法定单位' },
        { 'prop': 'unit2Nm', 'label': '法定第二单位' }
      ],
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 10,
        'pageNumber': 1,
        'total': 0
      }
    }
  },
  methods: {
    getData (query) {
      this.loading = true
      if (query) {
        this.queryData = Object.assign({}, query)
      }
      let params = {
        pageSize: this.pagination.pageSize,
        pageNum: this.pagination.pageNumber,
        sort: this.pagination.sort,
        sortOrder: this.pagination.sortOrder,
        ...this.queryData
      }
      api.getZcExgList(params).then(res => {
        if (res.data) {
          this.data = res.data
          this.pagination.total = res.total
          this.loading = false
        }
      }).catch(e => {
        this.loading = false
      })
    },
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.getData()
    },
    handleCurrentChange (val) {
      this.pagination.pageNumber = val
      this.getData()
    }
  }
}
</script>
<style lang="scss" scoped>
.table-pagination {
  margin-top: 10px;
  padding: 0;
}
</style>
