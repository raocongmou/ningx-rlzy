<template>
  <print-page v-bind="$attrs">
    <h1 class="print-page-title" style="margin:0; padding:3mm 0 4mm;">通关无纸化{{ ieText() }}口放行通知书</h1>
    <div style="font-size: 16px; margin-bottom: 24px">
      <p style="margin-top: 0">{{infoHead.tradeName}}</p>
      <p style="margin-top: 0;text-indent: 2em">你公司以通关无纸化方式向海关发送下列电子报关单数据业经海关审核放行，请携带本通知书及相关单证至港区办理装货/提货手续。</p>
      <div style="margin:0 0 0 auto; width: 70mm; text-align: center; font-size: 14px">
        <div style="margin-bottom: 5px">{{infoHead.iEPortName}}</div>
        <div>
          <span
            style="display: inline-block;"
          >{{infoHead.dclTime|formatDate('yyyy年')}}</span>
          <span
            style="display: inline-block; width: 4em; text-align: right;"
          >{{infoHead.dclTime|formatDate('MM月')}}</span>
          <span
            style="display: inline-block; width: 4em; text-align: right;"
          >{{infoHead.dclTime|formatDate('dd日')}}</span>
        </div>
      </div>
    </div>
    <div class="print-page-expand-box" v-if="infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo">
      <div class="code-box" style="margin-top: -17px">
        <div class="bar-code">
          <span class="cod"
                v-html="barcode(infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo)"></span>
          <span
            class="txt">*{{infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo}}*</span>
        </div>
      </div>
    </div>

    <div>
      <PTable class="print-table-noborder">
        <!--
        <PTableCol label="预录入编号："
                   inline>{{ infoHead.cusCiqNo }}
        </PTableCol>
        -->
        <PTableCol width="50"
                   label="预录入编号：">{{ infoHead.realSeqNo || infoHead.seqNo }}
        </PTableCol>
        <PTableCol label="海关编号：" width="50">
          <span style="min-width: 100px; display: inline-block">{{ infoHead.entryId || '' }}</span>
          <!--{{ infoHead.customMasterName | f_bracket }}-->
        </PTableCol>
        <PTableCol></PTableCol>
      </PTable>
    </div>

    <!-- 表头 -->
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol :label="`${ieText()}境关别`"
                   :value="infoHead.iEPort|f_bracket">{{ infoHead.iEPortName }}
        </PTableCol>
        <PTableCol label="备案号" width="40">{{ infoHead.manualNo }}</PTableCol>
        <PTableCol :label="`${ieText()}口日期`" width="37.5">{{ infoHead.ieDate | formatDate('yyyyMMdd') }}</PTableCol>
        <PTableCol label="申报日期" width="39">{{ infoHead.dclTime | formatDate('yyyyMMdd') }}</PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol :label="`${ieText('收','发')}货人`"
                   :value="infoHead.tradeCodeScc|f_bracket">
          <span>{{ infoHead.tradeName }}</span>
        </PTableCol>
        <PTableCol label="运输方式" width="24"
                   :value="infoHead.trafMode|f_bracket">{{ infoHead.trafModeName }}
        </PTableCol>
        <PTableCol label="运输工具名称及航次号" width="44">{{ infoHead.trafName }}/{{ infoHead.voyNo }}
        </PTableCol>
        <PTableCol label="提运单号" width="48.5">{{ infoHead.billNo }}</PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol :label="ieText('消费使用单位','生产销售单位')"
                   :value="infoHead.ownerCodeScc|f_bracket">{{ infoHead.ownerName }}
        </PTableCol>
        <PTableCol label="监管方式" width="40"
                   :value="infoHead.tradeMode|f_bracket">{{ infoHead.tradeModeName }}
        </PTableCol>
        <PTableCol label="征免性质" width="37.5"
                   :value="infoHead.cutMode|f_bracket">{{ infoHead.cutModeName }}
        </PTableCol>
        <PTableCol label="结汇方式" width="39"></PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="许可证号">{{ infoHead.licenseNo }}</PTableCol>
        <PTableCol width="42.8"
                   :label="`${ieText('启运', '运抵')}国(地区)`"
                   :value="infoHead.tradeCountry|f_bracket">{{ infoHead.tradeCountryName }}
        </PTableCol>
        <PTableCol width="43"
                   :label="`${ieText('经停港','指运港')}`"
                   :value="infoHead.distinatePort|f_bracket"> {{ infoHead.distinatePortName }}
        </PTableCol>
        <PTableCol width="45" label="境内货源地"
                   :value="infoHead.districtCode|f_bracket">{{infoHead.districtCodeName}}
        </PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="批准文号"></PTableCol>
        <PTableCol label="成交方式" width="20"
                   :value="infoHead.transMode|f_bracket">{{ infoHead.transModeName }}
        </PTableCol>
        <PTableCol label="运费" width="34.5">
          <span>{{fee(infoHead.feeCurr,infoHead.feeRate,infoHead.feeMark)}}</span>
        </PTableCol>
        <PTableCol label="保费" width="37.5">
          <span>{{fee(infoHead.insurCurr,infoHead.insurRate,infoHead.insurMark)}}</span>
        </PTableCol>
        <PTableCol label="杂费" width="39">
          <span>{{fee(infoHead.otherCurr,infoHead.otherRate,infoHead.otherMark)}}</span></PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="合同协议号">{{ infoHead.contrNo }}</PTableCol>
        <PTableCol label="件数" width="27">{{ infoHead.packNo }}</PTableCol>
        <PTableCol width="33.5"
                   label="包装种类"
                   :value="wrapType|f_bracket">{{ wrapTypeName }}
        </PTableCol>
        <PTableCol label="毛重(千克)" width="34.5">{{ infoHead.grossWet }}</PTableCol>
        <PTableCol label="净重(千克)" width="36">{{ infoHead.netWt }}</PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="集装箱号">{{infoHead.containerId}}</PTableCol>
        <PTableCol label="随附单证" width="92">{{infoHead.bondInvtNo}}</PTableCol>
        <PTableCol label="生产厂家" width="39"></PTableCol>
      </PTableRow>
    </PTable>

    <!-- 表体 -->
    <table class="print-table print-table--list" style="font-size: 10px">
      <colgroup>
        <col style="width:11mm"/>
        <col/>
        <col style="width:24mm"/>
        <col style="width:30mm"/>
        <col style="width:26mm"/>
        <col style="width:16mm"/>
      </colgroup>
      <thead>
      <tr class="print-text-tit">
        <th>序号</th>
        <th>商品名称、规格型号</th>
        <th>数量及单位</th>
        <th>原产国(地区)</th>
        <th>单价/总价</th>
        <th>币制</th>
      </tr>
      </thead>
      <tbody>
      <tr class="print-table__row" v-for="(item, index) in infoList" :key="index">
        <td style="height: 8mm">
          <div class="txt"><span v-if="item.seqNo">{{ item._index || (index+1) }}</span></div>
          <div class="txt">{{ item.contrItem | f_bracket }}</div>
        </td>
        <td>
          <div class="txt">{{ item.gName }}</div>
          <div class="txt">{{ item.gModel | f_bracket}}</div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.gQty }}<span>{{ item.gUnitName }}</span></div>
          <div class="txt">{{ item.firstQty }}<span>{{ item.firstUnitName }}</span></div>
          <!--<div class="txt">{{ item.secondQty }}<span>{{ item.secondUnitName }}</span></div>-->
        </td>
        <td class='text-right'>
          <div class="txt">{{item.destinationCountryName}} {{ item.destinationCountry|f_bracket }}</div>
          <div class="txt" v-if="item.originCountryName">原产国：{{ item.originCountryName }}</div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.declPrice }}</div>
          <div class="txt">{{ item.declTotal }}</div>
        </td>
        <td class='text-right pr-1'>
          <div class="txt">{{ item.tradeCurr }}</div>
          <div class="txt">{{ item.tradeCurrName | f_bracket}}</div>
        </td>
      </tr>
      </tbody>
    </table>
    <div style="margin-top: 4mm; padding: 20px 0; border-top: 1px #000 dashed; font-size: 16px">
      <p style="text-indent: 2em;margin-top:0;">兹申明，以上通知由我公司根据海关电子回执打印，保证准确无讹。</p>
      <div style="margin:0 0 0 auto; width: 70mm; text-align: center; font-size: 14px">
        <div style="margin-bottom: 14px">{{infoHead.tradeName}}（签印）</div>
        <div>{{new Date().getTime()|formatDate('yyyy年MM月dd日')}}</div>
      </div>
    </div>
  </print-page>
