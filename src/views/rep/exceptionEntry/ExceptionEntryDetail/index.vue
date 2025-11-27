<template>
  <the-page
    header-height="0"
    footer-height="0"
    :body-scroll="true"
    :body-style="{overflow: 'auto'}"
  >
    <el-row class="preVsCus" :gutter="10" type="flex">
      <el-col :span="12" v-if="analogRefresh">
        <el-card style="min-height: 100%" header="预录入报关单" :body-style="{padding: 0}">
          <Entry
            v-if="queryData.seqNo"
            ref="vcEntryPre"
            hide-aside
            :seq-no="queryData.seqNo"
            @load="diff()"
          ></Entry>
          <div v-else>
            <el-alert type="info" :closable="false" center>无法匹配预录入报关单数据</el-alert>
          </div>
        </el-card>
      </el-col>

      <el-col :span="12" v-if="analogRefresh">
        <el-card style="min-height: 100%" header="正式报关单" :body-style="{padding: 0}">
          <Entry
            v-if="queryData.seqNoCus"
            ref="vcEntryCus"
            hide-aside
            :seq-no="queryData.seqNoCus"
            @load="diff()"
          />
          <div v-else>
            <el-alert type="info" :closable="false" center>无法匹配正式报关单数据</el-alert>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </the-page>
</template>

<script>
import { debounce } from '@/utils'
import Entry from '@/views/entry/EntryEdit'
import ThePage from '@/components/ThePage'

export default {
  name: 'ExceptionEntryDetail',
  components: {
    ThePage,
    Entry,
  },
  data () {
    return {
      analogRefresh: true,
    }
  },
  computed: {
    queryData () {
      return Object.assign({
        seqNo: '', // 报关单预录入表
        seqNoCus: '', // 报关单正式表
      }, this.$route.query)
    },
  },
  methods: {
    // 刷新
    refreshPage () {
      this.$router.replace({
        path: this.$route.path,
        query: {
          ...this.$route.query,
        },
      })
      // window.location.reload()
      this.analogRefresh = false
      this.$nextTick(() => {
        this.analogRefresh = true
      })
    },
    diff: debounce(function () {
      if (!(this.$refs.vcEntryPre && this.$refs.vcEntryCus)) {
        return
      }
      const preFields = this.$refs.vcEntryPre.$el.querySelectorAll('input[name]')
      const curBox = this.$refs.vcEntryCus.$el
      preFields.forEach(field => {
        const fieldName = field.getAttribute('name')
        const curField = curBox.querySelector(`input[name=${fieldName}]`)
        if (curField.value !== field.value) {
          field.style.backgroundColor = '#FFE7C0'
          curField.style.backgroundColor = '#FFE7C0'
        } else {
          field.style.removeProperty('background-color')
          curField.style.removeProperty('background-color')
        }
      })
    }, 500),
  },

  created () {
    this.$watch('queryData', (newVal) => {
      this.refreshPage()
    }, { deep: true })
  },

  mounted () {
    this.$nextTick(() => {
      this.diff()
    })
  },
}
</script>
<style lang="scss" scoped>
.preVsCus {
  min-width: 1280px;
}
</style>
