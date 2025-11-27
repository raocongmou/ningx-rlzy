<template>
  <the-page id="offcutbox">
    <div class="formBox topForm">
      <div class="formBox-title">
        <span>边角料执行情况</span>
      </div>
      <el-form ref="searchForm" :model="formD" size="small" :rules="rules" label-width="120px">
        <el-row>
          <el-col :span="8" class="cus-with-check">
            <el-form-item :label="pagekey+'编号'" prop="emlNo">
              <el-select @change="handleNoChange" v-model="formD.emlNo" :filterable="true">
                <el-option
                  v-for="(opt, optIndex) in emlNoList"
                  :key="optIndex"
                  :label="opt.text"
                  :value="opt.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报核次数" prop="chgTmsCnt">
              <el-select
                :disabled="pageType === 1"
                placeholder="请选择"
                @change="handleCntChange"
                v-model="formD.chgTmsCnt"
              >
                <el-option :lable="请选择" :value="''"></el-option>
                <el-option
                  v-for="(it, index) in chgTmsCntList"
                  :key="index"
                  :label="it.text"
                  :value="it.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报开始日期" prop="dclTimeStart">
              <el-date-picker v-model="formD.dclTimeStart" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="申报结束日期" prop="dclTimeEnd">
              <el-date-picker v-model="formD.dclTimeEnd" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品料号" prop="gdsMtno">
              <el-input v-model="formD.gdsMtno">
                <template slot="append">
                  <a class="soltText-a" @click="viewShow()">...</a>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item prop="isShowExpendZero" label-width="200px" label="仅统计耗用量不为0的料件">
              <el-switch v-model="formD.isShowExpendZero"></el-switch>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item prop="isShowRemainZero" label-width="240px" label="显示边角料理论剩余数不为0的料件">
              <el-switch v-model="formD.isShowRemainZero"></el-switch>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: right">
          <el-button @click="getData" size="mini" type="primary">查询</el-button>
          <el-button @click="resetForm" size="mini" type="defalut">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      border
      :defaultCkFirstItem="false"
      :columns="tableColums"
      :btnGroup="oriData.btnGroup.join(',')"
      :extraBtns="oriData.handleGroup"
      noAutoLoad
      :extraParam="extraParam"
      @extraBtnAction="handleToolBtnClick"
      :tabsLabel="tabsLabel"
      @tabsClick="tabsClick"
      :getList="fetchData"
    ></table-card>
    <el-dialog width="65%" title="边角料料号选择" :visible.sync="viewDialog">
      <choise-view @getMtnoData="getMtnoData" v-if="viewDialog" :baseInfo="ChoiseViewBaseData"></choise-view>
    </el-dialog>
    <el-dialog
      v-loading="menuLoad"
      width="65%"
      :title="`${activeLabel}自定义列`"
      :visible.sync="dialogFromVisible"
    >
      <el-checkbox-group style="overflow:hidden" v-model="showList">
        <el-checkbox v-for="item in checkArr" :label="item.prop" :key="item.prop">{{item.label}}</el-checkbox>
      </el-checkbox-group>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogFromVisible=false">取消</el-button>
        <el-button @click="saveSelect" type="primary">确定</el-button>
      </span>
    </el-dialog>
  </the-page>
</template>
<script>
import oriData from './data.js'
import ChoiseView from './ChoiseView'
import * as api from '@/api/rep/offcut'

