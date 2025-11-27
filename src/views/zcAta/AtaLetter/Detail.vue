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
          @click="visibleDialogReview = true"
        >提转复核
        </el-button>
        <el-button
          v-if="params.fillAction"
          type="primary"
          size="mini"
          @click="visibleImportFillInfo = true"
        >导入后续信息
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
      <el-tab-pane name="baEdoc" label="随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'baEdoc'"
          :params="{dataNo: headInfo.dataNo, bizType: '2'}"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="visibleDialogReview"
      :params="headInfo"
      reviewrType="20"
      @success="refresh()"
    />

    <!-- 导入后续信息 -->
    <UploadDialog
      title="导入后续信息"
      accept=".xls,.xlsx"
      :multiple="false"
      :visible.sync="visibleImportFillInfo"
      :data="{dataNo: headInfo.dataNo}"
      :uploadAction="uploadAction"
      @done="handleImportFillInfoDone"
    />
  </the-page>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import UploadDialog from '@/components/UploadDialog'
import EdocList from '@/views/zcAta/components/EdocList'
import DialogReview from '@/views/zcJms/components/DialogReview'
import BaseInfo from './components/BaseInfo'
import pageDetailMixin from '@/mixins/pageDetailMixin'

export default {
  name: 'AtaLetterDetail',
  components: {
    UploadDialog,
    EdocList,
    DialogReview,
    BaseInfo
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      visibleImportFillInfo: false,
      visibleDialogReview: false,
      loadingSave: false,
      activeTabName: 'head',
      uploadAction: '',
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
        fillAction: false // 是否为“补填后续信息”操作
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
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
    },
    handleImportFillInfoDone () {
      this.refresh(this.headInfo.oid)
    }
  }
}
</script>
