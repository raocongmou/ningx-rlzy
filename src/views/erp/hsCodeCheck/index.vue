<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <el-form ref="searchForm" :model="searchForm" :rules="rules" label-width="96px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item :label="docType ?'手册编号':'账册编号'" prop="emsNo">
              <x-filter-select v-model="searchForm.emsNo" :list="emsNoList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="16" class="ck-row">
            <el-radio-group v-model="searchForm.checkType">
              <el-radio label="">全部显示</el-radio>
              <el-radio label="1">只显示HS编码不存在的记录</el-radio>
              <el-radio label="2">只显示HS编码存在，单位不一致的记录</el-radio>
            </el-radio-group>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24" class="ck-row">
            <el-checkbox-group v-model="searchForm.exportType">
              <el-checkbox label="1">企业原始料件</el-checkbox>
              <el-checkbox label="2">企业原始成品</el-checkbox>
              <el-checkbox label="3">归并后料件</el-checkbox>
              <el-checkbox label="4">归并后成品</el-checkbox>
              <el-checkbox label="5">{{docType ?'手册料件':'账册料件'}}</el-checkbox>
              <el-checkbox label="6">{{docType ?'手册成品':'账册成品'}}</el-checkbox>
            </el-checkbox-group>
          </el-col>
        </el-row>
        <el-row style="text-align: right;">
          <el-button @click="queryData" size="small" type="primary">查询</el-button>
          <el-button @click="handleExport" size="small" type="primary">导出</el-button>
        </el-row>
      </el-form>
    </div>
    <div class="tab-box">
      <el-tabs type="card" v-model="activeTabName" @tab-click="handleTabclick">
        <el-tab-pane name="OriImg" label="企业原始料件">
          <ori-img-table :docType="docType" ref="OriImg" />
        </el-tab-pane>
        <el-tab-pane name="OriExg" label="企业原始成品">
          <ori-exg-table :docType="docType" ref="OriExg" />
        </el-tab-pane>
        <el-tab-pane name="GbImg" label="归并后料件">
          <gb-img-table :docType="docType" ref="GbImg" />
        </el-tab-pane>
        <el-tab-pane name="GbExg" label="归并后成品">
          <gb-exg-table :docType="docType" ref="GbExg" />
        </el-tab-pane>
        <el-tab-pane name="ZcImg" :label="docType ?'手册料件':'账册料件'">
          <zc-img-table :docType="docType" ref="ZcImg" />
        </el-tab-pane>
        <el-tab-pane name="ZcExg" :label="docType ?'手册成品':'账册成品'">
          <zc-exg-table :docType="docType" ref="ZcExg" />
        </el-tab-pane>
      </el-tabs>
    </div>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import { exportCheckRes } from '@/api/erp/hsCodeCheck'
import OriImgTable from './components/OriImgTable'
import OriExgTable from './components/OriExgTable'
import GbImgTable from './components/GbImgTable'
import GbExgTable from './components/GbExgTable'
import ZcImgTable from './components/ZcImgTable'
import ZcExgTable from './components/ZcExgTable'
import { getEmlNoList } from '@/api/common'
export default {
  name: 'HSCodeCheck',
  components: {
    OriImgTable,
    OriExgTable,
    GbImgTable,
    GbExgTable,
    ZcImgTable,
    ZcExgTable
  },
  props: {
    docType: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      activeTabName: 'OriImg',
      exportExcelloading: false,
      // rules: {
      //   emsNo: [
      //     { required: true, message: '此项不能为空', trigger: 'blur' }
      //   ]
      // },
      emsNoList: [],
      searchForm: {
        exportType: [], // 1:企业原始料件 2:企业原始成品 3:归并后商品料件 4:归并后商品成品 5:手/账册料件 6:手/账册成品 格式1,2,4,5
        checkType: '', // 检查类型 空：全部 1：只显示HS编码不存在记录 2：只显示HS编码存在，法定单位一致
        emsNo: ''
      },
      tabObj: {
        '1': 'OriImg',
        '2': 'OriExg',
        '3': 'GbImg',
        '4': 'GbExg',
        '5': 'ZcImg',
        '6': 'ZcExg'
      }
    }
  },
  watch: {
    'searchForm.exportType': function (newV, oldV) {
      if (newV.includes('5') || newV.includes('6')) {
        if (!this.searchForm.emsNo && this.emsNoList.length > 0) {
          this.searchForm.emsNo = this.emsNoList[0].id
        }
      }
    }
  },
  computed: {
    rules: function () {
      const flag = this.searchForm.exportType.includes('5') || this.searchForm.exportType.includes('6')
      const rulesObj = {
        emsNo: [
          { required: flag, message: '此项不能为空', trigger: 'blur' }
        ]
      }
      return rulesObj
    }
  },
  methods: {
    queryData () {
      this.$refs.searchForm.validate((valid, errorFiled) => {
        if (valid) {
          if (this.searchForm.exportType.length === 0) {
            this.$message.warning('请至少勾选一个查询项！')
          } else {
            let params = Object.assign({}, this.searchForm)
            params.docType = this.docType
            this.searchForm.exportType.map(item => {
              if (params.exportType) { delete params.exportType }
              this.$refs[this.tabObj[item]].getData(params)
            })
          }
          for (let key in this.tabObj) {
            if (!this.searchForm.exportType.includes(key)) {
              this.$refs[this.tabObj[key]].data = []
            }
          }
        }
      })
    },
    handleExport () {
      this.$refs.searchForm.validate((valid, errorFiled) => {
        if (valid) {
          if (this.searchForm.exportType.length === 0) {
            this.$message.warning('请至少勾选一个查询项！')
          } else {
            this.exportExcelloading = true
            let params = Object.assign({}, this.searchForm)
            if (this.searchForm.exportType.length === 1) {
              params.exportType = params.exportType[0]
            } else {
              params.exportType = params.exportType.join(',')
            }
            params.docType = this.docType
            exportCheckRes(params).then(res => {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }).catch(e => {
              this.exportExcelloading = false
            })
          }
        }
      })
    },
    handleTabclick (e) {
      console.log(e)
    },
  },
  mounted () {
    this.$nextTick(() => {
      let docTypecd = this.docType === 'A1401' ? '2' : '1'
      getEmlNoList(docTypecd).then(res => {
        if (res.data) {
          this.emsNoList = res.data
        }
      })
    })
  }
}
</script>
<style lang="scss" scoped>
.ck-row {
  height: 33px;
  line-height: 33px;
  margin-bottom: 16px;
  padding-left: 30px;
}
</style>
