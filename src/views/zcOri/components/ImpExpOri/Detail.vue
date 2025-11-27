<template>
  <the-page :key="pageDetailKey">
    <template #toolbar>
      <el-button
        size="mini"
        icon="el-icon-back"
        @click="back(true)"
      >返回
      </el-button>
      <template v-if="!isReadonly">
        <el-button
          type="primary"
          size="mini"
          icon="el-icon-save"
          :loading="loadingSave"
          @click="handleSave"
        >暂存
        </el-button>
        <el-button
          type="primary"
          size="mini"
          icon="el-icon-save"
          :loading="loadingSubmit"
          @click="handleSubmit"
        >提交
        </el-button>
      </template>
    </template>
    <el-tabs
      v-model="activeTabName"
      type="border-card"
      :before-leave="handleBeforeLeave"
    >
      <el-tab-pane name="head" label="基本信息">
        <!-- 基本信息-->
        <base-info
          ref="baseInfo"
          :params="params"
          :readonly="isReadonly"
          @updated="v => { headInfo = v } "
        />
        <!-- 添加原产地-->
        <ori-country-info
          v-if="activeTabName === 'head' && headInfo && headInfo.dataNo"
          :headInfo="{dataNo: headInfo.dataNo }"
          :readonly="isReadonly"
        />
      </el-tab-pane>
      <el-tab-pane name="edoc" label="随附单据" :disabled="!params.id">
        <edoc-list
          v-if="activeTabName === 'edoc'"
          :params="{dataNo: headInfo.dataNo }"
          :readonly="isReadonly"
        />
      </el-tab-pane>
    </el-tabs>
  </the-page>
</template>

<script>
import pageDetailMixin from '@/mixins/pageDetailMixin'
import EdocList from '@/views/zcOri/components/EdocList'
import BaseInfo from './components/BaseInfo'
import OriCountryInfo from './components/OriCountryInfo'

export default {
  name: 'ImpExpOriDetail',
  components: {
    EdocList,
    BaseInfo,
    OriCountryInfo,
  },

  mixins: [pageDetailMixin],

  data () {
    return {
      loadingSave: false,
      loadingSubmit: false,
      activeTabName: 'head',
      headInfo: {},
    }
  },

  computed: {
    params () {
      return Object.assign({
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
          this.headInfo = {}
          this.$message.success('暂存成功！')
          this.refresh(res.data.oid)
        }
      }).finally(() => {
        this.loadingSave = false
      })
    },
    handleSubmit () {
      this.loadingSubmit = true
      this.$refs.baseInfo.submit().then(res => {
        if (res.data) {
          this.headInfo = {}
          this.$message.success('提交成功！')
          this.refresh({ id: res.data.oid, action: 'view' })
        }
      }).finally(() => {
        this.loadingSubmit = false
      })
    },
  },
}
</script>
