<template>
  <the-page :key="pageDetailKey">
    <template #toolbar v-if="!isReviewViewDocs">
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="$router.replace($route.path)"
      >返回
      </el-button>
      <template>
        <el-button
          v-if="!isReadonly && activeTabName === 'head'"
          type="primary"
          size="mini"
          icon="el-icon-save"
          :loading="loadingSave"
          @click="handleSave"
        >暂存
        </el-button>
        <el-button
          v-if="!isReadonly && params.id"
          type="primary"
          size="mini"
          @click="dialogReviewVisible=true"
        >提转复核
        </el-button>
      </template>
    </template>
    <el-tabs
      v-model="activeTabName"
      type="border-card"
      :before-leave="handleBeforeLeave"
    >
      <el-tab-pane name="head" label="基本信息">
        <base-info
          ref="baseInfo"
          :params="params"
          :readonly="isReadonly"
          @updated="v => { headInfo = v } "
        />
      </el-tab-pane>
      <el-tab-pane name="edoc" label="随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'edoc'"
          :params="{dataNo: headInfo.dataNo, bizType: '4'}"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="dialogReviewVisible"
      :params="headInfo"
      reviewrType="15"
      @success="refresh()"
    />
    <!-- 复核、退复核 -->
    <review-operation
      ref="reviewOperation"
      :billOid="headInfo.oid"
      :dialogReviewTitle="dialogReviewTitle"
      @getData="refresh()"
    />
  </the-page>
</template>

<script>
import pageDetailMixin from '@/mixins/pageDetailMixin'
import EdocList from '@/views/zcJms/components/EdocList'
import BaseInfo from './components/BaseInfo'
import DialogReview from '@/views/zcJms/components/DialogReview'
import ReviewOperation from '@/views/sas/reviewMan/components/ReviewOperation'

export default {
  name: 'GdsSupervisionRemoveDetail',
  components: {
    EdocList,
    DialogReview,
    ReviewOperation,
    BaseInfo
  },
  mixins: [pageDetailMixin],

  data () {
    return {
      dialogReviewVisible: false,
      loadingSave: false,
      activeTabName: 'head',
      dialogReviewTitle: '', // 1-复核, 2-退复核
      headInfo: {}
    }
  },

  computed: {
    params () {
      return Object.assign({
        id: '',
        action: 'add' // add, edit, view
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
    },
    isDisabledReview () {
      return this.headInfo.checkPersonId !== this.$store.getters.name || this.headInfo.checkStatus === '5' || !this.headInfo.checkStatus
    },
    // 是否为单证资料查看
    isReviewViewDocs () {
      return this.$route.query._isReviewViewDocs === 'true'
    },
  },

  methods: {
    handleBeforeLeave (activeName, oldActiveName) {
    },
    handleSave () {
      this.loadingSave = true
      this.$refs.baseInfo.save().then(res => {
        if (res.data) {
          this.refresh(res.data.oid)
        }
      }).finally(() => {
        this.loadingSave = false
      })
    },
    handleReview (type = '1') {
      this.dialogReviewTitle = type
      this.$refs.reviewOperation.openDialogReview(this.dialogReviewTitle)
    },
  }
}
</script>
