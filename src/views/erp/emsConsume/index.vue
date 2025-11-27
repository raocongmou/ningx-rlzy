<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title">
        <span>BOM单耗差异</span>
      </div>
      <el-form
        v-if="!infoVisible"
        ref="searchForm"
        :model="searchForm"
        label-width="130px"
        size="small"
        :rules="rules"
      >
        <el-row>
          <el-col :span="12">
            <el-col :span="2">
              <el-radio v-model="searchForm.reviewr" label="1" @change="reviewrChange">审批前</el-radio>
            </el-col>
            <el-col :span="11">
              <el-form-item label="企业内部编号" prop="etpsPreentNo">
                <x-filter-select
                  v-model="searchForm.etpsPreentNo"
                  :list="etpsPreentNoList"
                  :disabled="searchForm.reviewr==='2'?true:false"
                ></x-filter-select>
              </el-form-item>
            </el-col>
          </el-col>
          <el-col :span="12">
            <el-col :span="2">
              <el-radio v-model="searchForm.reviewr" label="2" @change="reviewrChange">审批后</el-radio>
            </el-col>
            <el-col :span="11">
              <el-form-item label="账册编号" prop="emsNo">
                <x-filter-select
                  v-model="searchForm.emsNo"
                  :list="emsNoList"
                  :disabled="searchForm.reviewr==='1'?true:false"
                ></x-filter-select>
              </el-form-item>
            </el-col>
          </el-col>
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-card shadow="always">
              <el-row>
                <el-col :span="12">
                  <el-radio v-model="versionRadio" label="1" @change="versionRadioChange">同版本比较</el-radio>
                </el-col>
              </el-row>
              <div style="margin: 20px;"></div>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="成品序号 从" prop="beginEndprdSeqno">
                    <el-input
                      v-model="searchForm.beginEndprdSeqno"
                      clearable
                      type="number"
                      :disabled="versionRadio==='1'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="到" prop="endEndprdSeqno">
                    <el-input
                      v-model="searchForm.endEndprdSeqno"
                      clearable
                      type="number"
                      :disabled="versionRadio==='1'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="单耗版本号" prop="ucnsVerno">
                    <el-input
                      v-model="searchForm.ucnsVerno"
                      clearable
                      type="number"
                      :disabled="versionRadio==='1'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card shadow="always">
              <el-row>
                <el-radio v-model="versionRadio" label="2" @change="versionRadioChange">指定版本号单一成品比较</el-radio>
              </el-row>
              <div style="margin: 20px;"></div>
              <el-row>
                <el-col :span="22">
                  <el-form-item label="成品料号" prop="emsExgGdsMtno">
                    <el-input
                      v-model="searchForm.emsExgGdsMtno"
                      clearable
                      :disabled="versionRadio==='2'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="11">
                  <el-form-item label="BOM版本号" prop="erpUcnsVerno">
                    <el-input
                      v-model="searchForm.erpUcnsVerno"
                      clearable
                      type="number"
                      :disabled="versionRadio==='2'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="11">
                  <el-form-item label="单耗版本号" prop="emsUcnsVerno">
                    <el-input
                      v-model="searchForm.emsUcnsVerno"
                      clearable
                      type="number"
                      :disabled="versionRadio==='2'?false:true"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-card>
          </el-col>
        </el-row>
        <div style="margin: 20px;"></div>
        <el-row>
          <div style="float: right">
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
            <el-button @click="handleExport" size="mini" type="primary">导出</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
    <div
      v-if="exportExcelloading"
      class="exportExcelloading"
      v-loading="exportExcelloading"
      element-loading-text="正在导出..."
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255,255,255,1)"
    ></div>
    <el-card>
      <el-table
        style="width: 100%"
        :data="list"
        v-loading="loading"
        highlight-current-row
        fit
        stripe
        ref="oriImgTable"
      >
        <el-table-column label="企业单耗" align="center">
          <el-table-column
            v-for="col in columnsErp"
            :prop="col.prop"
            :type="col.type"
            :label="col.label"
            :width="col.width"
            :min-width="col.minWidth"
            :align="col.align"
            :minWidth="col.minWidth||''"
            :show-overflow-tooltip="col.showOverflowTooltip || false"
            :key="col.prop"
          />
        </el-table-column>
        <el-table-column label="账册单耗" align="center">
          <el-table-column
            v-for="col in columnsEms"
            :prop="col.prop"
            :type="col.type"
            :label="col.label"
            :width="col.width"
            :min-width="col.minWidth"
            :align="col.align"
            :minWidth="col.minWidth||''"
            :show-overflow-tooltip="col.showOverflowTooltip || false"
            :key="col.prop"
          />
        </el-table-column>
        <el-table-column label="差异" align="center">
          <el-table-column
            v-for="col in columnsDiff"
            :prop="col.prop"
            :type="col.type"
            :label="col.label"
            :width="col.width"
            :min-width="col.minWidth"
            :align="col.align"
            :minWidth="col.minWidth||''"
            :show-overflow-tooltip="col.showOverflowTooltip || false"
            :key="col.prop"
          />
        </el-table-column>
      </el-table>
      <el-pagination
        class="table-pagination"
        layout="->, prev, pager, next, jumper, total, sizes"
        :current-page="pagination.pageNumber"
        :page-sizes="pagination.pageSizes"
        :page-size="pagination.pageSize"
        :total="pagination.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      ></el-pagination>
    </el-card>
  </the-page>
</template>

