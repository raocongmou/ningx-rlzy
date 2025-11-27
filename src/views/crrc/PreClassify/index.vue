<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-show="indexFlag">
        <x-collapse-card ref="xCollapseCard1" class="mb-20" title="查询条件" v-if="!queryParams.oid"
                         :defaultVisible="false">
          <el-form ref="form" :model="form" label-width="100px" size="mini">
            <el-row>
              <el-col :span="6">
                <el-form-item label="物资编码" prop="gdsMtno">
                  <el-input :maxlength="20" v-model="form.gdsMtno"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="商品编码" prop="gdecd">
                  <el-input :maxlength="20" v-model="form.gdecd"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="商品名称" prop="gdsNm">
                  <el-input :maxlength="255" v-model="form.gdsNm"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="品牌" prop="brandName">
                  <el-input :maxlength="255" v-model="form.brandName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
                  <el-input :maxlength="255" v-model="form.gdsSpcfModelDesc"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="单据状态" prop="chkType">
                  <x-filter-select v-model="form.chkType" :list="dataDictionary.chkType"></x-filter-select>
                </el-form-item>
              </el-col>
              <!--<el-col :span="6">
                <el-form-item label="复核状态" prop="reviewrStatus">
                  <x-filter-select v-model="form.reviewrStatus" :list="dataDictionary.reviewrStatus"></x-filter-select>
                </el-form-item>
              </el-col>-->
              <el-col :span="24" style="text-align: right">
                <el-button @click="getData" type="primary" size="small">搜索</el-button>
                <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
              </el-col>
            </el-row>
          </el-form>
        </x-collapse-card>

        <x-collapse-card ref="xCollapseCard2" class="mb-20" title="详细信息" v-loading="loadingFlag"
                         :defaultVisible="false">
          <info-detail
            ref="infoDetail"
            :preClassifyStatus="preClassifyStatus"
            :readOnly="readOnly"
          ></info-detail>

          <factor-supply
            ref="factorSupply"
            :readOnly="true"
          ></factor-supply>
        </x-collapse-card>

        <table-card
          ref="tableCard"
          border
          stripe
          size="small"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :btnGroup="queryParams.oid ? 'refresh' : 'refresh,delete'"
          :checkFirstAfterRefresh="true"
          :extraParam="queryParams.oid ? queryParams : extraFormParam"
          :extraBtns="detailAction === 'view' ? extraBtns : pageData.btnGroupEdit"
          :showSelection="true"
          :noAutoLoad="true"
          :columns="pageData.columns"
          :getList="fetchData"
          :deleteList="deleteList"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @selectionChange="selectionChange"
        >
        </table-card>
      </div>
    </transition>

    <operation
      ref="operation"
      v-if="operationFlag"
      :auth="auth"
      :preClassifyStatus="preClassifyStatus"
      @back="back"
    ></operation>

    <batch-operation
      ref="batchOperation"
      v-if="batchOperationFlag"
      @back="back"
    ></batch-operation>

    <el-dialog title="要素库选择" width="800px" :visible.sync="declFlag">
      <decl-factor
        v-if="declFlag"
        @back="back"
        @toggleFactor="toggleFactor"
        :preClassifyStatus="preClassifyStatus"
      ></decl-factor>
    </el-dialog>

    <upload-dialog
      title="导入"
      accept=".xls,.xlsx"
      name="file"
      :visible.sync="visibleDialogImport"
      :uploadAction="importUploadAction"
      @done="handleImportDone"
    />

    <dialog-review-setting-node-list
      reviewrType="9"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSettingSave"
    />

    <!-- 附件 -->
    <dialog-factor-supply-doc
      ref="dialogFactorSupplyDoc"
      readonly
    />

    <!-- 复核过程-->
    <dialog-review-process
      v-if="rowData"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: rowData.oid}"
    />

    <!-- 复核、退复核 -->
    <review-operation
      v-if="rowData"
      ref="reviewOperation"
      :billOid="rowData.oid"
      @getData="refresh"
    />
  </the-page>
