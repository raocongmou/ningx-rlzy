<template>
  <el-dialog
    title="详情"
    append-to-body
    width="960px"
    center
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :visible.sync="dialogVisible"
  >
    <el-row style="padding-bottom: 20px;">
      <el-button
        size="small"
        icon="el-icon-back"
        @click="dialogVisible=false"
      >返回
      </el-button>
      <el-button
        v-if="!isReadonly"
        type="primary"
        size="small"
        icon="el-icon-save"
        @click="handleSave"
      >保存
      </el-button>
    </el-row>
    <info-detail
      v-if="dialogVisible===true"
      ref="infoDetail"
      :params="detailParams"
      :readonly="isReadonly"
      @refreshTable="handleRefresh"
    ></info-detail>
  </el-dialog>
</template>
<script>
import dialogMixin from '@/mixins/dialogMixin'
import infoDetail from './infoDetail'

export default {
  components: {
    infoDetail
  },
  mixins: [dialogMixin],
  props: {
    action: {
      type: String,
      default: 'add' // add, edit, view
    },
    params: {
      type: Object,
      default: () => ({
        oid: '',
        seqNo: '' // action === add 时必须有
      })
    }
  },
  data () {
    return {
      loading: false,
      src: ''
    }
  },
  computed: {
    detailParams () {
      return this.action === 'add'
        ? { seqNo: this.params.seqNo }
        : { oid: this.params.oid }
    },
    isReadonly () {
      return this.action === 'view'
    }
  },
  methods: {
    handleSave () {
      this.loadingSave = true
      this.$refs.infoDetail.handleSave().finally(() => {
        this.loadingSave = false
      })
    },
    handleRefresh () {
      this.dialogVisible = false
      this.$emit('success')
    }
  }
}
</script>
