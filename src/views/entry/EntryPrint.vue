<template>
  <PrintLayout
    ref="vcPrintLayout"
    :defaultForm="form"
    @formChange="handleForm"
    :file-name="queryParams.seqNo"
  >
    <x-scoped
      :value="{'listfirst': listPaging(6, 0, 6), 'list':listPaging(12, 6), 'goods':listPaging(25), 'goods2':listPaging(16)}">
      <template slot-scope="{value}">
        <lodop-print-page
          :horizontal="true"
          :pageSize="false"
          :padding="[2, 4]">
          <CustomsFormsEntry
            class="print-page--lodop"
            key="cfe_1"
            :undress="form.format === '1'"
            :form="form"
            :data="infoD"
            :page-num="`1 / ${1 + (value.list[0].length?value.list.length:0)}`"
            :list="value.listfirst[0]"
          />
        </lodop-print-page>
        <slot v-for="(item, index) in value.list">
          <lodop-print-page
            :horizontal="true"
            :pageSize="false"
            :padding="[2, 4]"
            v-if="item.length>0"
            :key="'cfe2_' + index">
            <CustomsFormsEntry
              class="print-page--lodop"
              listOnly
              :listSize="12"
              :list="item"
              :form="form"
              :data="infoD"
              :page-num="`${index+1+1} / ${1 + (value.list[0].length?value.list.length:0)}`"
            />
          </lodop-print-page>
        </slot>
        <lodop-print-page :padding="[2, 4]" v-if="form.option.includes('1')">
          <ContainerList
            class="print-page--lodop"
            :list="infoD.entryContainer"
            :data="infoD.entryHead"
          ></ContainerList>
        </lodop-print-page>
        <slot v-for="(item, index) in value.goods">
          <lodop-print-page
            v-if="form.option.includes('2')"
            :key="'glsf_' + index"
            :padding="[2, 4]"
            :page-num="`${index+1} / ${value.goods.length}`"
          >
            <GoodsListStandardFormat
              class="print-page--lodop"
              :data="infoD.entryHead"
              :list="item" />
          </lodop-print-page>
        </slot>
        <slot v-for="(item, index) in value.goods2">
          <lodop-print-page
            v-if="form.option.includes('3')"
            :key="'glap_' + index"
            :padding="[2, 4]"
            :page-num="`${index+1} / ${value.goods2.length}`"
          >
            <GoodsListAdditionalPage
              class="print-page--lodop"
              :data="infoD.entryHead"
              :list="item" />
          </lodop-print-page>
        </slot>
      </template>
    </x-scoped>
  </PrintLayout>
</template>
<script>
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import PrintLayout from '@/views/prints/components/PrintLayout'
import CustomsFormsEntry from '@/views/prints/CustomsFormsEntry'
import ContainerList from '@/views/prints/ContainerList'
import GoodsListStandardFormat from '@/views/prints/GoodsListStandardFormat'
import GoodsListAdditionalPage from '@/views/prints/GoodsListAdditionalPage'
import { querycusdeclare } from '@/api/entry/print'

export default {
  name: 'PrintView',
  components: {
    LodopPrintPage,
    PrintLayout,
    CustomsFormsEntry,
    ContainerList,
    GoodsListStandardFormat,
    GoodsListAdditionalPage,
  },
  filters: {
    f_bracket (v) {
      return v ? `(${v})` : v
    },
  },
  data () {
    return {
      pageEntryCss: '',
      form: {
        type: this.$route.query.type || 0,
        format: '2',
        option: [],
        currentPage: 1,
        pageTotal: 3,
      },
      infoD: {
        entryContainer: [],
        licenseDocusList: [],
        edocRealation: [],
        entryFreeTxt: [],
        entryHead: {},
        entryList: [],
        otherPack: [],
      },
    }
  },
  computed: {
    queryParams () {
      return this.$route.query
    },

    // 商品列表分页
    listPaging () {
      const list = this.infoD.entryList
      return (size = 6, start = 0, end = list.length) => {
        const tempArr = list.slice(start, end)
        const p = Math.ceil(tempArr.length / size)
        const Arr = []
        for (let i = 0; i < p; i++) {
          Arr[i] = tempArr.slice(i * size, (i + 1) * size)
        }
        return Arr[0] ? Arr : [[]]
      }
    },
  },
  methods: {
    fetchData () {
      querycusdeclare(this.queryParams.seqNo).then(res => {
        const d = res.data
        this.infoD = {
          entryContainer: d.entryContainer,
          licenseDocusList: d.licenseDocusList,
          edocRealation: d.edocRealation,
          entryFreeTxt: d.entryFreeTxt,
          entryHead: d.entryHead,
          entryList: d.entryList.map((el, index) => {
            el._index = index + 1
            el.declPrice = el.declPrice.toFixed(4)
            el.declTotal = el.declTotal.toFixed(4)
            return { ...el }
          }),
          otherPack: d.otherPack,
        }
      })
    },
    handleForm (v) {
      this.form = v
      // console.log(v)
    },
  },
  created () {
    this.fetchData()
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/lodopPrint.scss').then(res => {
      console.log('YYYYY', res)
      this.pageEntryCss += res.default[0][1]
    })
  },
  beforeRouteUpdate (to, from, next) {
    this.form = { ...this.form, type: to.params.type }
    next()
  },
}
</script>
