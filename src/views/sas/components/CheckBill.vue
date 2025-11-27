<template>
  <div class="bill--box">
    <check-bill-head ref="checkBillHead" :formInfo="formInfo" :oid="oid"></check-bill-head>
    <div class="bill-body">
      <div class="btn-group">
        <el-button size="mini" :disabled="noData" @click="handleHeadSave" type="primary">暂存</el-button>
        <el-button size="mini" :disabled="noData" @click="handleWriteIn" type="primary">写入申报</el-button>
        <el-button size="mini" :disabled="noData" @click="handleExport"  type="primary">导出</el-button>
      </div>
      <el-form :model="form" size="mini">
        <el-row>
          <el-col :span="6">
            <el-form-item label="项号" label-width="96px">
              <el-input disabled v-model.trim="form.gdsSeqno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案序号" label-width="128px">
              <el-input disabled v-model.trim="form.putrecSeqno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="报关单序号" label-width="144px">
              <el-input disabled v-model.trim="form.decListItemNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品料号" label-width="96px">
              <el-input disabled v-model.trim="form.gdsMtno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="商品编码" label-width="96px">
              <el-input v-model.trim="form.gdecd" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品名称" label-width="128px">
              <el-input v-model.trim="form.gdsNm" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="规格型号" label-width="144px">
              <el-input v-model.trim="form.gdsSpcfModelDesc" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="币制" label-width="96px">
              <x-filter-select v-model.trim="form.dclCurrcd" placeholder="" disabled :list="optionDataSource.codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="申报数量" label-width="96px">
              <el-input v-model.trim="form.dclQty" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报计量单位" label-width="128px">
              <x-filter-select v-model.trim="form.dclUnitcd" placeholder="" disabled :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报单价" label-width="144px">
              <el-input v-model.trim="form.dclUprcAmt" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报总价" label-width="96px">
              <el-input v-model.trim="form.dclTotalAmt" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="法定数量" label-width="96px">
              <el-input v-model.trim="form.lawfQty" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定计量单位" label-width="128px">
              <x-filter-select v-model.trim="form.lawfUnitcd" placeholder="" disabled :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="加工成品单耗版本号" label-width="144px">
              <el-input v-model.trim="form.ucnsVerno" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="用途" label-width="96px">
              <x-filter-select v-model.trim="form.useCd" placeholder="" disabled :list="optionDataSource.codCusUserto"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="第二数量" label-width="96px">
              <el-input v-model.trim="form.secdLawfQty" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定第二计量单位" label-width="128px">
              <x-filter-select v-model.trim="form.secdLawfUnitcd" placeholder="" disabled :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'原产国(地区)':'目的国(地区)'" label-width="144px">
              <x-filter-select v-model.trim="form.natcd" placeholder="" disabled :list="optionDataSource.codCusCountry"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免方式" label-width="96px">
              <x-filter-select v-model.trim="form.lvyrlfModecd" placeholder="" disabled :list="optionDataSource.codCusLevymode"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="净重" label-width="96px">
              <el-input v-model.trim="form.netWt" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="毛重" label-width="128px">
              <el-input v-model.trim="form.grossWt" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="订单编号" label-width="144px">
              <el-input v-model.trim="form.entPoNo" placeholder="" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      labelWidth="80px"
      btnGroup="refresh"
      v-model="list"
      noAutoLoad
      :extraParam="tableQuery"
      @row-click="handleRowClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.columnsCheck"
      height="auto"
      :getList="fetchData">
    </table-card>
    </div>
  </div>
</template>
<script>
import * as api from '@/api/sas/docInvList'
import * as hApi from '@/api/sas/docEntryHead'
import { getDataSource, getDictionary } from '@/api/common'
import { downloadFile } from '@/utils/download'
import XFilterSelect from '@/components/XFilterSelect'
import TableCard from '@/components/TableCard'
import CheckBillHead from './CheckBillHead'
import oriData from './data.js'
export default {
  components: {
    TableCard,
    CheckBillHead,
    XFilterSelect
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    },
    rltDecSeqNo: {
      type: String,
      default: ''
    },
    formInfo: {
      type: Object
    }
  },
  data () {
    return {
      tableNames: 'codCusCurr,codCusUnit,codCusPurpose,codCusCountryNew,codCusLevymode,codCusUserto,codCusCountry',
      dictionaryValue: '',
      optionDataSource: {},
      optionDictionary: {},
      form: {
        gdsSeqno: '',
        putrecSeqno: '',
        decListItemNo: '',
        gdsMtno: '',
        gdecd: '',
        gdsNm: '',
        gdsSpcfModelDesc: '',
        dclCurrcd: '',
        dclQty: '',
        dclUnitcd: '',
        dclUprcAmt: '',
        dclTotalAmt: '',
        lawfQty: '',
        lawfUnitcd: '',
        ucnsVerno: '',
        useCd: '',
        secdLawfQty: '',
        secdLawfUnitcd: '',
        natcd: '',
        lvyrlfModecd: '',
        netWt: '',
        grossWt: '',
        entPoNo: ''
      },
      oriData,
      iEFlag: '',
      oid: '',
      loading: false,
      list: [],
      tableQuery: {
        parentOid: ''
      }
    }
  },
  watch: {
    'formInfo.oid': function (v) {
      if (v) {
        this.tableQuery.parentOid = v
        this.$refs.tableCard.query()
      }
    },
    list: function (v) {
      if (v.length > 0) {
        this.getData(v[0].oid)
      } else {
        for (let key in this.form) {
          this.form[key] = ''
        }
      }
    }
  },
  computed: {
    noData: function () {
      return this.formInfo.oid === '' || this.formInfo.oid === null
    }
  },
  created () {
    this.iEFlag = this.$route.meta.iEFlag
    this.tableQuery.parentOid = this.formInfo.oid
    this.initData()
  },
  mounted: function () {
    this.$nextTick(function () {
      this.$refs.tableCard.query()
    })
  },
  methods: {
    fetchData: api.getSasDocDecInvList,
    getData (id) {
      if (id) {
        api.getSasDocDecInvListInfo(id).then(res => {
          if (res.data) {
            for (let key in this.form) {
              this.form[key] = res.data[key]
            }
          }
        })
      }
    },
    initData () {
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
    },
    handleWriteIn () {
      let data = {
        oid: this.formInfo.oid,
        seqNo: this.formInfo.seqNo,
        etpsInnerInvtNo: this.formInfo.etpsInnerInvtNo
      }
      hApi.checkInvDeclare(data).then(res => {
        if (res.code === 1) {
          this.$message({
            type: 'success',
            message: '写入成功!'
          })
        } else if (res.code === 1030) {
          this.$confirm(res.message, {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            hApi.generatorInvDoc(data).then(res => {
              this.$message({
                type: 'success',
                message: '写入成功!'
              })
            })
          })
        } else if (res.code === 1010 || res.code === 1020) {
          this.$message({
            type: 'warning',
            message: res.message
          })
        }
      }).catch(e => {})
    },
    handleExport () {
      if (this.formInfo.oid) {
        let options = {
          url: '/api/sas/sasDocDecInvList/moreInvExport',
          params: {
            oid: this.formInfo.oid
          }
        }
        downloadFile(options)
      }
    },
    handleHeadSave () {
      this.$refs.checkBillHead.save()
    },
    handleView () {
      this.infoVisible = true
    },
    handleRowClick (row, event, column) {
      this.getData(row.oid)
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
  },
}
</script>
<style lang="scss" scoped>
  .bill-body {
    padding-top: 20px;
    .btn-group {
      padding-bottom: 15px;
    }
  }
</style>