</template>
<script>
import { objectEquals } from '@/utils/commonFn'
import * as api from '@/api/crrc/preClassify'
import * as commonApi from '@/api/redis.js'
import { referralReview } from '@/api/sas/reviewFlow'
import UploadDialog from '@/components/UploadDialog'
import pageData from './data'
import dataDictionary from './dataDictionary'
import operation from './operation'
import batchOperation from './batchOperation'
import declFactor from './declFactor'
import infoDetail from './component/infoDetail'
import factorSupply from './component/factorSupply'
import DialogReviewSettingNodeList from '@/views/entry/EntryList/DialogReviewSettingNodeList'
import DialogFactorSupplyDoc from './component/DialogFactorSupplyDoc'
import DialogReviewProcess from './component/DialogReviewProcess'
import ReviewOperation from '@/views/sas/reviewMan/components/ReviewOperation'

export default {
  name: 'PreClassify',
  components: {
    declFactor,
    operation,
    batchOperation,
    infoDetail,
    factorSupply,
    UploadDialog,
    DialogReviewSettingNodeList,
    DialogFactorSupplyDoc,
    DialogReviewProcess,
    ReviewOperation,
  },
  props: {
    auth: {
      type: String,
      default: 'list', // list-’商品预归类‘, elementsAdded-'申报要素补充', check-’预归类校对‘
    },
  },
  data () {
    return {
      dataDictionary,
      optionDataSource: {},
      pageData: pageData(this),
      form: {
        gdsMtno: '',
        gdecd: '',
        gdsNm: '',
        brandName: '',
        gdsSpcfModelDesc: '',
        ieflag: '',
        chkStatus: '',
        reviewrStatus: '',
        chkType: ''
      },
      rowData: {},
      selectionRows: [],
      total: [],
      indexFlag: true,
      declFlag: false,
      operationFlag: false,
      batchOperationFlag: false,
      preClassifyStatus: '1', // 状态 1 新增 2 修改 3 要素补充
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100],
      },
      loadingFlag: false,
      visibleDialogImport: false,
      importUploadAction: api.preClassifyImport(),
      dialogReviewSettingVisible: false,
      readOnly: false,
      detailAction: 'view', // add, view, edit
      queryParams: { oid: '', viewEditFlag: '' },
      visibleDialogProcess: false,
    }
  },
  computed: {
    extraFormParam () {
      return Object.assign({}, this.form, {
        menuType: { list: '1', elementsAdded: '2', check: '3' }[this.auth],
      })
    },
    extraBtns () {
      const extraBtnArr = [
        {
          key: 'FactorSupplyDoc',
          label: '附件信息',
          type: 'primary',
        },
        /* {
          key: 'Review',
          label: '复核',
          type: 'primary',
          icon: 'el-icon-s-check',
        },
        {
          key: 'BackReview',
          label: '退复核',
          type: 'primary',
          icon: 'el-icon-back',
        }, */
      ]
      if (this.queryParams.viewEditFlag === 'edit' || !this.queryParams.oid) {
        return this.pageData.extraGroup
      } else if (this.queryParams.oid) {
        return extraBtnArr
      }
      return []
    },
  },
  watch: {
    '$route' ({ name, query }) {
      const params = Object.assign({}, this.queryParams, query, { oid: query.id })
      if (name === this.$options.name && !objectEquals(this.queryParams, params)) {
        this.queryParams = params
        this.getData()
      }
    },
  },
  mounted () {
    // 从首页-待办事项-编辑按钮跳转进来，首次创建该组件时从route.query中获取参数
    this.queryParams = Object.assign(this.queryParams, {
      oid: this.$route.query.id,
      ...this.$route.query,
    })
    // 单据状态，需要后台获取下拉选数据
    this.fetchDicData('chkType', 'CHK_TYPE')

    this.$nextTick(_ => {
      this.getData()
    })
    var _this = this
    window.onresize = function () {
      _this.$refs.tableCard.doLayout()
    }
  },

  methods: {
    fetchData: api.getList,
    // deleteList: api.preClassifyDelete,

    deleteList (oid, rows) {
      let flag = true
      if (rows) {
        for (let i = 0; i < rows.length; i++) {
          if (rows[i].reviewrStatus && rows[i].reviewrStatus !== '0' && rows[i].reviewrStatus !== '3') {
            flag = false
            break
          }
        }
      }
      if (flag) {
        return api.preClassifyDelete(oid)
      } else {
        // this.$message.error('已提转复核数据不能删除！')
        return new Promise((resolve, reject) => {
          reject(new Error('已提转复核数据不能删除！'))
        })
      }
    },

    getData () {
      this.$refs.tableCard.query()
      this.$refs.xCollapseCard1 && this.$refs.xCollapseCard1.close()
    },

    refresh () {
      this.$refs.tableCard.refresh()
    },

    resetForm () {
      this.$refs.form.resetFields()
    },

    handleToolBtnClick (key, btn, data) {
      this['hand' + key](data, btn)
    },

    handleCurrentChange (row) {
      this.rowData = row
      this.readOnly = true
      this.detailAction = 'view'
      this.$refs.infoDetail.echoData(this.rowData)
      this.$refs.factorSupply.echoData(this.rowData.relationList)
    },

    handAdd () {
      this.preClassifyStatus = '1'
      this.readOnly = false
      this.detailAction = 'add'
      this.$refs.xCollapseCard2.open()
      this.$refs.infoDetail.initAdd()
      this.$refs.factorSupply.getSetting()
    },

    handUpdate () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      if (this.rowData.chkStatus === '7') {
        this.$message.warning('已归类完成,不能修改')
        return
      }
      this.readOnly = false
      this.detailAction = 'edit'
      this.$refs.xCollapseCard2.open()
      this.$refs.infoDetail.echoData(this.rowData)
      this.$refs.factorSupply.echoData(this.rowData.relationList)
    },

    handCancelSave () {
      this.handleCurrentChange(this.rowData)
    },

    handSave () {
      let params = {}
      this.$refs.infoDetail.handleSave().then(res => {
        params = Object.assign({}, res)
        return this.$refs.factorSupply.save()
      }).then(list => {
        params.relationList = list
        this.loadingFlag = true
        return api.preClassifySave(params)
      }).then(res => {
        this.$message.success('成功')
        this.loadingFlag = false
        this.getData()
        this.handAdd()
      }).finally(() => {
        this.loadingFlag = false
      })
    },

    // 导入
    handImport () {
      this.visibleDialogImport = true
    },

    // 导出
    handExport (data, btn) {
      btn.loading = true
      api.preClassifyExport(this.extraFormParam).finally(() => {
        btn.loading = false
      })
    },

    handChange () {
      this.preClassifyStatus = '2'
      this.$nextTick(_ => {
        this.declFlag = true
      })
    },

    handFactorSupply () {
      if (this.rowData.chkStatus === '2') {
        this.indexFlag = false
        this.operationFlag = true
        this.$nextTick(_ => {
          this.$refs.operation.echoData(this.rowData, 'edit')
        })
      } else {
        this.$message.warning('请选择要素补充状态的数据！')
      }
    },

    handPreClassification () {
      // let keys = Object.keys(this.rowData)
      // if (keys.length < 1) {
      //   this.$message.warning('请点选一条数据')
      //   return
      // }
      // this.indexFlag = false
      // this.operationFlag = true
      // if (this.rowData.chkStatus === '4' || this.rowData.chkStatus === '5' || this.rowData.chkStatus === '6') {
      //   this.$nextTick(_ => {
      //     this.$refs.operation.echoData(this.rowData, 'edit')
      //   })
      // } else {
      //   this.$nextTick(_ => {
      //     this.$refs.operation.echoData(this.rowData, 'view')
      //   })
      // }

      const selectionRows = this.selectionRows
      if (selectionRows.length === 0) {
        this.$message.warning('请选择预归类商品')
        return
      }
      if (selectionRows.length >= 2) {
        this.$message.warning('请选择一条数据进行预归类')
        return
      }
      this.indexFlag = false
      this.operationFlag = true
      const rowData = selectionRows[0]
      if (rowData.chkStatus === '4' || rowData.chkStatus === '5' || rowData.chkStatus === '6') {
        this.$nextTick(_ => {
          this.$refs.operation.echoData(rowData, 'edit')
        })
      } else {
        this.$nextTick(_ => {
          this.$refs.operation.echoData(rowData, 'view')
        })
      }
    },
    handBatchPreClassification () {
      const selectionRows = this.selectionRows
      if (selectionRows.length === 0) {
        this.$message.warning('请选择预归类商品')
        return
      }
      if (!selectionRows.every(item => item.chkType === '1')) {
        this.$message.warning('请选择单据状态为新增的商品进行预归类！')
        return
      }
      console.log('handBatchPreClassification', this.selectionRows)
      this.indexFlag = false
      this.batchOperationFlag = true
      this.$nextTick(_ => {
        this.$refs.batchOperation.echoData(selectionRows)
      })
    },
    handPreClassReview () {
      let row = this.$refs.tableCard.getCurrentRow()
      if (!row) {
        this.$message.warning('请点选一条数据')
        return
      }
      this.visibleDialogProcess = true
    },
    handCopy () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      this.$confirm('确认复制这条数据?', '复制', { type: 'warning' }).then(_ => {
        return api.preClassifyCopy({ oid: this.rowData.oid })
      }).then(res => {
        this.$message.success(res.message)
        this.getData()
      }).catch(_ => {
      })
    },

    selectionChange (rows) {
      this.selectionRows = rows
    },

    unique (arr) {
      return Array.from(new Set(arr))
    },

    toggleFactor (arr, factorStatus) {
      this.declFlag = false
      this.indexFlag = true
      this.$nextTick(_ => {
        this.factorStatus = factorStatus
        this.$refs.factorSupply.toggleFactors(arr)
      })
    },

    back (flag) {
      this.declFlag = false
      this.operationFlag = false
      this.batchOperationFlag = false
      this.indexFlag = true
      this.$nextTick(_ => {
        this.$refs.tableCard.refresh()
        this.$refs.tableCard.doLayout()
      })
    },

    // 提转复核
    handReviewStart () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      if (!(this.rowData.gdecd && this.rowData.normGdsSpcfModelDesc)) {
        this.$message.warning('【商品编码】,【规范申报】不能为空')
        return
      }
      if (this.rowData.reviewrStatus && this.rowData.reviewrStatus !== '0' && this.rowData.reviewrStatus !== '3') {
        this.$message.warning('已提转复核')
        return
      }

      this.$refs.infoDetail.handleSave().then(res => {
        this.dialogReviewSettingVisible = true
      }).catch(() => {
        this.$message.warning('请填写必填字段！')
      })
    },

    handReview () {
      this.$refs.reviewOperation.openDialogReview('1')
    },

    handBackReview () {
      this.$refs.reviewOperation.openDialogReview('2')
    },

    // 保存提转复核
    handleReviewSettingSave (row, done) {
      const currentRow = this.rowData
      console.log(this.rowData)
      referralReview({
        billNo: currentRow.realSeqNo, // 业务单编号
        billOid: currentRow.oid, // 业务单OID
        decDate: currentRow.createTime, // 录入日期
        decName: currentRow.createBy, // 申请人名称
        decUserid: currentRow.createBy, // 申请人ID
        parentoid: row.parentoid, // 流程oid
        reviewrType: '9', // 复核类型
        nodeOid: row.nodeOid,
        reviewrId: row.reviewrId,
        reviewrLevel: row.reviewrLevel,
      }).then(() => {
        done()
        this.$message.success('提转复核成功!')
        this.refresh()
      }).catch(() => {
        done(true)
      })
    },

    handleImportDone () {
      this.getData()
    },

    handFactorSupplyDoc () {
      this.$refs.dialogFactorSupplyDoc.open(this.rowData)
    },
    // 发送后台请求获取指定下拉选数据
    fetchDicData (arrName, dictValue) {
      commonApi.getDictionary(dictValue).then(res => {
        this.dataDictionary[arrName] = res.data[dictValue]
      })
    },
  },
  activated () {
    this.$refs.tableCard.refresh()
  }
}
</script>
<style lang="scss" scoped>
::v-deep {
  .el-table th.gutter {
    display: table-cell !important;
  }
}

.extraBtn-span {
  display: inline-block;
}

.extraBtn-span + .extraBtn-span {
  margin-left: 10px;
}

.tight-box-card .el-card__body {
  padding: 0;
}

.total-box {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  border-top: 1px solid #ddd;
}

.total-title {
  flex: 0 0 100%;
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
  margin-bottom: 5px;
}

.total-item {
  flex: 0 0 33.33%;
  font-size: 14px;
  margin-bottom: 20px;

  & > div {
    padding-left: 20px;

    span {
      margin-right: 20px;
    }
  }
}

.total-top {
  i {
    font-style: normal;
    font-weight: 600;
    color: #cb4450;
  }
}

.total-bottom {
  i {
    font-style: normal;
    font-weight: 550;
    color: #2573a7;
  }
}
</style>
