<template>
  <div>
    <el-col :span="8" v-show="item.type !== 'hidden'"  v-for="item in dataF" :key="item.name">
      <!-- 输入 -->
      <el-form-item :label="item.label">
        <template v-if="item.type === 'text'">
          <el-input :placeholder="item.placeholder" v-model="dataQ[item.name]"></el-input>
        </template>
        <template style="display:none" v-else-if="item.type === 'hidden'">
          <el-input v-model="dataQ[item.name]"></el-input>
        </template>
        <!-- 日期选择 -->
        <template v-else-if="item.type === 'date'">
          <el-date-picker
            v-model="dataQ[item.name]"
            type="date"
            :placeholder="item.placeholder||'请选择日期'">
          </el-date-picker>
        </template>
        <!-- 时间起始 -->
        <template v-else-if="item.type === 'daterange'">
          <el-date-picker
            v-model="dataQ[item.name]['value']"
            value-format="yyyy-MM-dd"
            type="daterange"
            unlink-panels
            range-separator="~"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
        </el-date-picker>
        </template>
        <!-- 下拉 -->
        <template v-if="item.type === 'select'">
          <el-select :placeholder="item.placeholder" clearable v-model="dataQ[item.name]">
            <el-option
                v-for="i in  item.valueList"
                :label="i.label"
                :value="i.value"
                :disabled="i.disabled || false"
                :key="i.value">
            </el-option>
          </el-select>
        </template>
        <!-- 单个checkbox选择 -->
        <template v-if="item.type === 'checkbox'">
          <el-checkbox style="margin-left:3px;" v-model="dataQ[item.name]">&nbsp;</el-checkbox>
        </template>
      </el-form-item>
    </el-col>
  </div>
</template>

<script>
export default {
  props: {
    dataF: {
      type: Array,
      default: function () {
        return []
      }
    },
    dataQ: {
      type: Object,
      default: function () {
        return {}
      }
    }
  }
}
</script>
