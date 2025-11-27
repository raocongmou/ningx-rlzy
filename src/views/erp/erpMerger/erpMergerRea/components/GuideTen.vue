<template>
  <div class="ly-wrap">
    <div class="case-1">
      <div class="ly-header">
        <template v-if="this.gMark==='I'">企业原始物料</template>
        <template v-if="this.gMark==='E'">企业原始成品</template>
      </div>
      <el-input placeholder="请输入内容" v-model="input1" class="input-with-select" size="small">
        <el-select v-model="select1" slot="prepend" placeholder="请选择" style="width:100px">
          <el-option label="物资编码" value="gdsMtno"></el-option>
          <el-option label="商品编码" value="gdecd"></el-option>
          <el-option label="商品名称" value="gdsNm"></el-option>
          <el-option label="规格型号" value="gdsSpcfModelDesc"></el-option>
        </el-select>
        <el-button slot="append" icon="el-icon-search" @click="handleSearch(1)"></el-button>
      </el-input>
      <table-card
        ref="table1"
        tight
        class="noBox"
        border
        showSelection
        :visualHeight="0"
        :height="480"
        :extraParam="extraParam1"
        :columns="column1"
        :paginationParam="paginationParam"
        @selection-change="selectTable1"
        :getList="getData1">
      </table-card>
    </div>
    <div class="case-2">
      <el-button type="primary" style="margin: 10px 0;" size="small" @click="handleMerger" :disabled="canMergaer">归并<i
        class="el-icon-d-arrow-right"></i></el-button>
      <el-button type="primary" style="margin: 10px 0;" size="small" @click="handleRemoveMerger"
                 :disabled="canRemoveMergaer"><i class="el-icon-d-arrow-left"></i>撤销
      </el-button>
    </div>
    <div class="case-3">
      <div class="case-up">
        <div class="ly-header">归并后商品</div>
        <el-input placeholder="请输入内容" v-model.trim="input2" class="input-with-select" size="small">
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
          border
          :visualHeight="0"
          :height="200"
          :extraParam="extraParam2"
          :columns="column2"
          v-model="list"
          :paginationParam="paginationParam1"
          @current-change="selectTable2"
          :getList="getData2">
        </table-card>
      </div>
      <div class="case-down">
        <div class="ly-header">归并关系</div>
        <table-card
          tight
          ref="table3"
          class="noBox"
          border
          showSelection
          :visualHeight="0"
          :height="210"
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
import * as commonApi from '@/api/common.js'

export default {
  components: {
    TableCard,
  },
  props: {
    gMark: {
      default: 'I',
    },
  },
  data () {
    return {
      getData2: api.getErpGoodsTenList,
      getData3: api.getErpDictImgexglist,
      column1: [
        {
          prop: 'gdsMtno',
          label: '物资编码',
          minWidth: '80px',
          align: 'center',
        },
        {
          prop: 'gdecd',
          label: '商品编码',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'gNameEnt',
          label: '商品名称',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'gModelEnt',
          label: '规格型号',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'entUnitcd',
          label: '企业单位',
          minWidth: '80px',
          align: 'center',
          showOverflowTooltip: true,
        },
      ],
      column2: [
        {
          prop: 'gdsSeqno',
          label: '归并后序号',
        },
        {
          prop: 'gdecd',
          label: '商品编码',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'gdsNm',
          label: '商品名称',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'dclUnitcdNm',
          label: '申报单位',
          minWidth: '80px',
          showOverflowTooltip: true,
        },
        {
          prop: 'dclCurrcdNm',
          label: '币制',
          minWidth: '80px',
        },
      ],
      column3: [
        {
          prop: 'gdsSeqnoT',
          label: '归并后序号',
          minWidth: '110px',
        },
        {
          prop: 'gdsMtno',
          label: '物资编码',
          minWidth: '110px',
        },
        {
          prop: 'gdsNm',
          label: '商品名称',
          minWidth: '110px',
          showOverflowTooltip: true,
        },
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号',
          minWidth: '110px',
          showOverflowTooltip: true,
        },
        {
          prop: 'dclUnitcd',
          label: '申报单位',
          minWidth: '72px',
          showOverflowTooltip: true,
        },
        {
          prop: 'inputCopName',
          label: '企业单位',
          minWidth: '110px',
          showOverflowTooltip: true,
        },
      ],
      input1: '',
      select1: 'gdsMtno',
      gdsSeqno: '',
      selection1: [],
      input2: '',
      selection2: '',
      select2: 'gdsSeqno',
      selection3: [],
      list: [],
      erpPreDt: 'N',
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0,
        'layout': '->, prev, pager, jumper, next, total',
      },
      paginationParam1: {},
      paginationParam2: {},
    }
  },
  methods: {
    handleSearch (type) {
      if (type === 1) {
        this.$refs.table1.fetchData()
      } else if (type === 2) {
        if (this.select2 === 'gdsSeqno' && isNaN(this.input2)) {
          this.$message.warning('归并后序号必须位数字！')
          return
        }
        this.$refs.table2.fetchData()
      }
    },
    selectTable1 (val) {
      this.selection1 = val
    },
    selectTable2 (a, b) {
      if (a) {
        this.selection2 = a
        if (a) {
          this.gdsSeqno = a.gdsSeqno
        }
        this.$nextTick(() => {
          this.$refs.table3.query()
        })
      } else {
        this.gdsSeqno = ''
      }
    },
    selectTable3 (val) {
      this.selection3 = val
    },
    handleMerger () {
      let params = {
        gMark: this.gMark,
        materialIds: this.selection1.map(e => {
          e = e.oid
          return e
        }).join(','),
        tenId: this.selection2.oid,
      }
      if (this.$refs.table2.getCurrentRow()) {
        this.gdsSeqno = this.$refs.table2.getCurrentRow().gdsSeqno
      }
      api.addMergeErpGoodsTen(params).then(res => {
        this.$refs.table1.fetchData()
        this.$refs.table2.fetchData().then(() => {
          this.$refs.table3.fetchData()
        })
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
        erpPreDt: this.erpPreDt,
      }
      api.undoGdsSeqnoT(params).then(res => {
        this.$refs.table1.fetchData()
        this.$refs.table2.fetchData()
        this.$refs.table3.fetchData()
      })
    },
  },
  watch: {
    list: function (v) {
      if (v.length === 0) {
        this.gdsSeqno = ''
      }
    },
  },
  computed: {
    extraParam1 (val) {
      let obj = {}
      obj[this.select1] = this.input1
      obj['isFlagGno'] = 'Y'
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
        gdsSeqnoT: this.gdsSeqno,
      }
    },
    canMergaer () {
      return !(this.selection1.length > 0 && this.selection2)
    },
    // 根据料件或成品返回不同的API
    getData1 () {
      return api[{ 'I': 'getImgForNonCreateErpGoodsTen', 'E': 'getExgForNonCreateErpGoodsTen' }[this.gMark]]
    },
    canRemoveMergaer () {
      return !(this.selection3.length > 0)
    },
  },
  created () {
    this.paginationParam1 = Object.assign({}, this.paginationParam)
    this.paginationParam2 = Object.assign({}, this.paginationParam)
    commonApi.getValueByCode('erpPreDt').then(res => {
      this.erpPreDt = res.data.setupValue
    })
  },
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
