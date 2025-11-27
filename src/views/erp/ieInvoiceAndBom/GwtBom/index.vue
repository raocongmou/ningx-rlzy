<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="mini"
      :show-selection="!onlyReset"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      :extraBtns="btnGroup"
      :extra-param="extraParam"
      :defaultCkFirstItem="false"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :getList="fetchData">
      <span slot="header">{{onlyReset? 'BOM重置': 'BOM导入'}}</span>
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/gwtBom'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
// import DialogImportToBill from '../components/DialogImportToBill'

export default {
  name: 'GwtBom',
  components: {
    ThePage,
    TableCard,
    // DialogImportToBill
  },
  props: {
    onlyReset: Boolean
  },
  data () {
    return {
      oriData,
      loading: false,
      formD: {},
      paginationParam: {
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
      },
      btnGroupReset: [
        { key: 'Reset', label: '重置', type: 'primary', loading: false },
      ],
      btnGroupImport: [
        { key: 'ImportAll', label: '全部导入', type: 'primary', loading: false },
        {
          key: 'Import',
          label: '导入',
          type: 'primary',
          loading: false,
          disabled ({ selectedRows }) {
            return !(selectedRows && selectedRows.length > 0)
          }
        },
      ],
      total: 0
    }
  },
  computed: {
    extraParam () {
      return { flag: this.onlyReset ? 'W' : 'Y' }
    },
    btnGroup () {
      return this.onlyReset ? this.btnGroupReset : this.btnGroupImport
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return api.gwtBomList(params).then(res => {
        this.total = res.total
        return res
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    getSelectedIds (prop = 'oid') {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard.getSelectedRows() || []).map(el => el[prop])
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    generateUcnsDt (idList, btn) {
      btn.loading = true
      api.generateUcnsDt(idList).then(res => {
        this.$message({
          message: typeof res.data === 'string' ? res.data : '导入成功！',
          dangerouslyUseHTMLString: true,
          type: 'success',
        })
        this.getData()
      }).finally(() => {
        btn.loading = false
      })
    },
    handleImport (data, btn) {
      this.getSelectedIds().then(idList => {
        this.generateUcnsDt(idList, btn)
      })
    },
    handleImportAll ({ list }, btn) {
      this.$confirm(`当前列表显示的所有数据将全部导入！`, '全部导入', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const idList = list.map(el => el.oid)
        if (idList && idList.length) {
          this.generateUcnsDt(idList.join(','), btn)
        }
      }).catch(_ => _)
    },
    handleReset (data, btn) {
      if (this.total) {
        this.$confirm(`根据查询条件,将重置 <b style="color:red">${this.total}</b> 条数据！`, '重置', {
          dangerouslyUseHTMLString: true,
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          btn.loading = true
          api.reSetStatus({
            prodCode: this.formD.prodCode,
            bomVersion: this.formD.bomVersion,
          }).then(res => {
            this.$message({
              message: `重置成功,共重置了 <b style="color:red">${(res.data || []).length}</b> 条数据!`,
              dangerouslyUseHTMLString: true,
              type: 'success',
            })
            this.getData()
          }).finally(() => {
            btn.loading = false
          })
        }).catch(_ => _)
      } else {
        this.$message.warning('没有重置数据!')
      }
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    }
  }
}
</script>
