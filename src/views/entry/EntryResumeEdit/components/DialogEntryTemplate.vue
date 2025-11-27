<template>
  <el-dialog width="1200px"
             title="模板引入"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @open="handleOpen">
    <div v-loading="loading">
      <el-select v-model="currentTempl" placeholder="请选择模板">
        <el-option
          v-for="item in listD"
          :key="item.oid"
          :label="item.tmplTitle"
          :value="item.oid">
        </el-option>
      </el-select>
      <entry-head-template :data="infoD"></entry-head-template>
    </div>
    <div slot="footer" class="dialog-footer text-center">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleSave" :disabled="!currentTempl" :loading="loadingSave">引入</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { entrytmplList, entrytmplImport } from '@/api/entry/entryQuery'
import EntryHeadTemplate from './EntryHeadTemplate'
import '@/styles/prints.scss'

export default {
  name: 'DialogEntryTemplate',
  components: {
    EntryHeadTemplate,
  },
  props: {
    visible: Boolean,
    queryParams: Object,
  },
  data () {
    return {
      listD: [],
      loading: false,
      loadingSave: false,
      currentTempl: '',
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
    infoD () {
      let entryHead = {}
      if (this.listD.length > 0) {
        entryHead = this.listD.find(el => {
          return el.oid === this.currentTempl
        })
      }
      return { entryHead }
    },
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    // 保存
    handleSave () {
      this.loadingSave = true
      entrytmplImport({
        id: this.currentTempl,
        seqNo: ['S', 1].includes(this.chkStatus) ? this.queryParams.seqNo : '',
        ieFlag: this.queryParams.ieFlag,
      }).then(res => {
        this.$message.success('引入成功！')
        this.loadingSave = false
        this.dialogVisible = false
        this.$emit('success', res)
      }).catch(e => {
        this.loadingSave = false
      })
    },
    handleOpen () {
      this.loading = true
      entrytmplList({ entCode: this.queryParams.entCode, ieFlag: this.queryParams.ieFlag }).then(res => {
        if (res.data.length > 0) {
          this.currentTempl = res.data[0].oid
          this.listD = res.data
        } else {
          this.listD = []
        }
        this.loading = false
      })
    },
  },
  created () {
  },
}
</script>
