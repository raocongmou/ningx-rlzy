<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>料件耗用明细表</span></div>
      <el-form ref="vcForm" :model="formData" label-width="110px" size="small" :rules="rules">
        <el-row>
          <el-col :span="8" class="cus-with-check">
            <el-form-item :label="`${docType === '1'?'账':'手'}册编号`" prop="putrecNo">
              <el-select v-model="formData.putrecNo" filterable>
                <el-option v-for="item in emsNoOptions" :label="item.text" :value="item.id" :key="''+item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
          </el-col>
          <el-col :span="8">
            <el-form-item label="清单申报日期" prop="invtDclTime" class="full-width-datepicker">
              <x-date-range-picker :start.sync="formData.invtDclTimeStart"
                                   :end.sync="formData.invtDclTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="清单编号" prop="bondInvtNo">
              <el-input v-model.trim="formData.bondInvtNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="核注清单号码" prop="bondInvtNo">
              <el-input v-model.trim="formData.bondInvtNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="料件序号" prop="gdsSeqnos">
              <el-input v-model.trim="formData.gdsSeqnos" placeholder="支持连续查询 如1,2,3,4-7"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="成品序号" prop="putrecSeqnos">
              <el-input v-model.trim="formData.putrecSeqnos" placeholder="支持连续查询 如1,2,3,4-7"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="成品名称/规格" prop="exgGdsNm">
              <el-input v-model.trim="formData.exgGdsNm" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="料件名称/规格" prop="imgGdsNm">
              <el-input v-model.trim="formData.imgGdsNm" placeholder=""></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="版本号" prop="ucnsVerno">
              <el-input v-model.trim="formData.ucnsVerno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="核扣标志" prop="vrfdedMarkcd">
              <el-select v-model="formData.vrfdedMarkcd" multiple placeholder="请选择">
                <el-option
                  v-for="item in vrfdedMarkcdList"
                  :key = "item.id"
                  :label="item.text"
                  :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align:right">
          <el-button type="primary" size="small" @click="getData">统计</el-button>
          <el-button type="" size="small" @click="resetForm">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      border
      btnGroup="refresh,search"
      noAutoLoad
      actionColumnWidth="120px"
      :columns="oriData.columns"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :extraParam="formData"
      @extraBtnAction="handleToolBtnClick">
    </table-card>
    <div v-if="exportExcelloading" class="exportExcelloading"
      v-loading="exportExcelloading"
      element-loading-text="正在导出..."
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255,255,255,1)"
      ></div>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/imgConsumeDetailed'
import { getDictionary } from '@/api/common.js'
import { emsNoList, emlNoList } from '@/api/rep/outConsume.js'
import oriData from './data'
export default {
  name: 'ImgConsumeDetailed',
  props: {
    docType: String
  },
  data () {
    return {
      oriData,
      vrfdedMarkcdList: [],
      exportExcelloading: false,
      isAll: false,
      formData: {
        docType: '1',
        putrecNo: '',
        invtDclTimeStart: '',
        invtDclTimeEnd: '',
        bondInvtNo: '',
        gdsSeqnos: '',
        putrecSeqnos: '',
        exgGdsNm: '',
        imgGdsNm: '',
        ucnsVerno: '',
        vrfdedMarkcd: []
      },
      emsNoOptions: [],
      btnGroup: [
        { key: 'Export', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
      ],
      rules: {
        putrecNo: [
          { required: true, message: '此项不能为空', trigger: 'submit' }
        ]
      }
    }
  },
  watch: {
    isAll: function () {
      this.formData.putrecNo = ''
      this.getPutrecNoList()
    }
  },
  created () {
    this.formData.docType = this.docType
    this.getPutrecNoList()
    // 获取核扣标志下拉
    getDictionary('VRFDED_MARKCD').then(res => {
      this.vrfdedMarkcdList = res.data['VRFDED_MARKCD']
    })
  },
  methods: {
    fetchData: api.getList,
    getPutrecNoList () {
      const putrecNoApi = this.docType === '1' ? emsNoList : emlNoList
      putrecNoApi(this.isAll).then(res => {
        if (res.data) {
          this.emsNoOptions = res.data
          if (res.data.length === 1) {
            this.formData.putrecNo = res.data[0].id
          }
        }
      })
    },
    getData () {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          this.$refs.tableCard.query()
        }
      })
    },
    handleExport () {
      this.exportExcelloading = true
      api.exportList(this.formData).then(res => {
        this.$message.success('导出成功')
        this.exportExcelloading = false
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    handleToolBtnClick (key) {
      if (key === 'Export') {
        this.handleExport()
      }
    },
    resetForm () {
      this.$refs.vcForm.resetFields()
      this.formData.invtDclTimeStart = ''
      this.formData.invtDclTimeEnd = ''
      this.formData.putrecNo = ''
    },
  }
}
</script>
<style lang="scss" scoped>
  .el-checkbox-group > label {
    width: 180px;
    margin:0 0 10px 20px;
  }
  .cus-with-check {
    position: relative;
    padding-right: 80px;
  }
  .cus-with-check .cus-with-case {
    position: absolute;
    top: 6px;
    right: 0px;
  }
  .table-pagination {
    margin-top: 10px;
  }
</style>
