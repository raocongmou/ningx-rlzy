<template>
  <the-page :key="pageDetailKey">
    <template #toolbar v-if="!isReviewViewDocs">
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="handleBack"
      >返回
      </el-button>
      <template>
        <el-button
          v-if="activeTabName === 'head' && params.action !== 'view'"
          type="primary"
          size="mini"
          icon="el-icon-save"
          :loading="loadingSave"
          @click="handleSave"
        >暂存
        </el-button>
        <el-button
          v-if="params.action !== 'view' && params.id && !isReviewDone"
          type="primary"
          size="mini"
          @click="visibleDialogReview = true"
        >提转复核
        </el-button>
        <el-button
          v-if="activeTabName === 'head' && isReadonly && isFillCusInfo"
          type="primary"
          size="mini"
          @click="visibleImportCusInfo = true"
        >导入海关信息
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
          :readonly="isReadonly"
          :params="params"
          @updated="v => { headInfo = v }"
        />
      </el-tab-pane>
      <el-tab-pane name="goods" label="货物信息" :disabled="!params.id">
        <goods-info
          v-if="activeTabName === 'goods'"
          :head-info="headInfo"
          :readonly="isReadonly"
        />
      </el-tab-pane>
      <el-tab-pane name="baEdoc" label="备案随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'baEdoc'"
          :params="{dataNo: headInfo.dataNo, bizType: '1'}"
          :readonly="isReadonly"
        />
      </el-tab-pane>
      <el-tab-pane name="mbEdoc" label="免表随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'mbEdoc'"
          :params="{dataNo: headInfo.mbDataNo, bizType: '2'}"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="visibleDialogReview"
      :params="headInfo"
      reviewrType="13"
      @success="refresh()"
    />

    <UploadDialog
      title="同步报关单信息"
      accept=".xls,.xlsx"
      :multiple="false"
      :visible.sync="visibleImportCusInfo"
      :data="{dataNo: headInfo.dataNo}"
      :uploadAction="uploadAction"
      @done="handleImportCusInfoDone"
    />
  </the-page>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import UploadDialog from '@/components/UploadDialog'
import EdocList from '@/views/zcJms/components/EdocList'
import DialogReview from '@/views/zcJms/components/DialogReview'
import BaseInfo from '../components/BaseInfo'
import GoodsInfo from '../components/GoodsInfo'
import pageDetailMixin from '@/mixins/pageDetailMixin'
import { getImportCusInfoUrl } from '@/api/crrc/zcJmsPrjbalist'

export default {
  name: 'PrjBaApplyDetail',
  components: {
    UploadDialog,
    EdocList,
    DialogReview,
    BaseInfo,
    GoodsInfo,
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      uploadAction: getImportCusInfoUrl(),
      visibleDialogReview: false,
      visibleImportCusInfo: false,
      loadingSave: false,
      activeTabName: 'head',
      headInfo: {
        oid: '',
      },
    }
  },
  computed: {
    params () {
      return objectFill({
        id: '',
        action: 'add', // add, edit, view
        fillCusInfo: false, // 是否显示导入海关信息操作
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view' || ['2', '3'].includes(this.headInfo.checkStatus)
    },
    isFillCusInfo () {
      return this.params.fillCusInfo
    },
    isReviewDone () {
      return this.headInfo.checkStatus === '3'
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
    handleImportCusInfoDone () {
      this.refresh(this.headInfo.oid)
    },
  },
}
</script>
