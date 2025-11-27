<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <x-dynamic-form
        ref="vcDynamicForm"
        class="cus-form x-query-form"
        :fields="oriData.form">
        <div class="clearfix" style="width: 100%; margin-top: 10px">
          <div class="float-right">
            <el-button @click="handleQuery" type="primary">搜索</el-button>
            <el-button @click="handleResetFiled">清除</el-button>
          </div>
        </div>
      </x-dynamic-form>
    </div>
    <table-card
      ref="vcTableCardPre"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      height="360px"
      labelWidth="80px"
      btnGroup="refresh"
      :extraBtns="btnGroup"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="200"
      :extraParam="formD"
      :columns="oriData.tableData.columns"
      :actionColumns="actionColumns"
      @extraBtnAction="handleToolBtnActions"
      @action="handleActions"
      :getList="fetchData">
    </table-card>
  </the-page>
</template>
<script>
import oriData from './data.js'
import {
  listSasLading,
  declareSasLading,
  deleteSasLading,
} from '@/api/entry/ladingShip'
import TableCard from '@/components/TableCard'

export default {
  name: 'LadingShipList',
  components: {
    TableCard,
  },
  data () {
    return {
      oriData: oriData(this),
      actionColumns: [
        {
          key: 'Sent',
          label: '发送',
          disabled: (row) => {
            // return row.currentStatus !== '0' || row.isScene == 'Y'
            return true
          },
        },
        {
          key: 'Edit',
          label: '修改',
          disabled: (row) => {
            console.log(row.isScene)
            return row.currentStatus !== '0' || row.isScene === 'Y'
          },
        }, // 除了"key"属性，其他的属性与el-button相同
        {
          key: 'Delete',
          label: '删除',
          disabled: (row) => {
            return row.currentStatus !== '0' || row.isScene === 'Y'
          },
        },
        { key: 'Look', label: '查看' },
      ],
      formD: {},
      btnGroup: [
        { key: 'New', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      ],
    }
  },
  computed: {
    queryParam () {
      return {}
    },
  },
  methods: {
    fetchData: listSasLading,
    getData (params) {
      if (this.activeName === 'pre') {
        this.$refs.vcTableCardPre.query(params)
      } else {
        this.$refs.vcTableCard.query(params)
      }
    },
    handleQuery () {
      this.$refs.vcDynamicForm.submit().then(params => {
        this.formD = params
        this.$refs.vcTableCardPre.query(this.formD)
      })
    },
    handleToolBtnActions (key) {
      if (key === 'New') {
        this.addDate()
      }
    },
    handleResetFiled () {
      this.$refs.vcDynamicForm.resetForm()
    },
    handleNew () {
    },
    handleSent (row) {
      declareSasLading({ seqNo: row.seqNo }).then(res => {
        this.$message({
          message: '发送成功',
          type: 'success'
        })
        this.handleQuery()
      })
    },
    handleDelete (row) {
      this.$confirm('确定删除').then(() => {
        deleteSasLading({ seqNo: row.seqNo }).then(res => {
          this.$message({
            message: '删除成功',
            type: 'success'
          })
          this.handleQuery()
        })
      })
    },
    handleLook (row) {
      this.$router.push({
        path: '/entry/LadingShipEdit',
        query: {
          ...this.$route.query,
          seqNo: row.seqNo,
          handleType: 'look'
        },
      })
    },
    handleEdit (row) {
      this.$router.push({
        path: '/entry/LadingShipEdit',
        query: {
          ...this.$route.query,
          seqNo: row.seqNo,
          handleType: 'edit'
        },
      })
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    addDate () {
      this.$router.push({
        path: '/entry/LadingShipEdit',
        query: {
          ...this.$route.query,
          handleType: 'add'
        },
      })
    }
  },
  created () {
  },
  mounted () {
  },
}
</script>
<style lang="scss" scoped>
.entry-list-box {
  margin: 0 auto;
  .title-bar {
    line-height: 48px;
    border-top: 3px solid #e7eaec;
    border-bottom: 1px solid #e7eaec;
    padding: 0 15px;
  }

  .search-box {
    background: #fff;
    margin-bottom: 15px;

    .form-box {
      padding: 15px;
    }
  }

  .table-box {
    background: #fff;

    .tab-box {
      padding: 15px;
    }
  }
}
</style>

<style>
.cus-form {
  display: flex;
  flex-wrap: wrap;
}

.cus-form > .el-form-item {
  flex: 0 0 33.33%;
  padding: 0 5px;
  margin: 0 0 10px 0;
  width: 33%;
}
</style>
