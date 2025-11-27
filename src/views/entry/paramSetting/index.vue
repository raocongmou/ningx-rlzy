<template>
  <the-page>
    <div class="table2Set x-table-card" style="padding-bottom:20px;">
      <ul class="nav x-nav-tab x-nav--md x-nav-tab--border mb-3 d-flex justify-content-center">
        <li class="nav-link" :class="{'active': activeName === 'first'}" @click="saveSubmit('first')">保存表头</li>
        <li class="nav-link" :class="{'active': activeName === 'second'}" @click="saveSubmit('second')">保存表体</li>
      </ul>
      <el-card :body-style="{padding: 0}">
        <el-table
          :data="tableData"
          stripe
          v-loading="loading"
          height="480px"
          style="width: 100%">
          <el-table-column
            type="index"
            label="序号"
            align="center"
            width="100">
          </el-table-column>
          <el-table-column
            prop="name"
            label="规则描述"
            width="">
          </el-table-column>
          <el-table-column
            prop="vfyMode"
            label="校验方式"
            width="150">
            <template slot-scope="scope">
              <el-select v-model="scope.row.vfyMode" placeholder="请选择">
                <el-option
                  v-for="item in ruleType"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column
            prop="msgMode"
            width="150"
            label="提示方式">
            <template slot-scope="scope">
              <el-select v-model="scope.row.msgMode" placeholder="请选择">
                <el-option
                  v-for="item in tipType"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
        </el-table>
        <div style="padding:10px; text-align: center;">
          <el-button type="primary" @click="saveSubmit(activeName)">保存</el-button>
        </div>
      </el-card>
    </div>
  </the-page>
</template>
<script>
import { setSearch, saveFrom } from '@/api/entry/paramSetting'

export default {
  watch: {
    activeName (val) {
      console.log(val)
      this.cusData(val)
    }
  },
  data () {
    return {
      loading: false,
      activeName: 'first',
      tableData: [],
      ruleType: [
        {
          value: 0,
          label: '不校验'
        },
        {
          value: 1,
          label: '总是校验'
        },
        {
          value: 2,
          label: '申报时校验'
        }
      ],
      tipType: [
        {
          value: 2,
          label: '警告'
        },
        {
          value: 1,
          label: '错误'
        }
      ]
    }
  },
  methods: {
    handleClick (tab, event) {
      // console.log(tab, event)
    },
    cusData (str) {
      let obj = {
        modCode: '',
      }
      if (str === 'first') {
        obj.modCode = 'PTS_DEC_HEAD_1'
      } else if (str === 'second') {
        obj.modCode = 'PTS_DEC_ENTRY_LIST'
      }
      this.loading = true
      setSearch(obj).then(res => {
        console.log(res)
        this.tableData = res.data
        this.loading = false
      })
    },
    saveSubmit (str) {
      this.activeName = str
      this.loading = true
      saveFrom(this.tableData).then(res => {
        this.loading = false
      })
    }
  },
  created () {
    this.cusData('first')
  }
}
</script>
<style lang="scss">
.table2Set {
  .el-tabs__nav {
    width: 100%;
    text-align: center;
  }
  .el-tabs__nav-wrap::after {
    display: none;
  }
  .el-tabs__item {
    font-size: 18px;
  }
}
</style>
