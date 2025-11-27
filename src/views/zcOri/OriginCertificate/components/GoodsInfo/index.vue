<template>
  <div>
    <detail-form
      ref="detailForm"
      style="margin-bottom: 20px"
      :readonly="currentFormAction === 'view'"
      :params="detailFormParams"
    ></detail-form>

    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      size="small"
      btnGroup="refresh"
      labelWidth="96px"
      :columns="tableOption.columns"
      :extraBtns="currentFormAction === 'view' ? tableOption.btnGroup : tableOption.btnGroupEdit"
      :getList="fetchData"
      :extraParam="extraParams"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>
  </div>
</template>

<script>
import { selectZcOriCertBodyList } from '@/api/crrc/zcOriCertHead'
import DetailForm from './DetailForm'
import tableOption from './tableOption'

export default {
  name: 'GoodsInfo',
  components: {
    DetailForm
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        dataNo: ''
      })
    }
  },
  data () {
    return {
      currentFormAction: 'view', // 'view,add,edit'
      currentRow: null,
      tableOption: tableOption.call(this)
    }
  },
  computed: {
    extraParams () {
      return {
        dataNo: this.headInfo.dataNo
      }
    },
    detailFormParams () {
      return {
        dataNo: this.extraParams.dataNo,
        oid: this.currentFormAction === 'add' ? '' : (this.currentRow || {}).oid
      }
    }
  },
  methods: {
    fetchData: selectZcOriCertBodyList,

    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },

    handleView (row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: 'Detail',
          id: row.oid,
          action: 'view'
        }
      })
    },

    handleEdit () {
      this.currentFormAction = 'edit'
    },

    handleCurrentChangeBefore (row, done) {
      done()
    },

    handleCurrentChange (row) {
      this.currentRow = row
      this.currentFormAction = 'view'
    },

    handleUploadDialogDone () {
      this.$refs.tableCard.query()
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.tableCard.query(this.extraParams)
    })
  }
}
</script>
