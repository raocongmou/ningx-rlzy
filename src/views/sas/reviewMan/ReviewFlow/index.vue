<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      border
      stripe
      no-auto-load
      :showSelection="false"
      size="small"
      :extraBtns="btnGroup"
      :form="oriData.form"
      :paginationParam="paginationParam"
      :extraParam="extraQueryParams"
      :columns="oriData.tableData.columns"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="480"
      :getList="fetchData"
    ></table-card>

    <dialog-review-process
      :visible.sync="visibleDialogProcess"
      :params="{billOid: (currentRow||{}).billOid}"
    />

    <review-operation
      ref="reviewOperation"
      :billOid="(currentRow||{}).billOid"
      :dialogReviewTitle="dialogReviewTitle"
      @getData="getData"
    />

    <div
      v-if="exportExcelloading"
      class="exportExcelloading"
      v-loading="exportExcelloading"
      element-loading-text="正在导出..."
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import { mapGetters } from 'vuex'
import { getMenuKey } from '@/utils/auth'
import * as api from '@/api/sas/reviewFlow'
import { viewSasDocHead } from '@/api/sas/docHead'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import DialogReviewProcess from './DialogReviewProcess'
import oriData from './data.js'
import ReviewOperation from '../components/ReviewOperation'

export default {
  name: 'ReviewFlow',
  components: {
    ThePage,
    TableCard,
    DialogReviewProcess,
    ReviewOperation,
  },
  data () {
    return {
      oriData: oriData(this),
      loading: false,
      nodeDialogReview: false,
      visibleDialogProcess: false,
      visibleDialogOperation: false,
      exportExcelloading: false,
      dialogReviewTitle: '1',
      paginationParam: {
        'pageSize': 20,
      },
      btnGroup: [
        {
          key: 'Review',
          label: '复核',
          type: 'primary',
          loading: false,
          disabled: ({ currentRow }) => {
            return currentRow === null || currentRow.reviewrId !== this.userName || currentRow.reviewrStatus === 5
          },
        },
        {
          key: 'RetreatReview',
          label: '退复核',
          type: 'primary',
          loading: false,
          disabled: ({ currentRow }) => {
            return currentRow === null || currentRow.reviewrStatus === 5
          },
        },
        {
          key: 'ViewDocs',
          label: '单证资料',
          type: 'primary',
          disabled: ({ currentRow }) => {
            return !currentRow
          },
        },
        {
          key: 'ViewProcess',
          label: '查看复核过程',
          type: 'primary',
          disabled: ({ currentRow }) => {
            return !currentRow
          },
        },
        {
          key: 'Export',
          label: '导出Excel',
          type: 'primary',
          disabled: ({ currentRow }) => {
            return !currentRow
          },
        },
      ],
      currentRow: null,
      extraQueryParams: { oid: '' },
    }
  },
  computed: {
    ...mapGetters({
      'userName': 'name',
      'userRealName': 'realName',
    }),
  },
  watch: {
    '$route' () {
      if (this.$route.query.oid && this.extraQueryParams.oid !== this.$route.query.oid) {
        this.extraQueryParams = Object.assign(this.extraQueryParams, this.$route.query)
        this.getData()
      }
    },
  },
  methods: {
    fetchData: api.getList,
    getData () {
      this.$refs.tableCard.query()
    },
    refresh () {
      this.$refs.tableCard.refresh()
    },
    getSelectedIds (prop = 'oid') {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard.getSelectedRows() || []).map(el => el[prop])
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    handleRowClick (row, event, column) {
      this.currentRow = row
    },
    handleChangeBefore (row, next, oldRow) {
      next()
    },
    handleReview () {
      this.dialogReviewTitle = '1'
      this.$refs.reviewOperation.openDialogReview(this.dialogReviewTitle)
    },
    handleExport () {
      const params = this.$refs.tableCard.searchParam
      this.exportExcelloading = true
      api.exportTenExcel(params).then(res => {
        this.$message.success('导出成功')
        this.exportExcelloading = false
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    handleRetreatReview (btn) {
      const row = this.currentRow
      if (['10', '11'].includes(row.reviewrType + '') && ['2'].includes(row.reviewrStatus + '')) {
        this.$message.warning('已提交关务不能退审！')
      } else {
        this.$refs.reviewOperation.openDialogReview('2')
      }
    },
    handleViewDocs () {
      const row = this.currentRow
      const toReviewViewDocs = (data) => {
        data.query._billOid = row.billOid
        data.query._isReviewViewDocs = 'true'
        data.query._path = data.path
        data.path = '/sas/reviewMan/ReviewViewDocs'
        this.$router.push(data)
      }

      if (['1', '3'].includes(row.reviewrType + '')) {
        toReviewViewDocs({
          path: '/inv/invPage',
          query: {
            id: row.billOid,
            isSinglePage: true,
            seqNo: row.billNo || '',
            invTab: 'invTab',
            optype: row.isNode === '1' ? 'edit' : 'view',
          },
        })
      } else if (['5', '6'].includes(row.reviewrType + '')) {
        viewSasDocHead(row.billOid).then(res => {
          if (res.data) {
            let infoPath = ''
            let pathKey1 = getMenuKey() === 'BLS-NEMS' ? 'accountBook' : 'handBook'
            let pathKey2 = row.reviewrType === '5' ? 'importGoods' : 'exportGoods'
            infoPath = `${pathKey1}/${pathKey2}`
            if (pathKey1 === 'handBook') {
              infoPath += 'Zc'
            }
            if (['0110', '2600', '3010', '3339', '1300', '4561'].includes(res.data.supvModecd)) {
              pathKey1 = getMenuKey() === 'BLS-NEMS' ? 'ems' : 'npts'
              pathKey2 = row.reviewrType === '5' ? 'Import' : 'Export'
              infoPath = `gernalTrade/${pathKey1}${pathKey2}`
            }
            console.log(`/${pathKey1}/${pathKey2}`)
            // 需求：如果单证复核进入进出口资料时，点击'单证资料'时只能为view模式 2020-12-17
            let editViewFlag = row.isNode === '1' ? 'edit' : 'view'
            if (row.reviewrTypeNm.indexOf('口资料') !== -1) {
              editViewFlag = 'view'
            }
            toReviewViewDocs({
              path: `/crrc/${infoPath}`,
              query: {
                id: row.billOid,
                // docType: row.isNode === '1' ? 'edit' : 'view',
                docType: editViewFlag,
                seqNo: res.data.seqNo,
                decDocNo: row.billNo,
                infoVisible: true,
                activeTabName: row.isNode === '1' ? 'message' : '',
                checkType: '3',
                isReviewEdit: row.isNode === '1' ? '1' : '',
              },
            })
          }
        })
      } else if (['2', '4'].includes(row.reviewrType + '')) {
        toReviewViewDocs({
          path: '/entry/EntryInfo',
          query: {
            seqNo: row.billNo,
            readonly: row.isNode !== '1',
          },
        })
      } else if (['8'].includes(row.reviewrType + '')) {
      } else if (['9'].includes(row.reviewrType + '')) {
        toReviewViewDocs({
          path: '/crrc/pre-classify',
          query: {
            id: row.billOid,
          },
        })
      } else if (['10', '11', '12', '22'].includes(row.reviewrType + '')) {
        const path = {
          '10': '/zc/zcPage', // 进口报关申请单
          '11': '/zc/zcOPage', // 出口报关申请单

          '12': '/zhongche/feeApply/edit', // 货代费用申请单{id}
          '22': '/zhongche/feePrice/edit', // 价格单{id}
        }[row.reviewrType + '']
        toReviewViewDocs({
          path,
          query: {
            id: row.billOid,
            seqNo: row.billNo,
            optype: 'view',
            ly: 'vue',
          },
        })
      } else if (['13', '14', '15', '16', '19', '20', '21'].includes(row.reviewrType + '')) {
        const path = {
          '13': '/zcJms/PrjBaApply', // 减免税项目申请
          '14': '/zcJms/GdsSupervision', // 减免税货物异地监管
          '15': '/zcJms/GdsSupervisionRemove', // 减免税货物解除监管
          '16': '/zcJms/PrjNb', // 减免税货物年报上报
          // ATA单证册管理
          '19': '/zcAta/AtaApply', // 出境单证册申请表申请
          '20': '/zcAta/AtaLetter', // 出境单证册保函开具申请
          '21': '/zcAta/AtaCome', // 进境单证册备案申请
        }[row.reviewrType + '']
        toReviewViewDocs({
          path,
          query: {
            id: row.billOid,
            _page: 'Detail',
            action: 'view',
          },
        })
      } else {
        this.$message.warning('未支持该复核类型的单据')
      }
    },
    handleViewProcess () {
      this.visibleDialogProcess = true
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](btn)
    },
  },
  mounted () {
    this.$refs.tableCard.setFormData({
      reviewrName: this.userRealName || this.userName,
      // decDate: [dateFormat(new Date(), 'yyyy-MM') + '-01', dateFormat(new Date())]
    })
    // 从首页-待办事项-编辑按钮跳转进来，首次创建该组件时从route.query中获取参数
    this.extraQueryParams = Object.assign(this.extraQueryParams, this.$route.query)
    this.getData()
  },
  activated () {
    if (this.$route.meta.isUseCache) {
      this.refresh()
      this.$route.meta.isUseCache = false
    }
  },
}
</script>
