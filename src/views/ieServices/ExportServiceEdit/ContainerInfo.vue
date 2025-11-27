<template>
  <el-form class="x-form-min" v-loading="loading" :disabled="isReadonly">
    <el-table
      ref='sonTable'
      class="x-table-min"
      style="width: 100%"
      border
      stripe
      highlight-current-row
      size="mini"
      :data="listD">
      <el-table-column
        type="index"
        label="序号"
        align="center"
        width="50">
      </el-table-column>
      <el-table-column
        prop="containerId"
        label="箱号"
        header-align="center"
        :label-class-name="isReadonly?'':'text-danger'"
        min-width="96">
        <template slot-scope="{row, $index}">
          <el-input v-model="row.containerId" size="mini"
                    v-x-enterindex:containerForm="$index+0.1"></el-input>
        </template>
      </el-table-column>
      <el-table-column
        prop="containerSize"
        label="箱型尺寸"
        header-align="center"
        :label-class-name="isReadonly?'':'text-danger'"
        min-width="150">
        <template slot-scope="{row, $index}">
          <el-input v-model="row.containerSize" size="mini"
                    v-x-enterindex:containerForm="$index+0.2"></el-input>
        </template>
      </el-table-column>
      <el-table-column
        prop="lclCount"
        label="拼箱票数"
        header-align="center"
        show-overflow-tooltip
        min-width="120">
        <template slot-scope="{row, $index}">
          <el-input v-model="row.lclCount" size="mini"
                    @keyup.native="inputCorrection(row,'lclCount','integer')"
                    v-x-enterindex:containerForm="$index+0.3"></el-input>
        </template>
      </el-table-column>
      <el-table-column
        prop="containerMd"
        label="集装箱规格"
        header-align="center"
        show-overflow-tooltip
        :label-class-name="isReadonly?'':'text-danger'"
        min-width="120">
        <template slot-scope="{row, $index}">
          <x-select
            v-model="row.containerMd" size="mini"
            :list="dataSource.containerMd"
            v-x-enterindex:containerForm="$index+0.4"></x-select>
        </template>
      </el-table-column>
      <el-table-column
        prop="codeType"
        label="集装箱状态"
        header-align="center"
        show-overflow-tooltip
        :label-class-name="isReadonly?'':'text-danger'"
        min-width="120">
        <template slot-scope="{row, $index}">
          <x-select
            v-model="row.containerType" size="mini"
            :list="dataSource.containerType"
            v-x-enterindex:containerForm="$index+0.41"></x-select>
        </template>
      </el-table-column>
      <el-table-column
        prop="goodsNo"
        label="商品项号关系"
        header-align="center"
        :label-class-name="isReadonly?'':'text-danger'"
        min-width="96">
        <template slot-scope="{row, $index}">
          <el-input v-model="row.goodsNo" size="mini"
                    v-x-enterindex:containerForm="$index+0.5"></el-input>
        </template>
      </el-table-column>
      <el-table-column
        prop="containerWt"
        label="自重"
        header-align="center"
        min-width="72">
        <template slot-scope="{row, $index}">
          <el-input v-model="row.containerWt" size="mini"
                    @focus="addNewRow($index)"
                    v-x-enterindex:containerForm="{index: $index+0.6, next: cb=>{inputCorrection(row,'containerWt','float'); saveRow(row, $index, cb)}}"></el-input>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        header-align="center"
        v-if="!isReadonly"
        width="96">
        <template slot-scope="{row, $index}">
          <el-button type="danger" @click="delRow(row, $index)" size="normal" icon="x-icon-trash-2"
                     title="删除"></el-button>
          <el-button type="primary" @click="saveRow(row, $index)" size="normal" icon="x-icon-save" title="保存"></el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import inputCorrection from '@/utils/inputCorrection'
import XEnterindex from '@/directives/x-enterindex'
import * as api from '@/api/entry/ieServices'
import {
  loadDataSource,
} from '@/api/redis'