</template>
<script>

import jsBarcode from 'jsbarcode'
import PrintPage from './components/PrintPage'
import { PTable, PTableRow, PTableCol } from './components/PTable'

export default {
  components: {
    PrintPage,
    PTable,
    PTableRow,
    PTableCol,
  },
  filters: {
    f_bracket (v) {
      return v ? `(${v})` : v
    },
  },
  props: {
    // 报关单数据
    data: {
      type: Object,
      default: () => ({
        sasExpInfo: {}, // 报关单表头
        sasGoodsList: [], // 商品列表
      }),
    },
    // 只显示列表（隐藏报关单表头）
    listOnly: Boolean,
    // 分页后的商品列表
    list: Array,
    // 分页后一页中要显示的商品条数
    listSize: {
      type: Number,
      default: 15,
    },
    // 当前页码
    pageNum: {
      type: String,
      default: '1/1',
    },
  },
  data () {
    return {
      otherPack: [],
    }
  },
  computed: {
    infoHead () {
      return this.data.sasExpInfo || {}
    },
    infoList () {
      // 如果没有分页后的商品列表，就显示全部商品列表
      if (this.list) {
        return Array.from({ length: this.listSize }, (el, index) => {
          return this.list[index] || {}
        })
      } else {
        const len = this.data.sasGoodsList.length
        return Array.from({ length: len > this.listSize ? len : this.listSize }, (el, index) => {
          return this.data.sasGoodsList[index] || {}
        })
      }
    },
    // 费用
    fee () {
      return (curr = '000', rate = 0, mark = 1) => {
        return mark && `${curr || '000'}/${+mark === 1 ? rate / 100 : rate}/${mark}`
      }
    },
    // 进出口文字
    ieText () {
      return (iTxt = '进', eTxt = '出') => this.infoHead.ieFlag === 'I' ? iTxt : eTxt
    },
    // 包装种类
    wrapType () {
      const packType = (this.otherPack || []).map(el => el.packType).join('/')
      return (this.infoHead.wrapType || '') + (packType ? '/' + packType : '')
    },
    // 包装种类名称
    wrapTypeName () {
      const packTypeName = (this.otherPack || []).map(el => el.packTypeName).join('/')
      return (this.infoHead.wrapTypeName || '') + (packTypeName ? `/${packTypeName}` : '')
    },
    barcode () {
      return (text) => {
        if (text) {
          const img = document.createElement('img')
          jsBarcode(img, text, {
            margin: 0,
            format: 'CODE128',
            text: `*${text}*`,
            textMargin: 0,
            fontSize: 16,
            width: 2,
            height: '12mm',
            displayValue: false,
            textPosition: 'bottom',
          })
          return img.outerHTML
        } else {
          return ''
        }
      }
    },
  },
}
</script>
