<template>
  <div class="ly-wrap">
    <div class="case-1">
      <div class="ly-header">
        <template v-if="this.gMark==='I'">待归并物料</template>
        <template v-if="this.gMark==='E'">待归并成品</template>
      </div>
      <el-input placeholder="请输入内容" v-model="input1" class="input-with-select" size="small">
      <el-select v-model="select1" slot="prepend" placeholder="请选择" style="width:100px">
          <el-option label="物资编码" value="gdsMtno"></el-option>
          <el-option label="十位归并后序号" value="gdsSeqno"></el-option>
          <el-option label="商品编码" value="gdecd"></el-option>
          <el-option label="商品名称" value="gdsNm"></el-option>
        </el-select>
        <el-button slot="append" icon="el-icon-search" @click="handleSearch(1)"></el-button>
      </el-input>
      <table-card
        ref="table1"
        tight
        class="noBox"
        showSelection
        :height="480"
        :extraParam="extraParam1"
        :columns="column1"
        :paginationParam="paginationParam"
        @selection-change="selectTable1"
        :getList="getData1">
      </table-card>
    </div>
    <div class="case-2">
      <el-button type="primary" style="margin: 10px 0;" size="small" @click="handleMerger" :disabled="canMergaer">归并<i class="el-icon-d-arrow-right"></i></el-button>
      <el-button type="primary" style="margin: 10px 0;" size="small" @click="handleRemoveMerger" :disabled="canRemoveMergaer"><i class="el-icon-d-arrow-left"></i>撤销</el-button>
    </div>
    <div class="case-3">
      <div class="case-up">
        <div class="ly-header">四位商品编码</div>
        <el-input placeholder="请输入内容" v-model="input2" class="input-with-select" size="small">
          <el-select v-model="select2" slot="prepend" placeholder="请选择" style="width:120px">
            <el-option label="归并后序号" value="gdsSeqno"></el-option>
            <el-option label="商品编码" value="gdecd"></el-option>
            <el-option label="商品名称" value="gdsNm"></el-option>
            <el-option label="规格型号" value="gdsSpcfModelDesc"></el-option>
          </el-select>
          <el-button slot="append" icon="el-icon-search" @click="handleSearch(2)"></el-button>
        </el-input>
        <table-card
          ref="table2"
          tight
          class="noBox"
          :height="200"
          :extraParam="extraParam2"
          :columns="column2"
          :paginationParam="paginationParam1"
          v-model="list"
          @row-click="handleRowclick"
          @current-change="selectTable2"
          :getList="getData2">
        </table-card>
      </div>
      <div class="case-down">
        <div class="ly-header" style="margin-top:20px">归并关系</div>
        <table-card
          ref="table3"
          class="noBox"
          tight
          showSelection
          :height="190"
          noAutoLoad
          @selection-change="selectTable3"
          :paginationParam="paginationParam2"
          :extraParam="extraParam3"
          :columns="column3"
          :getList="getData3">
        </table-card>
      </div>
    </div>
  </div>
