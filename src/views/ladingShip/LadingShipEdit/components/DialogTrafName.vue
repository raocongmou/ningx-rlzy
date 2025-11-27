<template>
  <el-dialog class="el-dialog--table"
             width="760px"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <div slot="title">选择船名航次<span class="text-danger">（注：装货港为盐田(CNYTN)，船舶类型为驳船的，请先与客服联系确认再申请）</span></div>
    <el-form
      class="x-form-min"
      ref="vcSearchForm"
      :model="searchFormD"
      :inline="true"
      size="mini"
      style="padding: 5px 0">
      <el-form-item label="船名" >
        <el-input ref="vcFieldFirst"
                  v-model="searchFormD.vesselEn"
                  ></el-input>
      </el-form-item>
      <el-form-item label="航次" >
        <el-input v-model="searchFormD.voyageCode"></el-input>
      </el-form-item>
      <el-form-item label="码头" >
        <el-select v-model="searchFormD.location">
          <el-option value="CNYTN" label="盐田"></el-option>
          <el-option value="SCT" label="蛇口"></el-option>
          <el-option value="CCT" label="赤湾"></el-option>
          <el-option value="MCT" label="前海"></el-option>
          <el-option value="CNDCB" label="大铲"></el-option>
        </el-select>
      </el-form-item>
      <el-button icon="el-icon-search" size="mini" type="primary"
                 @click="handleSearch"
                 v-x-enterindex:dialogGoodForm="30">查询
      </el-button>
    </el-form>

    <table-card
      ref="vcTableCard"
      class="x-table-card--min x-table-min"
      border
      stripe
      noAutoLoad
      current-first-row
      size="mini"
      height="240px"
      labelWidth="80px"
      actionColumnWidth="160"
      :columns="columns"
      :extraParam="searchFormD"
      :getList="fetchData"
      @row-click="handleRowClick"
      @currentChange="handleCurrentChange">
    </table-card>
    <div slot="footer" class="text-center">
      <el-button size="mini" @click="dialogVisible=false" icon="el-icon-close">关闭</el-button>
      <!--<el-button type="primary" size="mini" icon="el-icon-check">确定</el-button>-->
    </div>
  </el-dialog>
</template>

<script>
import XEnterindex from '@/directives/x-enterindex'
import TableCard from '@/components/TableCard'
import * as api from '@/api/entry/ladingShip'

export default {
  name: 'DialogTrafName',
  components: {
    TableCard,
  },
  directives: {
    XEnterindex,
  },
  props: {
    value: [String, Number],
    title: String,
    visible: Boolean,
  },
  data () {
    return {
      searchFormD: {
        vesselEn: '',
        voyageCode: '',
        location: 'CNYTN'
      },
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'vesselEn',
          'label': '船名',
          'minWidth': '72',
        },
        {
          'prop': 'voyageCode',
          'label': '航次',
          'minWidth': '120',
        },
        {
          'prop': 'agency',
          'label': '船舶代理',
          'minWidth': '72',
        },
        {
          'prop': 'imo',
          'label': 'IMO',
          'minWidth': '72',
        },
        {
          'prop': 'location',
          'label': '码头',
          'minWidth': '72',
        },
        {
          'prop': 'shipType',
          'label': '船舶类型',
          'minWidth': '72',
        },
        {
          'prop': 'arrivalDate',
          'label': '预抵时间',
          'minWidth': '120',
        },
      ],
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  watch: {
    checkedList (newV, oldV) {
      this.value = newV
    },
  },
  methods: {
    // fetchData () {
    //   return new Promise(resolve => {
    //     resolve({
    //       data: [
    //         { f1: 11, f2: 11, f3: 11, f4: 11 },
    //         { f1: 11, f2: 11, f3: 11, f4: 11 },
    //         { f1: 11, f2: 11, f3: 11, f4: 11 },
    //         { f1: 11, f2: 11, f3: 11, f4: 11 },
    //         { f1: 11, f2: 11, f3: 11, f4: 11 },
    //       ],
    //       total: 10,
    //     })
    //   })
    // },
    fetchData: api.queryDecl,
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      console.log('handleSave', this.value)
      if (this.value.length >= 1) {
        this.$emit('save', this.value, this.done)
      } else {
        this.value = this.checkedList
        this.$message.warning('请选择至少选择一项')
      }
    },
    handleOpened () {
      this.$refs.vcSearchForm.resetFields()
      this.$refs.vcFieldFirst.focus()
      // this.$refs.vcTableCard.query()
    },
    handleSearch () {
      if (this.searchFormD.vesselEn.length < 3 && this.searchFormD.voyageCode.length < 3) {
        this.$message.error('船名跟航次最少填一个，并且长度不能小于三位')
      } else {
        this.$refs.vcTableCard.query()
      }
    },
    handleCurrentChange (row) {
      console.log('handleCurrentChange====', row)
    },
    handleRowClick (row) {
      console.log('handleRowClick====', row)
      this.$emit('child-event', row)
      this.dialogVisible = false
    },
    handleToggleCurrentRow () {
    },
  },
  mounted () {
  },
}
</script>
