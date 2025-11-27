<template>
  <div class="x-card-form">
    <div class="x-card-form__header">
      <span class="tit">货物信息</span>
      <span v-if="!isReadonly" class="btns x-form-min">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="addRow">新增</el-button>
      </span>
    </div>
    <span style="display:none">{{mKg}}{{mJs}}</span>
    <el-form :disabled="isReadonly" class="x-form-min">
      <el-table
        ref='sonTable'
        class="x-table-min"
        style="width: 100%"
        border
        stripe
        highlight-current-row
        size="mini"
        :data="tableD">
        <el-table-column
          type="index"
          label="序号"
          align="center"
          width="50">
        </el-table-column>
        <el-table-column
          prop="gDescribe"
          label="货物描述"
          header-align="center"
          label-class-name="text-danger"
          min-width="120">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.gDescribe" size="mini"
                      v-x-enterindex:goodForm="$index+0.1"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="gQty"
          label="货物件数"
          label-class-name="text-danger"
          header-align="center"
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.gQty" size="mini"
                      v-x-enterindex:goodForm="$index+0.2"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="wrapPacking"
          label="包装"
          header-align="center"
          show-overflow-tooltip
          min-width="96">
          <template slot-scope="{row, $index}">
            <!--
            <el-input v-model="row.wrapPacking" size="mini"
                      v-x-enterindex:goodForm="$index+0.3"></el-input>
            -->
            <el-select size="mini" v-model="row.wrapPacking" v-x-enterindex:goodForm="$index+0.3" filterable>
              <el-option v-for="(value, key) in wrapType"
                :key="key" :value="value.id">
                {{value.id}}&nbsp;&nbsp;{{value.text}}
              </el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="grossWet"
          label="毛重"
          header-align="center"
          show-overflow-tooltip
          label-class-name="text-danger"
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.grossWet" size="mini"
                      v-x-enterindex:goodForm="$index+0.4"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="markNo"
          label="唛头"
          header-align="center"
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.markNo" size="mini"
                      v-x-enterindex:goodForm="$index+0.5"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="containerNo"
          label="集装箱号"
          header-align="center"
          min-width="72">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.containerNo" size="mini"
                      v-x-enterindex:goodForm="$index+0.6"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="undgCode"
          label="危险品编号"
          min-width="72">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.undgCode" size="mini"
            maxlength="4"
                      v-x-enterindex:goodForm="$index+0.6"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          header-align="center"
          width="72">
          <template slot-scope="{row, $index}">
            <el-button type="text" @click="delRow(row, $index)" size="mini">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
  </div>
</template>
<script>
import XEnterindex from '@/directives/x-enterindex'
import { GetQueryString } from '@/utils'

export default {
  name: 'GoodsInfo',
  directives: {
    XEnterindex,
  },
  data () {
    return {
      tableD: [
        {
          gDescribe: '',
          gQty: '',
          wrapPacking: 'CT',
          grossWet: '',
          markNo: '',
          containerNo: this.contID,
          undgCode: '',
        },
      ],
      wrapType: [],
      contID: '',
    }
  },
  computed: {
    sasLadingGoods () {
      let arr = []
      for (let i = 0; i < this.tableD.length; i++) {
        if (this.tableD[i].gDescribe && this.tableD[i].grossWet && this.tableD[i].gQty) {
          arr.push(this.tableD[i])
        }
      }
      return arr
    },
    mKg () {
      let k = 0
      for (let i = 0; i < this.sasLadingGoods.length; i++) {
        k += parseFloat(this.sasLadingGoods[i].grossWet)
      }
      this.$emit('kg-event', 'grossWet', k)
      return k
    },
    mJs () {
      let k = 0
      for (let i = 0; i < this.sasLadingGoods.length; i++) {
        k += parseFloat(this.sasLadingGoods[i].gQty)
      }
      this.$emit('kg-event', 'goodsQty', k)
      return k
    },
    isReadonly () {
      return GetQueryString('handleType') === 'look'
    }
  },
  methods: {
    addRow (index) {
      // if (index === undefined || index === this.tableD.length - 1) {
      //   this.tableD.push({
      //     gDescribe: '',
      //     gQty: '',
      //     wrapPacking: '',
      //     grossWet: '',
      //     markNo: '',
      //     containerNo: '',
      //     undgCode: '',
      //   })
      // }
      this.tableD.push({
        gDescribe: '',
        gQty: '',
        wrapPacking: 'CT',
        grossWet: '',
        markNo: '',
        containerNo: this.contID,
        undgCode: '',
      })
    },
    delRow (row, index) {
      // const index = this.tableD.findIndex(el => el === row)
      if (this.tableD.length === 1) {
        this.$message.error('必须包含一个以上信息')
      } else {
        this.tableD.splice(index, 1)
      }
    },
  }
}
</script>
