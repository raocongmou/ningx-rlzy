<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      showSelection
      btnGroup="refresh, search"
      :form="searchForm"
      :columns="oriData.columns"
      :paginationParam="paginationParam"
      @selection-change="handleSeletChange"
      :extraBtns="btnGroup"
      noAutoLoad
      @extraBtnAction="handleToolBtnClick"
      :getList="fetchData">
        <span slot="header">订单归属手册</span>
      </table-card>
    <el-dialog v-loading="calcLoad" :visible.sync="dialogState" width="400px">
      <el-form>
            <el-row>
              <el-col :span="24">
                <el-form-item label="手册类型">
                  <!--<el-input v-model="models"></el-input>-->
                  <x-filter-select hiddenId v-model.trim="models" :list="etpArr"></x-filter-select>
                </el-form-item>
              </el-col>
            </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogState = false">取消</el-button>
        <el-button @click="calcFun" type="primary">确 定</el-button>
      </div>
    </el-dialog>
  </the-page>
</template>

<script>
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import * as api from '@/api/erp/erpOrderInfor'
import { getDictionary } from '@/api/common'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  name: 'orderInfor',
  components: {
    ThePage,
    TableCard,
    XFilterSelect
  },
  watch: {

  },
  data () {
    return {
      oriData,
      searchForm: [
        {
          name: 'inputDate',
          groupName: ['createTimeStart', 'createTimeEnd'],
          label: '操作时间',
          type: 'daterange',
          value: ''
        },
        {
          name: 'noExistUcnsDt',
          label: ' ',
          type: 'checkbox',
          labelName: '无订单损耗',
          value: '0'
        },
        {
          name: 'isRelateEml',
          label: ' ',
          type: 'checkbox',
          labelName: '订单已关联手册',
          value: '0'
        },
      ],
      btnGroup: [
        { key: 'Build', label: '生成手册', type: 'primary' },
        { key: 'Back', label: '返回', type: 'primary' },
      ],
      selectArr: [],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
      calcLoad: false,
      etpArr: [],
      models: '',
      dialogState: false
    }
  },
  computed: {

  },
  methods: {
    fetchData: api.orderInfoList,
    getQuery () {
      this.$refs.tableCard.query().then(res => {
        console.log(this.$refs.tableCard.$refs.dynamicForm.formData)
      })
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleBuild () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message.warning('当前数据为空')
      } else {
        // this.calcFun()
        if (this.selectArr.length === 0) {
          this.$message.warning('请选择需要计算的数据')
        } else {
          this.dialogState = true
        }
      }
    },
    calcFun () {
      if (this.models.length === 0) {
        this.$message.warning('请选择手册类型')
      } else {
        let obj = this.$refs.tableCard.$refs.dynamicForm.formData
        if (obj.noExistUcnsDt === '1' || obj.isRelateEml === '1') {
          this.$message.warning('当前数据已经关联，不允许修改')
        } else {
          let arr = []
          for (let i = 0; i < this.selectArr.length; i++) {
            arr.push(this.selectArr[i].ordNo + '_' + this.selectArr[i].gdsMtno + '_' + this.selectArr[i].ucnsVerno)
          }
          this.calcLoad = true
          api.orderInfoBuild(arr.join(','), this.models).then(res => {
            this.$message({
              message: '手册生成成功',
              type: 'success'
            })
            this.dialogState = false
            this.calcLoad = false
            this.$nextTick(() => {
              this.getQuery()
            })
          }).catch(res => {
            this.calcLoad = false
          })
        }
      }
    },
    handleBack () {
      this.$emit('listChild')
    },
    handleSeletChange (val) {
      this.selectArr = val
    },
  },
  created () {
    // this.$refs.tableCard.$refs.dynamicForm.formData
    // this.getQuery()
    this.$nextTick(() => {
      this.getQuery()
      getDictionary('EML_TYPE').then(res => {
        this.etpArr = res.data.EML_TYPE
      })
    })
  }
}
</script>
<style>
</style>
