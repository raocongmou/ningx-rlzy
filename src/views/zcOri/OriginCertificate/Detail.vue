<template>
  <the-page :key="pageDetailKey">
    <template #toolbar>
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="handleBack"
      >返回
      </el-button>
      <el-button
        v-if="!isReadonly"
        type="primary"
        size="mini"
        icon="el-icon-save"
        :loading="loadingSave"
        @click="handleSave"
      >暂存
      </el-button>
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
          :head-info="{dataNo: headInfo.oid}"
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
  name: 'OriginCertificateDetail',
  components: {
    BaseInfo,
    GoodsInfo,
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      activeTabName: 'head',
      headInfo: {
        oid: '',
      },
      loadingSave: false,
    }
  },
  computed: {
    params () {
      return objectFill({
        id: '',
        action: 'add', // add, edit, view
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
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
