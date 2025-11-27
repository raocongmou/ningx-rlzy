<template>
  <div class="bill--box container-box">
    <div class="bill-block-title">集装箱信息</div>
    <el-form :model="form" size="mini">
      <el-row>
        <el-col :span="8">
          <el-form-item label="集装箱号" label-width="96px">
            <el-input v-model="form.containerId" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="集装箱规格" label-width="112px">
            <x-filter-select v-model="form.containerMd" disabled :list="optionDataSource.codStdContaParam"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="自重" label-width="96px">
            <el-input v-model="form.containerWt" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="拼箱标识" label-width="96px">
              <x-filter-select v-model="form.lclFlag" disabled :list="optionDictionary.LCL_FLAG"></x-filter-select>
          </el-form-item>
        </el-col>
         <el-col :span="16">
          <el-form-item label="商品项号关系" label-width="112px">
            <el-input v-model="form.goodsNo" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      labelWidth="80px"
      noAutoLoad
      row-class-name="text-center"
      header-cell-class-name="text-center"
      btnGroup="refresh"
      :extraParam="tableQuery"
      v-model="list"
      @row-click="handleRowClick"
      :columns="columns"
      height="auto"
      :getList="fetchData">
    </table-card>
  </div>
</template>
<script>
import * as api from '@/api/sas/docEntryList'
import { getDataSource, getDictionary } from '@/api/common'
import TableCard from '@/components/TableCard'
import XFilterSelect from '@/components/XFilterSelect'
export default {
  components: {
    TableCard,
    XFilterSelect
  },
  props: {
    oid: {
      type: String,
      default: ''
    },
    formInfo: {
      type: Object
    }
  },
  data () {
    return {
      loading: false,
      tableQuery: {
        parentOid: ''
      },
      form: {
        containerId: '',
        containerMd: '',
        containerWt: '',
        lclFlag: '',
        goodsNo: ''
      },
      list: [],
      tableNames: 'codStdContaParam',
      dictionaryValue: 'LCL_FLAG',
      optionDataSource: {},
      optionDictionary: {},
      columns: [
        { prop: 'containerId', label: '集装箱号' },
        { prop: 'containerMdNm', label: '集装箱规格' },
        { prop: 'containerWt', label: '自重' },
        { prop: 'lclFlagNm', label: '拼箱标识' },
        { prop: 'goodsNo', label: '商品项号关系' }
      ]
    }
  },
  watch: {
    'formInfo.oid': function (v) {
      if (v) {
        this.tableQuery.parentOid = this.formInfo.oid
        this.$refs.tableCard.query()
      }
    },
    list: function (v) {
      if (v.length > 0) {
        this.getInfo(v[0].oid)
      } else {
        for (let key in this.form) {
          this.form[key] = ''
        }
      }
    }
  },
  created () {
    this.tableQuery.parentOid = this.formInfo.oid
    this.initData()
  },
  mounted: function () {
    this.$nextTick(function () {
      this.$refs.tableCard.query()
    })
  },
  methods: {
    fetchData: api.getSasDocDecContainer,
    initData () {
      if (this.tableNames !== '') {
        getDataSource(this.tableNames).then(res => {
          this.optionDataSource = res.data
        })
      }
      if (this.dictionaryValue !== '') {
        getDictionary(this.dictionaryValue).then(res => {
          this.optionDictionary = res.data
        })
      }
    },
    getInfo (id) {
      api.getSasDocDecContainerInfo(id).then(res => {
        if (res.data) {
          for (let key in this.form) {
            this.form[key] = res.data[key]
          }
        }
      })
    },
    handleRowClick (row) {
      this.getInfo(row.oid)
    }
  }
}
</script>

<style lang="scss" scoped>
  .bill-block-title {
    padding: 20px 0 10px 0;
  }
</style>
