<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      size="small"
      btnGroup="refresh,search"
      :form="searchForm"
      :columns="columns"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      height="360"
      :getList="fetchData"
      >
      <span slot="header">人民币日汇率中间价
      <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;人民币对马来西亚林吉特、俄罗斯卢布、南非兰特、韩元、阿联酋迪拉姆、沙特里亚尔、匈牙利福林、波兰兹罗提、丹麦克朗、瑞典克朗、挪威克朗、土耳其里拉、墨西哥比索、泰铢汇率中间价采取间接标价法，即100人民币折合多少外币。人民币对其它10种货币汇率中间价仍采取直接标价法，即100外币折合多少人民币。
      </p>
      </span>

    </table-card>

    <el-dialog title="手动抓取" width="400px" class="configuration-dialog" :visible.sync="downByHandVisible">
      <el-form ref="downByHandForm" :model="downByHandForm" label-width="80px" :rules="rules">
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="日期" prop="createDate">
              <el-date-picker
                v-model="downByHandForm.createDate"
                value-format="yyyy-MM-dd"
                type="date">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="downByHandVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </div>
    </el-dialog>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import * as api from '@/api/cop/exchangeRate'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  name: 'RmbExchangeRate',
  components: {
    ThePage,
    TableCard
  },
  data () {
    return {
      loading: false,
      downByHandVisible: false,
      exportExcelloading: false,
      searchForm: [
        {
          name: 'createDate',
          groupName: ['createDateStart', 'createDateEnd'],
          label: '日期',
          type: 'daterange'
        }
      ],
      downByHandForm: {
        createDate: ''
      },
      columns: [
        { prop: 'createDate', label: '日期', width: '100px' },
        { prop: 'usd', label: '美元' },
        { prop: 'eur', label: '欧元' },
        { prop: 'jpy', label: '日本元' },
        { prop: 'hkd', label: '港币' },
        { prop: 'gbp', label: '英镑' },
        { prop: 'myr', label: '马来西亚林吉特' },
        { prop: 'sur', label: '苏联卢布' },
        { prop: 'aud', label: '澳大利亚元' },
        { prop: 'cad', label: '加拿大元' },
        { prop: 'nzd', label: '新西兰元' },
        { prop: 'sgd', label: '新加坡元' },
        { prop: 'chf', label: '瑞士法郎' },
        // { prop: 'zar', label: '兰特' },
        { prop: 'krw', label: '韩国圆' },
        // { prop: 'aed', label: '迪拉姆' },
        { prop: 'irr', label: '伊朗里亚尔' },
        // { prop: 'huf', label: '福林' },
        // { prop: 'pln', label: '兹罗提' },
        { prop: 'dkk', label: '丹麦克朗' },
        { prop: 'sek', label: '瑞典克朗' },
        { prop: 'nok', label: '挪威克朗' },
        // { prop: 'itl', label: '里拉' },
        // { prop: 'php', label: '比索' },
        { prop: 'thb', label: '泰国铢' },
      ],
      btnGroup: [
        { key: 'Export', label: '导出Excel', type: 'primary' },
        { key: 'DownByHand', label: '手动抓取', type: 'primary' }
      ],
      rules: {
        createDate: [
          { required: true, message: '日期不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  created () {

  },
  methods: {
    fetchData: api.getList,
    handleSave () {
      this.$refs.downByHandForm.validate((valid) => {
        if (valid) {
          api.downByHand(this.downByHandForm).then(res => {
            this.$message.success('抓取成功！')
            this.downByHandVisible = false
            this.$refs.tableCard.query()
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    handleToolBtnClick (key) {
      if (key === 'Export') {
        this.exportExcelloading = true
        const data = this.$refs.tableCard.$refs.dynamicForm.formData
        api.exportExcel(data).then(res => {
          this.$message.success('导出成功！')
          this.exportExcelloading = false
        }).catch(e => {
          this.exportExcelloading = false
        })
      } else if (key === 'DownByHand') {
        this.downByHandVisible = true
      }
    }
  },
}
</script>
