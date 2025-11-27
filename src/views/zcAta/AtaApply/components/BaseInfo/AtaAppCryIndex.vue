<template>
  <div
    class="fieldset"
    style="margin-top: 20px"
  >
    <div class="fieldset__title">添加"临时进口国/地区"</div>

    <ata-app-cry-form
      ref="detailForm"
      :readonly="currentFormAction === 'view'"
      :params="detailFormParams"
    />

    <table-card
      ref="tableCard"
      style="margin-top: 20px"
      border
      stripe
      tight
      no-auto-load
      size="small"
      btnGroup="refresh"
      labelWidth="96px"
      :extra-param="extraParams"
      :extraBtns="currentFormAction==='view' ? tableOption.btnGroup : tableOption.btnGroupEdit"
      :columns="tableOption.columns"
      :getList="fetchData"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>
  </div>
</template>

<script>
import {
  selectAtaAppCryList,
  deleteAppCryById
} from '@/api/crrc/zcAtaAppCry'
import listMixin from '@/mixins/listMixin'
import AtaAppCryForm from './AtaAppCryForm'
import tableOption from './tableOption'

export default {
  name: 'AtaAppCryIndex',
  mixins: [listMixin({
    api: {
      delete: deleteAppCryById,
      deleteById: deleteAppCryById
    }
  })],
  components: {
    AtaAppCryForm
  },
  props: {
    readonly: Boolean,
    params: {
      type: Object,
      default: () => ({
        dataNo: '' // 表头id
      })
    }
  },
  data () {
    return {
      currentFormAction: 'view', // 'view,add,edit'
      orderChooseVisible: false,
      currentRow: null,
      tableOption: tableOption.call(this)
    }
  },
  computed: {
    extraParams () {
      return {
        dataNo: this.params.dataNo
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
    fetchData: selectAtaAppCryList,

    handleAdd () {
      this.currentFormAction = 'add'
    },

    handleEdit () {
      this.currentFormAction = 'edit'
    },

    handleSave () {
      this.$refs.detailForm.save().then(res => {
        if (this.currentFormAction === 'add') {
          this.$refs.tableCard.query()
        } else {
          this.$refs.tableCard.refresh()
        }
        this.$message.success('保存成功！')
      })
    },

    handleCancelSave () {
      this.currentFormAction = 'view'
    },

    handleCurrentChangeBefore (row, done) {
      done()
    },

    handleCurrentChange (row) {
      this.currentRow = row
      this.currentFormAction = 'view'
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.query(this.extraParams)
    })
  }
}
</script>