</template>
<script>
import * as api from '@/api/erp/erpMerger'
import TableCard from '@/components/TableCard'
export default {
  components: {
    TableCard
  },
  props: {
    gMark: {
      default: 'I'
    }
  },
  data () {
    return {
      getData1: api.selectNotMergeFourList,
      getData2: api.getErpGoodsFourList,
      getData3: api.getErpDictImgexglist,
      column1: [
        {
          prop: 'gdsMtno',
          label: '物资编码'
        },
        {
          prop: 'gdsSeqnoT',
          label: '归并后序号',
          width: '110px'
        },
        {
          prop: 'gdecd',
          label: '商品编码'
        },
        {
          prop: 'gdsNm',
          label: '商品名称'
        }
      ],
      column2: [
        {
          prop: 'gdsSeqno',
          label: '归并后序号'
        },
        {
          prop: 'gdecd',
          label: '商品编码'
        },
        {
          prop: 'gdsNm',
          label: '商品名称'
        },
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号'
        },
        {
          prop: 'dclUnitcd',
          label: '申报单位'
        },
        {
          prop: 'dclCurrcd',
          label: '币制'
        }
      ],
      column3: [
        {
          prop: 'gdsSeqnoT',
          label: '归并后序号',
          width: '110px'
        },
        {
          prop: 'gdsSeqnoF',
          label: '四位归并后序号',
          width: '110px'
        },
        {
          prop: 'gdsMtno',
          label: '物资编码'
        },
        {
          prop: 'gdsNm',
          label: '商品名称'
        },
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号'
        },
        {
          prop: 'dclUnitcd',
          label: '申报单位'
        },
        {
          prop: 'entUnitcd',
          label: '企业单位'
        }
      ],
      input1: '',
      select1: 'gdsMtno',
      selection1: [],
      input2: '',
      selection2: '',
      select2: 'gdsSeqno',
      selection3: [],
      list: [],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0,
        'layout': '->, prev, pager, jumper, next, total'
      },
    }
  },
  methods: {
    handleSearch (type) {
      if (type === 1) {
        this.$refs.table1.fetchData()
      } else if (type === 2) {
        this.$refs.table2.fetchData()
      }
    },
    selectTable1 (val) {
      this.selection1 = val
    },
    selectTable2 (a, b) {
      this.selection2 = a
    },
    selectTable3 (val) {
      this.selection3 = val
    },
    handleRowclick (row) {
      this.$refs.table3.query({ gdsSeqnoF: row.gdsSeqno })
    },
    handleMerger () {
      let params = {
        gMark: this.gMark,
        materialIds: this.selection1.map(e => {
          e = e.oid
          return e
        }).join(','),
        fourId: this.selection2.oid
      }
      api.addMergeErpGoodsFour(params).then(res => {
        this.$refs.table1.fetchData()
        this.$refs.table2.fetchData()
        this.$refs.table3.fetchData()
      }).catch(res => {
        this.$message.error(res.data)
      })
    },
    handleRemoveMerger () {
      let params = {
        ids: this.selection3.map(e => {
          e = e.oid
          return e
        }).join(','),
      }
      api.undoGdsSeqnoF(params).then(res => {
        this.$refs.table1.fetchData()
        this.$refs.table2.fetchData()
        this.$refs.table3.fetchData()
      })
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.$refs.table3.query({ gdsSeqnoT: v[0].gdsSeqno })
      }
    }
  },
  computed: {
    extraParam1 (val) {
      let obj = {}
      obj.gMark = this.gMark
      obj[this.select1] = this.input1
      return obj
    },
    extraParam2 (val) {
      let obj = {}
      obj.gMark = this.gMark
      obj[this.select2] = this.input2
      return obj
    },
    extraParam3 (val) {
      return {
        gMark: this.gMark,
        gdsSeqnoF: this.gdsSeqno
      }
    },
    canMergaer () {
      if (this.selection1.length > 0 && this.selection2) {
        return false
      } else {
        return true
      }
    },
    canRemoveMergaer () {
      if (this.selection3.length > 0) {
        return false
      } else {
        return true
      }
    }
  },
  created () {
    this.paginationParam1 = Object.assign({}, this.paginationParam)
    this.paginationParam2 = Object.assign({}, this.paginationParam)
  }
}
</script>
<style lang="scss" scoped>
.ly-wrap {
  display: flex;
  height: 600px;
}
.ly-wrap > div {
  height: 100%;
}
.ly-header {
  margin: 5px 0;
}
.case-1 {
  flex: 0 0 500px;
  padding-right: 5px;
  overflow: hidden;
}
.case-2 {
  display: flex;
  flex: auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.case-3 {
  flex: 0 0 600px;
  overflow: hidden;
  padding-left: 5px;
}
</style>