export default {
  components: {
    ChoiseView
  },
  watch: {
    isAll () {
      this.getBookSelectData()
    },
    columTableList (val) {
      let arr = []
      let arr2 = []
      let colArr = this.activeLabel === '汇总' ? oriData.tableData.columnsHZ : oriData.tableData.columnsMX
      for (let i = 0; i < colArr.length; i++) {
        if (parseInt(val[colArr[i].prop]) === 1) {
          arr.push(colArr[i])
          arr2.push(colArr[i].prop)
        }
      }
      this.tableColums = [...arr]
      this.checkList = [...arr2]
    },
    tableColums (val) {
      if (val.length > 0) {
        this.pageLoad = false
      }
    },
  },
  data () {
    return {
      dialogFromVisible: false,
      emlNoList: [],
      checkList: [],
      chgTmsCntList: [],
      showList: [],
      tabsLabel: ['汇总', '明细'],
      activeLabel: '',
      pageType: '',
      ChoiseViewBaseData: {},
      columTableList: {},
      tableColums: [],
      menuLoad: false,
      searchForm: [],
      viewDialog: false,
      pageLoad: true,
      isAll: false,
      formD: {
        emlNo: '',
        chgTmsCnt: '',
        dclTimeStart: '',
        dclTimeEnd: '',
        gdsMtno: '',
        isShowExpendZero: false,
        isShowRemainZero: false
      },
      rules: {
        emlNo: [
          { required: true, message: '此项不能为空', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    extraParam () {
      let params = Object.assign({ emsType: this.pageType }, this.formD)
      if (this.pageType === 0) {
        params.emsNo = this.formD.emlNo
        delete params.emlNo
      }
      return params
    },
    fetchData () {
      if (this.activeLabel === '汇总') {
        return api.repGbsCountList
      } else {
        return api.repGbsDetailList
      }
    },
    pagekey () {
      return this.pageType === 0 ? '账册' : '手册'
    },
    checkArr () {
      return this.activeLabel === '汇总' ? this.oriData.tableData.columnsHZ : this.oriData.tableData.columnsMX
    },
    oriData () {
      if (this.$route.path.indexOf('zBooklist') > -1) {
        if (oriData.tableData.columnsHZ[6]['prop'] !== 'gbsFirstQty') {
          oriData.tableData.columnsHZ.splice(6, 0, {
            prop: 'imgFirstQty',
            label: '料件期初数',
            width: 90,
            align: 'center'
          })
          oriData.tableData.columnsHZ.splice(6, 0, {
            prop: 'gbsFirstQty',
            label: '边角料期初数',
            width: 100,
            align: 'center'
          })
        }
      } else {
        if (oriData.tableData.columnsHZ[6]['prop'] === 'gbsFirstQty') {
          oriData.tableData.columnsHZ.splice(6, 2)
        }
      }
      return oriData
    }
  },
  methods: {
    getData () {
      this.$refs.searchForm.validate((valid) => {
        if (valid) {
          if (this.pageType === 0) {
            if (!this.formD.chgTmsCnt && !this.formD.dclTimeStart) {
              this.$message.warning('报核次数和申报开始日期不能同时为空！')
              return
            }
          }
          this.$refs.tableCard.query()
        }
      })
    },
    resetForm () {
      this.$refs.searchForm.resetFields()
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleDownLoad () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message({
          message: `当前没有数据`,
          type: 'warning'
        })
        return
      }
      let obj = this.pageType === 0 ? { emsType: 0 } : { emsType: 1 }
      obj = Object.assign(obj, this.formD)
      for (let key in obj) {
        if (obj[key] === null) {
          obj[key] = ''
        }
      }
      if (this.pageType === 0) {
        obj.emsNo = this.formD.emlNo
        delete obj.emlNo
      }
      if (this.activeLabel === '汇总') {
        api.countExportExcel(obj).then(res => { })
      } else {
        api.detailExportExcel(obj).then(res => { })
      }
    },
    handleCustom () {
      this.showList = [].concat(this.checkList)
      this.dialogFromVisible = true
    },
    // 获取账册编号下拉
    getBookSelectData () {
      api.selectEmsNoList(this.pageType, this.isAll).then(res => {
        if (res.data.length > 0) {
          this.formD.emlNo = res.data[0]['id']
          this.emlNoList = res.data
          this.formD.chgTmsCnt = ''
          this.formD.dclTimeStart = ''
          this.handleNoChange(this.formD.emlNo)
        } else {
          this.emlNoList = []
          this.formD.chgTmsCnt = ''
          this.formD.dclTimeStart = ''
        }
      })
    },
    getMtnoData (str) {
      this.viewDialog = false
      this.formD.gdsMtno = str
    },
    tabsClick (name) {
      this.activeLabel = name
      this.$refs.tableCard.list = []
      this.getColumnList()
      this.$nextTick(() => {
        this.getData()
      })
    },
    getColumnList () {
      if (this.activeLabel === '汇总') {
        api.viewRepGbsCountConfig({ emsType: this.pageType }).then(res => {
          this.columTableList = Object.assign({}, res.data)
          this.$nextTick(() => {
            this.$refs.tableCard.doLayout()
          })
        })
      } else if (this.activeLabel === '明细') {
        api.viewRepGbsDetailConfig({ emsType: this.pageType }).then(res => {
          this.columTableList = Object.assign({}, res.data)
          this.$nextTick(() => {
            this.$refs.tableCard.doLayout()
          })
        })
      }
    },
    saveSelect () {
      let obj = this.pageType === 0 ? { emsType: 0 } : { emsType: 1 }
      for (let i = 0; i < this.showList.length; i++) {
        obj[this.showList[i]] = 1
      }
      this.menuLoad = true
      if (this.activeLabel === '汇总') {
        api.updateRepGbsCountConfig(obj).then(res => {
          this.columTableList = Object.assign({}, res.data)
          this.menuLoad = false
          this.$message({
            message: `自定义列修改成功`,
            type: 'success'
          })
          this.dialogFromVisible = false
        })
      } else {
        api.updateRepGbsDetailConfig(obj).then(res => {
          this.columTableList = Object.assign({}, res.data)
          this.menuLoad = false
          this.$message({
            message: `自定义列修改成功`,
            type: 'success'
          })
          this.dialogFromVisible = false
        })
      }
    },
    viewShow () {
      if (!this.formD.emlNo) {
        this.$message.warning(`请先选择${this.pagekey}编号`)
      } else {
        this.viewDialog = true
        this.ChoiseViewBaseData = {}
        this.ChoiseViewBaseData['emsType'] = this.pageType
        if (this.pageType === 1) {
          this.ChoiseViewBaseData['emlNo'] = this.formD['emlNo']
        } else {
          this.ChoiseViewBaseData['emsNo'] = this.formD['emlNo']
        }
      }
    },
    changeTime (obj) {
      if (obj.chgTmsCnt === '') {
        this.formD['dclTimeStart'] = ''
        this.formD['dclTimeEnd'] = ''
      } else {
        api.selectDclTimeStart(obj).then(res => {
          this.formD['dclTimeStart'] = res.data.dclTimeStart
          this.formD['dclTimeEnd'] = res.data.dclTimeEnd
        })
      }
    },
    selectChgTmsCntList (val) {
      let obj = {
        emsType: this.pageType,
        emsNo: val
      }
      api.selectChgTmsCntList(obj).then(res => {
        this.chgTmsCntList = res.data || []
        // if (res.data.length > 0) {
        //   let nullData = {
        //     id: '',
        //     text: '请选择'
        //   }
        //   this.chgTmsCntList.push(nullData)
        // }
      })
    },
    // 账手册编号切换事件
    handleNoChange (val) {
      if (this.pageType === 1) {
        let obj = {
          emsType: 1,
          emlNo: val
        }
        this.changeTime(obj)
      } else {
        this.selectChgTmsCntList(val)
      }
    },
    // 报核次数切换事件
    handleCntChange (val) {
      if (this.pageType === 0) {
        let obj = {
          emsType: 0,
          emsNo: this.formD.emlNo,
          chgTmsCnt: val
        }
        this.changeTime(obj)
      }
    }
  },
  created () {
    this.pageType = this.$route.path.indexOf('zBooklist') > -1 ? 0 : 1
    this.getBookSelectData()
    this.activeLabel = this.tabsLabel[0]
    this.getColumnList()
    if (this.pageType === 1) {
      // this.chgTmsCntList.push({ id: 0, text: '0' })
    }
  }
}
</script>
<style>
.el-checkbox-group > label {
  width: 180px;
  margin: 0 0 10px 20px;
}
.cus-with-check {
  position: relative;
  padding-right: 80px;
}
.cus-with-check .cus-with-case {
  position: absolute;
  top: 6px;
  right: 0px;
}
.table-pagination {
  margin-top: 10px;
}
</style>
