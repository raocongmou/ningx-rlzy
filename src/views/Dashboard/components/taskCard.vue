<template>
  <div>
    <div class="card-header no-border" style="height: 28px">
      <span class="left-span">
        <i class="daiban" />
        <span>待办事项</span>
      </span>
      <div style="float: right">
        <mini-pagination
          v-model="paginationData"
          :total="paginationTotal"
          @change="handleRefreshTask"
        />
      </div>
    </div>

    <div class="card-body" style="padding-top: 12px">
      <table-card
        ref="tableCard"
        class="card-box-inner-box"
        stripe
        tight
        no-pagination
        no-auto-load
        size="default"
        height="240px"
        min-height="180px"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        rowKey="rownum"
        :defaultCkFirstItem="false"
        :columns="columns"
        :extraParam="form"
        :getList="fetchData"
        :actionColumns="actionColumns"
        @action="handleActions">
      </table-card>
    </div>
  </div>
</template>
<script>
import { getTaskList } from '@/api/homepage'
import { fileAudit } from "@/api/hr/hrEmployeeScheduleController";
import MiniPagination from './MiniPagination'
import { mapGetters } from 'vuex'

export default {
  name: 'taskCard',
  components: {
    MiniPagination
  },
  data () {
    return {
      paginationTotal: 0,
      paginationData: {
        pageNum: 1,
        pageSize: 20
      },
      form: {
        userId: '',
      },
      columns: [
        { prop: 'docTitle', label: '文件名', minWidth: '0px' },
        { prop: 'fileCount', label: '份数', minWidth: '0px' },
      ],
      actionColumns: [
        { key: 'Edit', label: '查看' },
      ]
    }
  },
  computed: {
    ...mapGetters([
      'userInfo',
    ]),
  },
  created() {
    this.form.userId =  this.userInfo.userId
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated() {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.query()
    }
  },
  methods: {
    fetchData: getTaskList,
    getData() {
      this.$refs.tableCard.query();
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    // 待办事项点编辑
    handleEdit (row) {
      // if (row.chkStatus.indexOf('待复核') !== -1) {
      //   // 跳转到'单证复核'页面
      //   let query = { oid: row.oid }
      //   if (row.orderType.indexOf('报关申请单') !== -1) {
      //     query = { billOid: row.oid }
      //   }
      //   this.$router.push({
      //     path: '/sas/reviewMan/reviewFlow',
      //     query: query
      //   })
      //   return
      // }
      if (row.docType === 'employeeSchedule') {
        this.$router.push({
          path: '/assessment/employeeSchedule',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'employeeAssessment') {
        this.$router.push({
          path: '/assessment/employeeAssessment',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'employeeAssessmentVoucher') {
        this.$router.push({
          path: '/assessment/deptAssessment',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'assessmentAppeal') {
        this.$router.push({
          path: '/assessment/assessmentAppeal',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'gzd') {
        this.$router.push({
          path: '/assessment/gzVoucher',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'gzd1') {
        this.$router.push({
          path: '/assessment/gzVoucher',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'bonusDistribution') {
        this.$router.push({
          path: '/assessment/bonusDistribution',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'annualAssessment') {
        this.$router.push({
          path: '/annualAssessment/annualAssessment1',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'assessmentEmployee') {
        this.$router.push({
          path: '/annualAssessment/hr360AssessmentEmployee',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'annualAssessmentVoucher') {
        this.$router.push({
          path: '/annualAssessment/annualAssessmentVoucher',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'annualAssessmentDistribution') {
        this.$router.push({
          path: '/annualAssessment/AnnualAssessmentDistribution',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.docType === 'd360Assessment') {
        this.$router.push({
          path: '/annualAssessment/hr360Assessment',
          query: { ownerId: this.userInfo.userId }
        })
        return
      }
      if (row.orderType.indexOf('口报关单') !== -1) {
        // reviewrStatus(复核状态) = 1:待复核（不可编辑,不可申报）, 2:已复核（不可编辑,可以申报）, 3:退复核（可编辑,不可申报）, 4:已申报（不可编辑,不可申报）
        this.$router.push({
          path: '/entry/EntryInfo',
          query: {
            seqNo: row.seqNo,
            ieFlag: row.ieFlag,
            chkStatus: row.chkStatus,
            uploadable: !['1', '3', '4'].includes(row.reviewrStatus),
            readonly: ['1', '2', '4'].includes(row.reviewrStatus) || ['1', '2'].includes(row.approveType) || row.agentCode !== this.$store.getters.userInfo.inputCopNo,
            approve: (row.tradeCode === this.$store.getters.userInfo.inputCopNo && ['1'].includes(row.approveType)) && (row.agentCode !== this.$store.getters.userInfo.inputCopNo)
          }
        })
      } else if (row.orderType.indexOf('预归类') !== -1) {
        if (row.chkStatus.indexOf('新增') !== -1 || row.chkStatus.indexOf('归类待确认') !== -1 ||
          row.chkStatus.indexOf('校对通过') !== -1 || row.chkStatus.indexOf('校对不通过') !== -1 ||
          row.chkStatus.indexOf('退复核') !== -1) {
          // 跳转到'商品预归类'页面
          this.$router.push({
            path: '/crrc/pre-classify',
            query: { oid: row.oid, viewEditFlag: 'edit' }
          })
        } else if (row.chkStatus.indexOf('要素补充') !== -1) {
          // 跳转到'申报要素补充'页面
          this.$router.push({
            path: '/crrc/PreClassifyElementsAdded',
            query: { oid: row.oid, viewEditFlag: 'edit' }
          })
        } else if (row.chkStatus.indexOf('校对申请') !== -1) {
          // 跳转到'预归类校对'页面
          this.$router.push({
            path: '/crrc/PreClassifyCheck',
            query: { oid: row.oid, viewEditFlag: 'edit' }
          })
        }
      } else if (row.orderType.indexOf('报关申请单') !== -1) {
        let path = row.ieFlag === 'I' ? 'copdecdclin' : 'copdecdclOut'
        this.$router.push({
          path: `/zc/${path}/list`,
          query: { seqNo: row.seqNo }
        })
      } else if (row.orderType.indexOf('口资料') !== -1) {
        // 根据getMenuKey来判断是accountBook/handBook，或根据supvModecd来判断是ems/npts，参考单证复核ReviewFlow\index.vue的逻辑
        let infoPath = 'gernalTrade/ems' + (row.ieFlag === 'I' ? 'Import' : 'Export')
        this.$router.push({
          path: `/crrc/${infoPath}`,
          query: { id: row.oid, seqNo: row.seqNo }
        })
      } else if (row.orderType.indexOf('口订单') !== -1) {
        let path = row.ieFlag === 'I' ? 'purchaseorder' : 'saleorder'
        this.$router.push({
          path: `/zc/${path}/list`,
          query: { soNo: row.seqNo }
        })
      }
    },
    // 执行审批
    handleAudit (row) {
      let id = row.id
      this.handleFileAudit(id)
    },
    // 提交审批
    async handleFileAudit(id) {
      const res = await fileAudit({id:id})
      this.getData()
    },
    // 刷新按钮
    handleRefreshTask (v) {
      this.$refs.tableCard.query(v).then(res => {
        this.paginationTotal = res.total
      })
    }
  }
}

</script>
