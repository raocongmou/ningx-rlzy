<template>
  <div class="packing-list-box">
    <el-table
      stripe
      ref="packingTable"
      :data="tableData"
      max-height="500px"
      @selection-change="handleSelectChange"
      size="mini"
      border
      style="width: 100%">
      <el-table-column
        type="selection"
        align="center"
        width="50">
      </el-table-column>
      <el-table-column
        prop="index"
        label="序号"
        type="index"
        align="center"
        width="80">
      </el-table-column>
      <el-table-column
        prop="wrapType"
        label="包装材料种类代码"
        width="120">
      </el-table-column>
      <el-table-column
        prop="wrapTypeNm"
        label="包装材料种类名称">
      </el-table-column>
    </el-table>
    <el-row style="text-align: right; padding-top: 15px;">
      <el-button @click="handleSetPack" type="primary" size="mini">确定</el-button>
    </el-row>
  </div>
</template>
<script>
export default {
  props: {
    getList: {
      type: Function
    },
    packValue: {
      type: String,
      default: ''
    },
    seqNo: {
      type: String,
      default: ''
    },
    wrapType: {
      type: String,
      default: ''
    },
    Visible: {
      type: Boolean,
      default: false
    }
  },
  watch: {
    seqNo: function () {
      this.initTable()
    },
    wrapType: function () {
      this.initTable()
    },
    Visible: function (v) {
      if (v) {
        this.initTable()
      }
    }
  },
  computed: {
    vList: function () {
      if (this.packValue) {
        if (this.packValue.indexOf(',') === -1) {
          return [this.packValue]
        } else {
          return this.packValue.split(',')
        }
      } else {
        return []
      }
    }
  },
  data () {
    return {
      packList: [],
      packListNm: [],
      tableData: []
    }
  },
  created () {
    this.initTable()
  },
  methods: {
    initTable () {
      if (typeof this.getList === 'function') {
        let params = {
          seqNo: this.seqNo,
          wrapType: this.wrapType
        }
        this.getList(params).then(res => {
          this.tableData = res.data
          this.$nextTick(function () {
            this.setValue(this.vList)
          })
        })
      }
    },
    handleSelectChange (vArr) {
      this.packList = []
      this.packListNm = []
      if (vArr.length > 0 && vArr[0] !== undefined) {
        vArr.forEach(item => {
          this.packList.push(item.wrapType)
          this.packListNm.push(item.wrapTypeNm)
        })
      }
    },
    handleSetPack () {
      this.$emit('input', this.packListNm.join(','))
      this.$emit('setValue', this.packList.join(','))
    },
    setValue (arr) {
      if (arr.length > 0) {
        arr.forEach(item => {
          this.tableData.forEach(it => {
            if (it.wrapType === item) {
              this.$refs.packingTable.toggleRowSelection(it, true)
            }
          })
        })
      }
    }
  }
}
</script>
<style lang="scss" scoped>

</style>
