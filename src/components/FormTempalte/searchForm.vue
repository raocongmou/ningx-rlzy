<template>
  <el-form  ref="form"  :inline="true">
    <el-row @click.native.stop>
      <el-col :span="20" style="min-height:1px">
        <el-row :gutter="10">
          <xd :dataF="defaultFrom || []" :dataQ="queryDefult"></xd>
        </el-row>
      </el-col>
      <el-col  class="st-more" :span="1" style="min-height:1px;">
        <span v-if="moreFrom.length>0" @click="show=!show">
          <i :class="show?'el-icon-arrow-up':'el-icon-arrow-down'"></i>
        </span>
      </el-col>
      <el-col :span="3">
        <div style="text-align:right;">
          <el-button @click="searchQuery" icon="el-icon-search" size="small" type="primary">查询</el-button>
        </div>
      </el-col>
      <div class="st-more-box" v-if="show">
        <el-row>
          <el-col :span="20">
            <el-row :gutter="10">
              <xd :dataF="moreFrom || []" :dataQ="queryMore"></xd>
            </el-row>
          </el-col>
        </el-row>
        <div class="st-line"></div>
      </div>
    </el-row>
  </el-form>
</template>

<script>
import xd from '@/components/FormTempalte/xd'

export default {
  name: 'searchForm',
  components: {
    xd
  },
  props: {
    defaultFrom: {
      type: Array,
      default: () => ([])
    },
    moreFrom: {
      type: Array,
      default: () => ([])
    }
  },
  computed: {
    searchData () {
      return Object.assign(this.setData(this.queryDefult), this.setData(this.queryMore))
    }
  },
  data () {
    return {
      queryForm: [
        {
          name: 'cbName',
          label: '',
          type: 'text',
          value: '',
          placeholder: '报关行名称'
        }
      ],
      queryDefult: {},
      queryMore: {},
      show: false
    }
  },
  methods: {
    _initData () {
      this.setBascData('defaultFrom', 'queryDefult')
      this.setBascData('moreFrom', 'queryMore')
    },
    setBascData (d1, d2) {
      let obj = {}
      this[d1].forEach((item) => {
        if (item.type === 'daterange') {
          obj[item.name] = {}
          obj[item.name]['value'] = ''
          obj[item.name]['groupName'] = item.groupName
          obj[item.name]['type'] = 'daterange'
        } else {
          obj[item.name] = item.value
        }
        // obj[item.name] = item.value
      })
      this[d2] = obj
    },
    setData (data) {
      let obj = {}
      for (let i in data) {
        if (data[i] && data[i].type && data[i].type === 'daterange') {
          obj[data[i]['groupName'][0]] = (data[i]['value'] ? data[i]['value'][0] : '') || ''
          obj[data[i]['groupName'][1]] = (data[i]['value'] ? data[i]['value'][1] : '') || ''
        } else {
          obj[i] = data[i]
        }
      }
      return obj
    },
    searchQuery () {
      this.show = false
      this.$emit('searchEvent', this.searchData)
    }
  },
  created () {
    this._initData()
    let _this = this
    // this.$nextTick(() => {
    //   this.$emit('searchEvent', this.searchData)
    // })
    document.getElementById('app').addEventListener('click', function () {
      _this.show = false
    })
  }
}
</script>

<style lang="scss">
.st-table {
  margin-bottom: 10px;
  position: relative;
  z-index: 10;
  .el-date-editor--daterange.el-input__inner {
    width: 185px;
  }
  .el-form--inline .el-form-item {
    border: 1px solid #dcdfe6;
    padding-left: 6px;
    border-radius: 4px;
    margin-bottom: 10px;
  }
  .el-form-item__label {
    padding-right: 2px;
  }
  .el-input__inner {
    border: none;
  }
  .el-form--inline .el-form-item {
    width: 100%;
  }
  .el-form-item__label {
    font-size: 12px;
  }
  .el-input--medium .el-input__inner {
    height: 30px;
    line-height: 30px;
  }
  .el-form-item--medium .el-form-item__content,
  .el-form-item--medium .el-form-item__label {
    height: 30px;
    line-height: 30px;
  }
  .el-range-editor--medium.el-input__inner {
    height: 30px;
    line-height: 30px;
  }
  .el-range-editor--medium .el-range-input {
    font-size: 12px;
  }
  .st-more {
    text-align: center;
    span {
      display: inline-block;
      cursor: pointer;
      margin-top: 6px;
    }
  }
  .el-date-editor .el-range-input {
    width: 50%;
  }
  .el-range-editor.el-input__inner {
    padding-left: 8px;
    padding-right: 8px;
  }
  .st-more-box {
    position: absolute;
    top: 34px;
    width: 100%;
    background: white;
    padding-bottom: 10px;
    .el-form-item {
      margin-top: 10px;
    }
    .st-line {
      height: 1px;
      margin-top: 10px;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.2);
    }
  }
  .el-form-item--medium .el-form-item__label {
    float: left;
    width: 65px;
    padding-right: 5px;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .el-form-item--medium .el-form-item__content {
    display: block;
    margin-left: 70px;
  }
}
</style>
