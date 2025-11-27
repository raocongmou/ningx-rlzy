<template>
  <div>
    <div style="margin:5px 0;">
      <div style="margin-bottom:10px"><slot></slot></div>
      <el-input placeholder="请输入内容" v-model="search" class="input-with-select" v-if="hasQuery">
        <el-button slot="append" icon="el-icon-search" type="primary">搜索</el-button>
      </el-input>
    </div>
    <el-table
      border
      :data="tableData"
      :height="height==='auto' || height==='' ? null : height"
      style="width: 100%">
        <el-table-column
          v-if="hasSelection"
          type="selection"
          width="55" />
        <el-table-column
        v-for="col in columns"
        :show-overflow-tooltip="col.showOverflowTooltip || false"
        :prop="col.prop"
        :type="col.type"
        :label="col.label"
        :align="col.align"
        :width="col.width"
        :key="col.prop"/>
    </el-table>
  </div>
</template>
<script>
export default {
  props: {
    columns: {
      type: Array,
      default: () => []
    },
    hasQuery: {
      type: Boolean,
      default: true
    },
    hasSelection: {
      type: Boolean,
      default: true
    },
    height: {
      type: [Number, String],
      default: '484px'
    }
  },
  data () {
    return {
      search: '',
      tableData: []
    }
  },
  methods: {
    getData () {
      return this.fetch().then(res => {})
    }
  }
}
</script>
