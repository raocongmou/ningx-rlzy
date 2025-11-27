<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>订单材料追溯一览表</span></div>
      <el-form ref="form" :model="form" :rules="{}" label-width="180px" size="small">
          <el-row>
            <el-col :span="12">
              <el-form-item label="申报时间"  class="full-width-datepicker">
                <el-date-picker
                  v-model="form.dclTime"
                  type="daterange"
                  value-format="yyyy-MM-dd"
                  range-separator="至"
                  unlink-panels
                  start-placeholder="开始日期"
                  end-placeholder="结束日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备案序号" prop="iputrecSeqno">
                <el-input v-model.trim="form.iputrecSeqno"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="订单编号" prop="ientPoNo">
                <el-input v-model.trim="form.ientPoNo" placeholder=""></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="企业原始料号" prop="originalGdsMtno">
                <el-input v-model.trim="form.originalGdsMtno" placeholder=""></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row style="text-align:right">
            <el-button type="primary" size="small" @click="getData">搜索</el-button>
            <el-button type="" size="small" @click="resetForm">清除</el-button>
          </el-row>
        </el-form>
    </div>
    <div class="primary-table-box">
      <div class="toolbar-btn">
        <el-button type="primary" size="small" @click="exportExcel">导出</el-button>
      </div>
      <el-table
        highlight-current-row
        fit
        stripe
        class="x-table-card--normal"
        ref="table"
        size="small"
        align="center"
        border
        :data="tableData"
        style="width: 100%">
        <template v-for="col in columns">
            <el-table-column
              :prop="col.prop"
              :key="col.prop"
              :align="col.align"
              :type="col.type"
              :showOverflowTooltip="col.showOverflowTooltip"
              :label="col.label"
              :width="col.width">
              <template v-for="item in col.children">
                <el-table-column
                  :prop="item.prop"
                  :key="item.prop"
                  :align="item.align"
                  :showOverflowTooltip="col.showOverflowTooltip"
                  :type="item.type"
                  :label="item.label"
                  :width="item.width">
                  <template v-for="it in item.children">
                    <el-table-column
                      :prop="it.prop"
                      :key="it.prop"
                      :align="it.align"
                      :showOverflowTooltip="col.showOverflowTooltip"
                      :type="it.type"
                      :label="it.label"
                      :width="it.width">
                    </el-table-column>
                  </template>
                </el-table-column>
              </template>
            </el-table-column>
          </template>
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
  </the-page>
</template>
<script>
import * as api from '@/api/sas/entryReverseInoutDetail'
export default {
  name: 'orderMaterail',
  components: {},
  data () {
    return {
      form: {
        iputrecSeqno: '',
        dclTime: [],
        ientPoNo: '',
        originalGdsMtno: ''
      },
      tableData: [],
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 50, 100],
        'pageSize': 10,
        'pageNumber': 1,
        'total': 0
      },
      columns: [
        {
          prop: 'index',
          type: 'index',
          width: 50,
          align: 'center',
          label: '序号'
        },
        {
          prop: 'iEntPoNo',
          label: '订单编号'
        },
        {
          prop: 'iputrecSeqno',
          label: '料件备案序号',
          width: 100
        },
        {
          prop: 'originalGdsMtno',
          label: '企业料件料号',
          width: 100
        },
        {
          prop: 'originalGdsNm',
          label: '企业物料名称',
          width: 100
        },
        {
          prop: 'igdecd',
          label: '料件商品编码',
          width: 100
        },
        {
          prop: 'igdsNm',
          label: '料件商品名称',
          width: 140,
          showOverflowTooltip: true
        },
        {
          label: '进口资料',
          align: 'center',
          children: [
            {
              label: '进口资料',
              align: 'center',
              children: [
                {
                  prop: 'idecDocNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'iitemNo',
                  label: '项号',
                },
                {
                  prop: 'idclTime',
                  label: '申报时间',
                  width: 120
                }
              ]
            },
            {
              label: '进口核注清单',
              align: 'center',
              children: [
                {
                  prop: 'iinvtNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'igdsSeqno',
                  label: '序号',
                },
              ]
            },
            {
              label: '进口报关单',
              align: 'center',
              children: [
                {
                  prop: 'iseqNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'icontrItem',
                  label: '序号',
                },
              ]
            },
            {
              label: '入库单',
              align: 'center',
              children: [
                {
                  prop: 'istockNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'istockGdsno',
                  label: '序号',
                },
              ]
            },
          ]
        },
        {
          label: '出口资料',
          align: 'center',
          children: [
            {
              label: '出库单',
              align: 'center',
              children: [
                {
                  prop: 'estockNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'estockGdsno',
                  label: '序号'
                },
              ]
            },
            {
              label: '出口资料',
              align: 'center',
              children: [
                {
                  prop: 'edecDocNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'eitemNo',
                  label: '项号'
                },
                {
                  prop: 'edclTime',
                  label: '申报时间',
                  width: 120
                }
              ]
            },
            {
              label: '出口核注清单',
              align: 'center',
              children: [
                {
                  prop: 'einvtNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'egdsSeqno',
                  label: '序号'
                },
              ]
            },
            {
              label: '出口报关单',
              align: 'center',
              children: [
                {
                  prop: 'eseqNo',
                  label: '编号',
                  width: 120
                },
                {
                  prop: 'econtrItem',
                  label: '序号'
                },
              ]
            },
          ]
        },
        {
          prop: 'eGQty',
          label: '出口耗用数量'
        },
        {
          prop: 'reverseQty',
          label: '进出冲销数量'
        }
      ]
    }
  },
  computed: {
    countTableParams () {
      let params = Object.assign({}, this.form)
      params.dclTimeStart = params.dclTime[0]
      params.dclTimeEnd = params.dclTime[1]
      delete params.dclTime
      let obj = {
        pageSize: this.pagination.pageSize,
        pageNum: this.pagination.pageNumber,
        sort: this.pagination.sort,
        sortOrder: this.pagination.sortOrder,
        ...params
      }
      return obj
    },
  },
  methods: {
    getData () {
      api.getList(this.countTableParams).then(res => {
        this.tableData = res.data
        this.pagination.total = res.total
      })
    },
    resetForm () {
      this.form.dclTime = []
      this.form.iputrecSeqno = ''
      this.form.ientPoNo = ''
      this.form.originalGdsMtno = ''
    },
    exportExcel () {
      api.exportExcel(this.countTableParams).then()
    },
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.fetchCountTableData()
    },
    handleCurrentChange (val) {
      this.pagination.pageNumber = val
      this.fetchCountTableData()
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.getData()
    })
  }
}
</script>
