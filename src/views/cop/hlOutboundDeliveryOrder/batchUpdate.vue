<template>
<div>
  <div class="formBox topForm">
    <div class="formBox-title">
      <span>批量修改</span>
      <el-button @click="goBack" type="primary" size="mini" style="float:right;top: -5px;position:relative">返回</el-button>
    </div>
    <el-form ref="infoForm" :model="infoForm" label-width="100px" size="small">
      <el-row>
        <el-col :span="8">
          <el-form-item label="币制" prop="curr">
            <el-select v-model="infoForm.curr" placeholder="请选择"
              filterable
              :filter-method="val => {filterOptions(val, 'codCusCurr', 'currOptions')}"
              @click.native="defaultOptions('codCusCurr', 'currOptions')">
              <el-option v-for="item in currOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="产销国" prop="countryCode">
            <el-select v-model="infoForm.countryCode" placeholder="请选择"
              filterable
              :filter-method="val => {filterOptions(val, 'codCusCountry', 'countryOptions')}"
              @click.native="defaultOptions('codCusCountry', 'countryOptions')">
              <el-option v-for="item in countryOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="征减免方式" prop="lvyrlfModecd">
            <el-select v-model="infoForm.lvyrlfModecd" placeholder="请选择"
              filterable
              :filter-method="val => {filterOptions(val, 'codCusLevymode', 'lvyrlfModeOptions')}"
              @click.native="defaultOptions('codCusLevymode', 'lvyrlfModeOptions')">
              <el-option v-for="item in lvyrlfModeOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="净重" prop="netWt">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.netWt" :maxlength="20"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="毛重" prop="grossWt">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');"  :maxlength="20" v-model.trim="infoForm.grossWt"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总金额" prop="decTotal">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" :maxlength="20" v-model.trim="infoForm.decTotal"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row style="text-align: right">
        <el-button @click="handBatchUpdate" type="primary" size="small">批量修改</el-button>
        <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
      </el-row>
    </el-form>
  </div>
  <table-card
    ref="tableCard"
    class="x-table-card--normal"
    border
    stripe
    height="100%"
    size="small"
    :paginationParam="paginationParam"
    :noAutoLoad="true"
    :defaultCkFirstItem="false"
    row-class-name="text-center"
    header-cell-class-name="text-center"
    actionColumnWidth="80"
    :columns="pageData.columns"
    :getList="getList">
      <div slot="footer" class="total-box">
        <p class="total-title">小计：</p>
        <div class="total-item" v-for="item in totalData" :key="item.exgVeitemrsion">
          <div class="total-top">
            <span>版本号：<i>{{item.exgVersion}}</i></span><span>账册序号：<i>{{item.gNo}}</i></span>
          </div>
          <div class="total-bottom">
            <span>出库数量：<i>{{item.sumQty}}</i></span><span>总金额：<i>{{item.sumTotal}}</i></span><span>净重：<i>{{item.sumNetWt}}</i></span><span>毛重：<i>{{item.sumGrossWt}}</i></span>
          </div>
        </div>
    </div>
  </table-card>
  </div>
</template>
<script>
import pageData from './data'
import { getDataSource } from '@/api/common'
import { batchUpdateList, batchUpdate } from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      pageData: pageData,
      infoForm: {
        oid: '',
        curr: '',
        countryCode: '',
        lvyrlfModecd: '',
        netWt: '',
        grossWt: '',
        decTotal: ''
      },
      totalData: [],
      tableNames: 'codCusCountry,codCusCurr,codCusLevymode',
      optionDataSource: {},
      currOptions: [],
      countryOptions: [],
      lvyrlfModeOptions: [],
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100]
      }
    }
  },
  created () {
    this.initDropdown()
  },
  methods: {
    getList (params) {
      return new Promise(resolve => {
        batchUpdateList(params).then(res => {
          let resData = Object.assign({}, res)
          this.totalData = res.data.total
          resData.data = res.data.data
          resolve(resData)
        })
      })
    },
    // 初始化下拉
    initDropdown () {
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
        this.currOptions = this.optionDataSource.codCusCurr
        this.countryOptions = this.optionDataSource.codCusCountry
        this.lvyrlfModeOptions = this.optionDataSource.codCusLevymode
        this.infoForm.curr = '502'
        this.infoForm.lvyrlfModecd = '3'
      })
    },
    getData () {
      this.$refs.tableCard.query({ oid: this.infoForm.oid })
    },
    resetForm () {
      this.$refs.infoForm.resetFields()
    },
    handleToolBtnClick (key) {
      this['hand' + key]()
    },
    handBatchUpdate () {
      this.$confirm('确定批量修改所填数据？', { type: 'warning' }).then(_ => {
        batchUpdate(this.infoForm).then(res => {
          this.$message.success(res.message)
          this.getData()
          this.resetForm()
        })
      })
    },
    defaultOptions (baseCode, optionsData) {
      this[optionsData] = this.optionDataSource[baseCode]
    },
    filterOptions (val, pr, optionsData) {
      let newArr = []
      let options = this.optionDataSource[pr] || []
      if (val) {
        for (let i = 0; i < options.length; i++) {
          if (options[i].id.indexOf(val) !== -1 || options[i].text.indexOf(val) !== -1) {
            newArr.push(options[i])
          }
        }
      } else {
        newArr = options
      }
      this[optionsData] = newArr
    },
    goBack (flag) {
      this.$emit('back')
    }
  }
}
</script>
<style lang="scss" scoped>
.extraBtn-span {
  display: inline-block;
}
.extraBtn-span + .extraBtn-span {
  margin-left: 10px;
}
.tight-box-card .el-card__body {
  padding: 0;
}
.total-box {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  border-top: 1px solid #ddd;
}
.total-title {
  flex: 0 0 100%;
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
  margin-bottom: 5px;
}
.total-item {
  flex: 0 0 33.33%;
  font-size: 14px;
  margin-bottom: 20px;
  & >div {
    padding-left: 20px;
    span {
      margin-right: 20px;
    }
  }
}
.total-top {
  i {
    font-style: normal;
    font-weight: 600;
    color: #cb4450;
  }
}
.total-bottom {
  i {
    font-style: normal;
    font-weight: 550;
    color: #2573a7;
  }
}
</style>