export default {
  name: 'ContainerInfo',
  directives: {
    XEnterindex,
  },
  props: {
    params: {
      type: Object,
      default: () => ({ id: '' }),
    },
    readonly: Boolean,
    isCopy: Boolean,
    defaultListD: Array,
  },
  data () {
    return {
      loading: false,
      newItemD: {
        seqNo: '', // 预录入编号
        oid: '', // 主键oid
        containerId: '', // 集装箱号
        containerMd: '', // 集装箱规格
        containerSize: '', // 集装箱尺寸
        containerWt: '', // 集装箱自重
        goodsContaWt: '', // 箱货重量
        goodsNo: '', // 商品项号
        lclCount: '', // 拼箱票数
        lclFlag: '', // 拼箱标识
        tpyeCode: '' // 集装箱状态
      },
      listD: [],
      dataSourceKeys: {
        containerMd: 'codStdContaParam',
        containerType: 'codCusContainerType',
      },
      dataSource: {},
    }
  },
  computed: {
    isReadonly () {
      return this.readonly
    },
  },
  watch: {
    params (newV, oldV) {
      if (newV.id && newV.id !== oldV.id) {
        this.fetchData(newV.id)
      }
    },
    defaultListD (newV) {
      if (this.isCopy && this.params.id) {
        this.listD = newV || []
      }
    },
  },
  methods: {
    inputCorrection,
    fetchData () {
      this.loading = true
      api.getSasContainer({ seqNo: this.params.id }).then(res => {
        this.listD = [...res.data]
        if (!this.isReadonly) {
          this.addNewRow()
        }
        this.loading = false
      }).catch(e => {
        this.loading = false
      })
    },
    getListD () {
      return this.listD
    },
    addRow (data) {
      const index = this.listD.findIndex(el => el.containerId === data.containerId)
      if (index < 0) {
        const row = objectFill({ ...this.newItemD }, data)
        if (this.listD.length > 0 && this.listD[0].containerId && this.params.id) {
          this.listD.push(row)
        } else if (this.listD.length > 0) {
          objectFill(this.listD[0], row)
        } else {
          this.listD = [row]
        }
      }
    },
    addNewRow (index) {
      if (index === undefined || index === this.listD.length - 1) {
        this.listD.push({ ...this.newItemD })
      }
    },
    delRow (row, index) {
      if (row.oid && this.isCopy) {
        this.$message.error('请保存表头！')
        return
      }
      if (row.oid) {
        this.loading = true
        api.deleteSasContainer(row.oid).then(res => {
          this.loading = false
          this.listD.splice(index, 1)
          this.listD.length === 0 && this.addNewRow()
        }).catch(e => {
          this.loading = false
        })
      } else {
        this.listD.splice(index, 1)
        this.listD.length === 0 && this.addNewRow()
      }
    },
    saveRow (row, index, cb = () => '') {
      row = this.listD[index]
      if (!this.validateRow(row)) {
        return
      }
      if (!this.isCopy && this.params.id) {
        this.loading = true
        const pushFn = row.oid ? api.updateSasContainer : api.addSasContainer
        pushFn({ ...row, seqNo: this.params.id }).then(res => {
          objectFill(this.listD[index], res.data)
          cb()
          this.loading = false
        }).catch(e => {
          this.loading = false
        })
      } else {
        this.$message.error('请保存表头！')
      }
    },
    validateRow (row) {
      const fields = { 'containerId': '箱号', 'containerSize': '箱型尺寸', 'containerMd': '集装箱规格', 'goodsNo': '商品项号关系' }
      const keys = Object.keys(fields)
      let message = ''
      let bool = true
      keys.forEach(el => {
        if (row[el] === '') {
          message += `<p style="line-height: 1.5">${fields[el]}: 不能为空</p>`
          bool = false
        }
      })
      if (bool) {
        return true
      } else {
        this.$message({
          type: 'error',
          dangerouslyUseHTMLString: true,
          message,
        })
        return false
      }
    },
  },
  created () {
    if (this.params.id) {
      this.fetchData()
    } else if (this.isCopy) {
      this.listD = this.defaultListD || []
    } else {
      this.listD = [{ ...this.newItemD }]
    }
    // 加载字段数据源
    loadDataSource(this.dataSourceKeys).then(data => {
      this.dataSource = data
    })
  },
}
</script>
