<template>
  <div class="warn-box">
    <div class="warn-box__title">{{ title }}</div>
    <table-card
      ref="tableCard"
      stripe
      tight
      noPagination
      size="mini"
      height="auto"
      :visualHeight="0"
      :columns="columns"
      :getList="fetchData"
      :actionColumns="btnGroup"
      @action="handleAction"
    >
    </table-card>
  </div>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import warnList from '../mixins/warnList'
import { getWarn, setNotWarn, selectZcOriCertHeadList } from '@/api/crrc/zcOriCertHead'

export default {
  name: 'OriLimitDateWarn',
  mixins: [listMixin(), warnList],
  props: {
    title: {
      type: String,
      default: '下列原产地证书将于近期到期，请及时处理：',
    },
  },
  data () {
    const jsxTpl = (render) => {
      return render.call(this, this.$createElement)
    }

    return {
      btnGroup: [
        { key: 'CloseWarn', label: '不再提醒', type: 'warning' },
      ],
      columns: [
        { minWidth: '120', prop: 'certNo', label: '原产地证书号' },
        {
          minWidth: '120',
          prop: 'chkValidDate',
          label: '签发有效时间',
          formatter (row, col, val, index) {
            return jsxTpl(function (h) {
              const linkTpl = (
                <el-button
                  size="normal"
                  type="text"
                  title="签发有效日期为空，请通过“原产地证备案管理/查阅”功能补填！"
                  onClick={() => {
                    this.hanldeSetChkValidDate(row.certNo)
                  }}
                >（空）【<i class="el-icon-link"/>补填签发有效日期】</el-button>
              )
              const valTpl = (
                <span>{val}</span>
              )
              return val ? linkTpl : valTpl
            })
          },
        },
      ],
    }
  },
  methods: {
    fetchData: getWarn,
    closeWarn (oid, row) {
      return setNotWarn(row.certNo)
    },
    async hanldeSetChkValidDate (certNo) {
      try {
        const res = await selectZcOriCertHeadList({ certNo })
        const id = (res.data[0] || {}).oid
        if (id) {
          this.$router.push({
            path: '/zcOri/OriginCertificate',
            query: {
              _page: 'Detail',
              action: 'edit',
              id,
            },
          })
        }
      } catch (e) {
        this.$alert('签发有效日期为空，请通过“原产地证备案管理/查阅”功能补填！')
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import "../style.scss";
</style>