<script>
import * as api from '@/api/erp/emsConsume'
import { getEmlNoList } from '@/api/common'
import ThePage from '@/components/ThePage'
// import TableCard from '@/components/TableCard'
export default {
  components: {
    ThePage
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      exportExcelloading: false,
      versionRadio: '',
      searchForm: {
        reviewr: '1',
        version: '',
        etpsPreentNo: '',
        emsNo: '',
        beginEndprdSeqno: '',
        endEndprdSeqno: '',
        emsExgGdsMtno: '',
        erpUcnsVerno: '',
        emsUcnsVerno: '',
        ucnsVerno: ''
      },
      oid: '',
      emsNoList: [],
      etpsPreentNoList: [],
      btnGroup: [],
      list: [],
      columnsErp: [
        { prop: 'erpExgGdsMtno', label: '成品料号' },
        { prop: 'erpUcnsVerno', label: 'BOM版本号' },
        { prop: 'erpImgGdsMtno', label: '料件料号' },
        { prop: 'erpNetUseupQty', label: '净耗' },
        { prop: 'erpUcnsQty', label: '单耗' }
      ],
      columnsEms: [
        { prop: 'emsExgGdsMtno', label: '成品料号' },
        { prop: 'emsUcnsVerno', label: '单耗版本号' },
        { prop: 'emsImgGdsMtno', label: '料件料号' },
        { prop: 'emsNetUseupQty', label: '净耗' },
        { prop: 'emsUcnsQty', label: '单耗' }
      ],
      columnsDiff: [
        { prop: 'diffNetUseupQty', label: '净耗' },
        { prop: 'diffUseupQty', label: '单耗' }
      ],
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 10,
        'pageNumber': 1,
        'total': 0
      }
    }
  },
  computed: {
    rules: function () {
      const etpsPreentNoFlag = this.searchForm.reviewr === '1' && this.searchForm.etpsPreentNo === ''
      const emsNoFlag = this.searchForm.reviewr === '2' && this.searchForm.emsNo === ''
      const emsExgGdsMtnoFlag = this.versionRadio === '2' && (this.searchForm.emsExgGdsMtno === '' || this.searchForm.emsExgGdsMtno === 'undefined')
      const erpUcnsVernoFlag = this.versionRadio === '2' && (this.searchForm.erpUcnsVerno === '' || this.searchForm.erpUcnsVerno === 'undefined')
      const emsUcnsVernoFlag = this.versionRadio === '2' && (this.searchForm.emsUcnsVerno === '' || this.searchForm.emsUcnsVerno === 'undefined')
      const rulesObj = {
        etpsPreentNo: [
          { required: etpsPreentNoFlag, message: '请选择', trigger: 'blur' }
        ],
        emsNo: [
          { required: emsNoFlag, message: '请选择', trigger: 'blur' }
        ],
        emsExgGdsMtno: [
          { required: emsExgGdsMtnoFlag, message: '必填值', trigger: 'blur' }
        ],
        erpUcnsVerno: [
          { required: erpUcnsVernoFlag, message: '必填值', trigger: 'blur' }
        ],
        emsUcnsVerno: [
          { required: emsUcnsVernoFlag, message: '必填值', trigger: 'blur' }
        ]
      }
      return rulesObj
    }
  },
  watch: {
    '$route' () {
      this.infoVisible = false
      this.getData()
    }
  },
  methods: {
    reset () {
      this.$refs.searchForm.resetFields()
    },
    reviewrChange () {
      this.searchForm.emsNo = ''
      this.searchForm.etpsPreentNo = ''
    },
    versionRadioChange () {
      this.searchForm.beginEndprdSeqno = ''
      this.searchForm.endEndprdSeqno = ''
      this.searchForm.ucnsVerno = ''
      this.searchForm.emsExgGdsMtno = ''
      this.searchForm.erpUcnsVerno = ''
      this.searchForm.emsUcnsVerno = ''
    },
    getData (query) {
      this.loading = true
      let params = {
        pageSize: this.pagination.pageSize,
        pageNum: this.pagination.pageNumber,
        sort: this.pagination.sort,
        sortOrder: this.pagination.sortOrder,
        ...this.searchForm
      }
      this.$refs.searchForm.validate((valid) => {
        if (valid) {
          api.getDiffEmsUcnsDt(params).then(res => {
            if (res.data) {
              this.list = res.data
              this.pagination.total = res.total
              this.loading = false
              this.$refs.oriImgTable.doLayout()
            }
          }).catch(e => {
            this.loading = false
          })
        } else {
          this.loading = false
        }
      })
    },
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.getData()
    },
    handleCurrentChange (val) {
      this.pagination.pageNumber = val
      this.getData()
    },
    handleExport () {
      if (this.list.length > 0) {
        this.exportExcelloading = true
        api.exportCheckImgExgHscodeExcel(this.searchForm).then(res => {
          this.exportExcelloading = false
          this.$message.success('导出完成')
        }).catch(e => {
          this.exportExcelloading = false
        })
      } else {
        this.$message.warning('暂无数据！')
        this.exportExcelloading = false
      }
    }
  },
  mounted () {
    this.$nextTick(() => {
      let docTypecd = this.docType === 'A1401' ? '2' : '1'
      getEmlNoList(docTypecd).then(res => {
        if (res.data) {
          this.emsNoList = res.data
        }
      })
      api.selectEmsEtpsPreentNoList().then(res => {
        if (res.data) {
          this.etpsPreentNoList = res.data
        }
      })
    })
  }
}
</script>

<style lang="scss" scoped>
.table-pagination {
  margin-top: 10px;
  padding: 0;
}
</style>
