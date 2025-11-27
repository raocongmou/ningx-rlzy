<template>
<div v-loading="loading">
  <div class="topForm" style="border-bottom: 1px solid #ccc;">
    <el-form style="padding:0;" ref="infoForm" :model="infoForm" label-width="80px" size="small">
      <el-row>
        <el-col :span="6">
          <el-form-item label="商品料号">
            <el-input placeholder="" v-model="infoForm.gdsMtno"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="商品编码">
            <el-input placeholder="" v-model="infoForm.gdecd"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="商品名称">
            <el-input placeholder="" v-model="infoForm.gdsNm"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="商品规格">
            <el-input placeholder="" v-model="infoForm.endprdGdsSpcfModelDesc"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div style="text-align:right; padding-bottom:20px; padding-right:0px;">
      <el-button type="primary" @click="getTableData()" size="small" >搜索</el-button>
      <el-button size="small" @click="clearForm" >清除</el-button>
    </div>
  </div>
  <div class="custom-choised">
    <p>以下为已选的商品料号</p>
    <div style="padding-bottom: 10px;">
      <el-tag
        v-for="(key,index) in tags"
        :key="index"
        style="margin-right:10px;"
        @close="removeSelect(key, index)"
        closable>{{key.gdsMtno}}</el-tag>
    </div>
    <div style="text-align:right; padding-bottom:20px; padding-right:0px;">
      <el-button @click="arrChoise" type="primary" size="small" >确定</el-button>
      <el-button @click="closeView" size="small" >取消</el-button>
    </div>
  </div>
  <el-table
    class="custom-table-ce"
    ref="mulTable"
    height="300"
    border
    @selection-change="handSelectionChange"
    :data="tableData" style="width:100%">
    <el-table-column
      width="40px"
      type="selection"
      label="">
    </el-table-column>
    <el-table-column
      prop="gdsSeqno"
      label="商品序号">
    </el-table-column>
    <el-table-column
      prop="gdsMtno"
      label="商品料号">
    </el-table-column>
    <el-table-column
      prop="gdecd"
      label="商品编码">
    </el-table-column>
    <el-table-column
      prop="gdsNm"
      label="商品名称">
    </el-table-column>
    <el-table-column
      prop="endprdGdsSpcfModelDesc"
      width="160px"
      label="商品规格">
    </el-table-column>
    <el-table-column
      prop="dclUnitnm"
      label="申报单位">
    </el-table-column>
  </el-table>
  <el-pagination
    v-if="pagination.total>1"
    style="text-align:right; margin-top:10px;"
    background
    layout="prev, pager, next"
    :page-size="pagination.pageSize"
    :current-page="pagination.pageNum"
    @current-change="handCurrentChange"
    :total="pagination.total">
  </el-pagination>
</div>
</template>

<script>
// import ThePage from '@/components/ThePage'
import * as api from '@/api/rep/offcut'

export default {
  components: {
    // ThePage,
  },
  props: {
    baseInfo: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  watch: {
    baseInfo () {
    },
    pageSelection (val) {
      this.tags = []
      for (let i in val) {
        // console.log(val[i])
        for (let j = 0; j < val[i].length; j++) {
          this.tags.push(val[i][j])
        }
      }
    }
  },
  data () {
    return {
      infoForm: {
        gdsMtno: '',
        gdecd: '',
        gdsNm: '',
        endprdGdsSpcfModelDesc: ''
      },
      tableData: [],
      checked: false,
      tags: [],
      paginationDefault: {
        'pageSize': 10,
        'pageNum': 1,
        'total': 0
      },
      pagination: {},
      loading: false,
      pageSelection: {},
      changePage: false,
      changePageLength: 0,
      loading2: false
    }
  },
  methods: {
    getTableData (cb) {
      this.loading = true
      let obj = Object.assign({}, this.baseInfo, this.infoForm, this.pagination)
      api.chooseGdsMtno(obj).then(res => {
        this.pagination.total = res.total
        this.tableData = [...res.data]
        this.loading = false
        cb && cb()
      }).catch(v => {
        this.loading = false
      })
    },
    handCurrentChange (val) {
      // 翻页
      this.pagination.pageNum = val
      let _this = this
      this.getTableData(function () {
        let obj = _this.pageSelection[_this.pagination.pageNum]
        if (obj && obj.length > 0) {
          _this.changePage = true
          let Time = setTimeout(function () {
            _this.fillSelects()
            _this.changePage = false
            clearTimeout(Time)
          }, 1)
        }
      })
    },
    handSelectionChange (val) {
      if (!this.changePage) {
        this.selectUpdata(val)
      }
    },
    selectUpdata (val) {
      // 当前页面更新选择框
      let page = this.pagination.pageNum
      this.pageSelection[page] = []
      for (let i = 0; i < val.length; i++) {
        this.pageSelection[page].push(val[i])
      }
      this.pageSelection = { ...this.pageSelection }
    },
    fillSelects () {
      // 翻页后填充选择框
      let obj = []
      let pageArr = this.pageSelection[this.pagination.pageNum]
      for (let i = 0; i < pageArr.length; i++) {
        for (let j = 0; j < this.tableData.length; j++) {
          if (pageArr[i]['gdsMtno'] === this.tableData[j]['gdsMtno']) {
            obj.push(this.tableData[j])
            break
          }
        }
      }
      obj.forEach(row => {
        this.$refs.mulTable.toggleRowSelection(row)
      })
    },
    removeSelect (tag, index) {
      // tags标签删除
      let nowPage = false
      for (let i = 0; i < this.tableData.length; i++) {
        if (tag['gdsMtno'] === this.tableData[i]['gdsMtno']) {
          let _this = this
          _this.$refs.mulTable.toggleRowSelection(_this.tableData[i])
          this.nowPage = true
          break
        }
      }
      // 不在当前页
      if (!nowPage) {
        for (let i in this.pageSelection) {
          for (let j = 0; j < this.pageSelection[i].length; j++) {
            if (tag['gdsMtno'] === this.pageSelection[i][j]['gdsMtno']) {
              this.pageSelection[i].splice(j, 1)
              this.pageSelection = { ...this.pageSelection }
              break
            }
          }
        }
      }
    },
    clearForm () {
      for (let i in this.infoForm) {
        this.infoForm[i] = ''
      }
    },
    arrChoise () {
      let arr = []
      for (let i = 0; i < this.tags.length; i++) {
        arr.push(this.tags[i]['gdsMtno'])
      }
      this.$emit('getMtnoData', arr.join(','))
    },
    closeView () {
      this.$emit('getMtnoData', '')
    }
  },
  created () {
    this.pagination = Object.assign({}, this.paginationDefault)
    this.getTableData()
  }
}
</script>
<style>
.custom-table-ce .el-table__header-wrapper thead th:first-child .el-checkbox {
  display: none;
}
.custom-choised {
  border-bottom: 1px solid #ccc;
  margin-bottom: 20px;
}
</style>
