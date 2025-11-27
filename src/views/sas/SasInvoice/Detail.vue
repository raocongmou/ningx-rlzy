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
          v-if="!isReadonly"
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
        >申请
        </el-button>
      </template>
    </template>
    <el-tabs
      v-model="activeTabName"
      type="border-card"
      :before-leave="handleBeforeLeave"
    >
      <el-tab-pane name="head" label="表头信息">
        <base-info
          ref="baseInfo"
          :readonly="isReadonly"
          :params="params"
          :is-fill-action="isFillAction"
          @updated="v => { headInfo = v }"
        />
      </el-tab-pane>
      <el-tab-pane name="goods" label="表体信息" :disabled="!params.id">
        <goods-info
          v-if="activeTabName === 'goods'"
          :head-info="headInfo"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>

  </the-page>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import BaseInfo from './components/BaseInfo'
import GoodsInfo from './components/GoodsInfo'
import pageDetailMixin from '@/mixins/pageDetailMixin'

export default {
  name: 'SasInvoiceDetail',
  components: {
    BaseInfo,
    GoodsInfo,
  },
  mixins: [pageDetailMixin],
  data () {
    return {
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
        fillAction: false, // 是否为“补填进境日期”操作
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
    },
    isFillAction () {
      return this.params.fillAction !== false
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
  },
}
</script>
