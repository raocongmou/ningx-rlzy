<template>
  <the-page :key="pageDetailKey">
    <template #toolbar>
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="handleBack"
      >返回
      </el-button>
      <template v-if="activeTabName === 'head'">
        <el-button
          v-if="!isReadonly || (isReadonly && isFillAction)"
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
          @click="visibleDialogReview = true"
        >提转复核
        </el-button>
      </template>
    </template>
    <el-tabs
      v-model="activeTabName"
      type="border-card"
      :before-leave="handleBeforeLeave"
    >
      <el-tab-pane name="head" label="申请单表头">
        <base-info
          ref="baseInfo"
          :readonly="isReadonly"
          :params="params"
          :is-fill-action="isFillAction"
          @updated="v => { headInfo = v }"
        />
      </el-tab-pane>
      <el-tab-pane name="goods" label="申请单明细" :disabled="!params.id">
        <goods-info
          v-if="activeTabName === 'goods'"
          :head-info="headInfo"
          :readonly="isReadonly"
        />
      </el-tab-pane>
      <el-tab-pane name="baEdoc" label="随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'baEdoc'"
          :params="{dataNo: headInfo.dataNo, bizType: '1'}"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="visibleDialogReview"
      :params="headInfo"
      reviewrType="19"
      @success="refresh()"
    />
  </the-page>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import DialogReview from '@/views/zcJms/components/DialogReview'
import BaseInfo from './components/BaseInfo'
import GoodsInfo from './components/GoodsInfo'
import EdocList from './components/EdocList'
// import EdocList from '@/views/zcAta/components/EdocList'
import pageDetailMixin from '@/mixins/pageDetailMixin'

export default {
  name: 'AtaApplyDetail',
  components: {
    EdocList,
    DialogReview,
    BaseInfo,
    GoodsInfo
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      visibleDialogReview: false,
      loadingSave: false,
      activeTabName: 'head',
      headInfo: {
        oid: ''
      }
    }
  },
  computed: {
    params () {
      return objectFill({
        id: '',
        action: 'add', // add, edit, view
        fillAction: false // 是否为“补填单证册号”操作
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
    },
    isFillAction () {
      return this.params.fillAction !== false
    }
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
    }
  }
}
</script>
