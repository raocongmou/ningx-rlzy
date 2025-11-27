<template>
  <div class="x-card-form">
    <div class="x-card-form__header">
      <span class="tit">集装箱信息</span>
      <span v-if="!isReadonly" class="btns x-form-min">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="addRow">新增</el-button>
      </span>
    </div>
    <el-form :disabled="isReadonly" class="x-form-min">
      <el-table
        ref='sonTable'
        class="x-table-min"
        style="width: 100%"
        max-height="250"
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
          prop="containerId"
          label="集装箱编号"
          header-align="center"
          label-class-name="text-danger"
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.containerId" size="mini"
                      v-x-enterindex:containerForm="$index+0.1"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="containerSize"
          label="尺寸"
          header-align="center"
          min-width="96">
          <template slot-scope="{row, $index}">
            <!--
            <el-input v-model="row.characteristicCode" size="mini"
                      v-x-enterindex:containerForm="$index+0.2"></el-input>
            -->
            <!--
            <el-select v-model="row.characteristicCode" v-x-enterindex:containerForm="$index+0.2" size="mini">
              <el-option value="20HQ"></el-option>
              <el-option value="40HQ"></el-option>
              <el-option value="45HQ"></el-option>
              <el-option value="53GP"></el-option>
              <el-option value="53DC"></el-option>
              <el-option value="20GP"></el-option>
              <el-option value="40GP"></el-option>
            </el-select>
            -->
            <XSelect size="mini"
                     v-model="row.containerSize" v-x-enterindex:containerForm="$index+0.2"
                     :list="charaRR"
                     valueKey = 'value'
                     labelKey = 'label'></XSelect>
          </template>
        </el-table-column>
        <el-table-column
          prop="lclFlag"
          label="空重标识"
          header-align="center"
          show-overflow-tooltip
          min-width="96">
          <template slot-scope="{row, $index}">
            <!--
            <el-input v-model="row.lclFlag" size="mini"
                      v-x-enterindex:containerForm="$index+0.3"></el-input>
            -->
            <!--
            <el-select v-model="row.lclFlag" v-x-enterindex:containerForm="$index+0.3" size="mini">
              <el-option value="5" label="重箱"></el-option>
              <el-option value="7" label="拼箱"></el-option>
            </el-select>
            -->
            <XSelect size="mini"
                     v-model="row.lclFlag" v-x-enterindex:containerForm="$index+0.3"
                     :list="[{value: '5', label: '重箱'}, {value: '7', label: '拼箱'}]"
                     valueKey = 'value'
                     labelKey = 'label'></XSelect>
          </template>
        </el-table-column>
        <el-table-column
          prop="lclCount"
          label="拼箱票数"
          header-align="center"
          show-overflow-tooltip
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.lclCount" size="mini"
                      v-x-enterindex:containerForm="$index+0.4"></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="sealNumber"
          label="封条号"
          header-align="center"
          min-width="96">
          <template slot-scope="{row, $index}">
            <el-input v-model="row.sealNumber" size="mini"
                      v-x-enterindex:containerForm="$index+0.5"></el-input>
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
  name: 'ContainerInfo',
  directives: {
    XEnterindex,
  },
  data () {
    return {
      tableD: [
        {
          containerId: '',
          containerSize: '',
          lclFlag: '5',
          lclCount: '0',
          sealNumber: '',
        },
      ],
      charaRR: [
        {
          value: '20HQ',
          label: '20HQ'
        },
        {
          value: '40HQ',
          label: '40HQ'
        },
        {
          value: '45HQ',
          label: '45HQ'
        },
        {
          value: '53GP',
          label: '53GP'
        },
        {
          value: '53DC',
          label: '53DC'
        },
        {
          value: '20GP',
          label: '20GP'
        },
        {
          value: '40GP',
          label: '40GP'
        },
      ]
    }
  },
  computed: {
    sasLadingContainers () {
      let arr = []
      for (let i = 0; i < this.tableD.length; i++) {
        if (this.tableD[i].containerId.length > 0 && this.tableD[i].containerSize.length) {
          arr.push(this.tableD[i])
        }
      }
      return arr
    },
    isReadonly () {
      return GetQueryString('handleType') === 'look'
    }
  },
  methods: {
    addRow (index) {
      // if (index === undefined || index === this.tableD.length - 1) {
      //   this.tableD.push({
      //     container: '',
      //     characteristicCode: '',
      //     lclFlag: '',
      //     lclCount: '',
      //     sealNumber: '',
      //   })
      // }
      this.tableD.push({
        containerId: '',
        containerSize: '',
        lclFlag: '5',
        lclCount: '0',
        sealNumber: '',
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
  },
}
</script>
