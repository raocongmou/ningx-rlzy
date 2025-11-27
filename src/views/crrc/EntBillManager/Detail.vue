<template>
  <the-page>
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
      >保存
      </el-button>
    </template>

    <el-card>
      <info-detail
        ref="infoDetail"
        :params="{oid: params.id, seqNo: params.seqNo}"
        :readonly="isReadonly"
        @refreshTable="handleRefresh"
      ></info-detail>
    </el-card>
  </the-page>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import ThePage from '@/components/ThePage'
import pageDetailMixin from '@/mixins/pageDetailMixin'
import infoDetail from './component/infoDetail'

export default {
  name: 'EntBillManagerDetail',
  components: {
    ThePage,
    infoDetail
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      loadingSave: false,
    }
  },
  computed: {
    params () {
      return objectFill({
        id: '',
        action: 'add', // add, edit, view
        seqNo: '' // action === add 时必须有
      }, (this.bookRoute || this.$route).query)
    },
    isReadonly () {
      return this.params.action === 'view'
    }
  },
  methods: {
    handleSave () {
      this.loadingSave = true
      this.$refs.infoDetail.handleSave().finally(() => {
        this.loadingSave = false
      })
    },
    handleRefresh (data) {
      this.refresh(data.oid)
    }
  }
}
</script>
