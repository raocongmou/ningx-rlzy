<template>
  <print-page
    :class="{'print-undress': undress, 'print-readonly': !list}"
    horizontal
    v-bind="$attrs">
    <div class="print-page-expand-box">
      <customs-logo class="customs-logo" />
      <div class="code-box" v-if="infoHead.seqNo">
        <div class="bar-code">
          <span class="cod" v-html="barcode(infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo)"></span>
          <span class="txt">*{{ infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo }}*</span>
        </div>
        <img class="qr-code float-right"
             :src="qrCodeDataURL ||''"
             :alt="infoHead.entryId || infoHead.realSeqNo || infoHead.seqNo" />
      </div>
    </div>
    <h1 class="print-page-title" style="margin:0; padding:3mm 0 4mm;">中华人民共和国海关{{ ieText() }}口货物报关单</h1>

    <div style="margin-top: -11mm; height: 11mm; padding:4mm 32mm 0">
      <span class="h5">{{ type }}</span>
    </div>

    <div>
      <PTable class="print-table-noborder">
        <!--
        <PTableCol label="预录入编号："
                   inline>{{ infoHead.cusCiqNo }}
        </PTableCol>
        -->
        <PTableCol label="预录入编号："
                   inline>{{ infoHead.realSeqNo || infoHead.seqNo }}
        </PTableCol>
        <PTableCol label="海关编号：" width="147" inline>
          <span style="min-width: 100px; display: inline-block">{{ infoHead.entryId || '' }}</span>
          {{ infoHead.customMasterName | f_bracket }}
        </PTableCol>
        <PTableCol label="页码/页数：" width="50" inline class="text-right">{{ pageNum }}</PTableCol>
      </PTable>
    </div>

    <!--表体-->
    <PTable v-if="!listOnly">
      <PTableRow :height="8">
        <PTableCol :label="`境内${ieText('收','发')}货人`"
                   :value="infoHead.tradeCodeScc|f_bracket">
          <span>{{ infoHead.tradeName }}</span>
        </PTableCol>
        <PTableCol :label="`${ieText()}境关别`" width="47"
                   :value="infoHead.iePort|f_bracket">{{ infoHead.iePortName }}
        </PTableCol>
        <PTableCol :label="`${ieText()}口日期`" width="55">{{ infoHead.ieDate | formatDate('yyyyMMdd') }}</PTableCol>
        <PTableCol label="申报日期" width="44">{{ infoHead.dclTime | formatDate('yyyyMMdd') }}</PTableCol>
        <PTableCol label="备案号" width="52">{{ infoHead.manualNo }}</PTableCol>
      </PTableRow>

      <PTableRow>
        <PTableCol :label="`境外${ieText('发','收')}货人`"
                   :value="(ieText(infoHead.overseasConsignorCode, infoHead.overseasConsigneeCode))|f_bracket">{{
            ieText(infoHead.overseasConsignorEname, infoHead.overseasConsigneeEname)
          }}
        </PTableCol>
        <PTableCol label="运输方式"
                   :value="infoHead.trafMode|f_bracket">{{ infoHead.trafModeName }}
        </PTableCol>
        <PTableCol label="运输工具名称及航次号">{{ infoHead.trafName }}/{{ infoEntryFreeTxt.voyNo }}</PTableCol>
        <PTableCol label="提运单号" :colspan="ieText(1, 2)">{{ infoHead.billNo }}</PTableCol>
        <PTableCol label="货物存放地点"
                   v-if="ieText(true, false)">{{ infoHead.goodsPlace }}
        </PTableCol>
      </PTableRow>

      <PTableRow>
        <PTableCol :label="ieText('消费使用单位','生产销售单位')"
                   :value="infoHead.ownerCodeScc|f_bracket">{{ infoHead.ownerName }}
        </PTableCol>
        <PTableCol label="监管方式"
                   :value="infoHead.tradeMode|f_bracket">{{ infoHead.tradeModeName }}
        </PTableCol>
        <PTableCol label="征免性质"
                   :value="infoHead.cutMode|f_bracket">{{ infoHead.cutModeName }}
        </PTableCol>
        <PTableCol label="许可证号" :colspan="ieText(1, 2)">{{ infoHead.licenseNo }}</PTableCol>
        <PTableCol label="启运港"
                   v-if="ieText(true, false)"
                   :value="infoHead.despPortCode|f_bracket">
          <span class="text-nowrap">{{ infoHead.despPortCodeName }}</span>
        </PTableCol>
      </PTableRow>

      <PTableRow>
        <PTableCol label="合同协议号">{{ infoHead.contrNo }}</PTableCol>
        <PTableCol label="贸易国(地区)"
                   :value="infoHead.tradeAreaCode|f_bracket">{{ infoHead.tradeAreaCodeName }}
        </PTableCol>
        <PTableCol :label="`${ieText('启运', '运抵')}国(地区)`"
                   :value="infoHead.tradeCountry|f_bracket">{{ infoHead.tradeCountryName }}
        </PTableCol>
        <PTableCol :label="`${ieText('经停港','指运港')}`"
                   :value="infoHead.distinatePort|f_bracket"> {{ infoHead.distinatePortName }}
        </PTableCol>
        <PTableCol :label="`${ieText('入','离')}境口岸`"
                   :value="infoHead.entyPortCode|f_bracket">{{ infoHead.entyPortCodeName }}
        </PTableCol>
      </PTableRow>
    </PTable>

    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="包装种类"
                   :value="wrapType|f_bracket">{{ wrapTypeName }}
        </PTableCol>
        <PTableCol label="件数" width="13">{{ infoHead.packNo }}</PTableCol>
        <PTableCol label="毛重(千克)" width="34">{{ infoHead.grossWet }}</PTableCol>
        <PTableCol label="净重(千克)" width="33.5">{{ infoHead.netWt }}</PTableCol>
        <PTableCol label="成交方式" width="21.5"
                   :value="infoHead.transMode|f_bracket">{{ infoHead.transModeName }}
        </PTableCol>
        <PTableCol label="运费" width="32">
          <span>{{ fee(infoHead.feeCurr, infoHead.feeRate, infoHead.feeMark) }}</span>
        </PTableCol>
        <PTableCol label="保费" width="32">
          <span>{{ fee(infoHead.insurCurr, infoHead.insurRate, infoHead.insurMark) }}</span>
        </PTableCol>
        <PTableCol label="杂费" width="32" style="padding-right: 1px">
          <span>{{ fee(infoHead.otherCurr, infoHead.otherRate, infoHead.otherMark) }}</span>
        </PTableCol>
      </PTableRow>
    </PTable>

    <PTable v-if="!listOnly">
      <PTableRow>
        <PTableCol label="随附单证及编号">
          <span v-if="edocList">随附单证1：{{ edocList }} </span>
          <span v-if="edocList2">随附单证2: {{ edocList2 }}</span>
        </PTableCol>
      </PTableRow>
    </PTable>
    <PTable v-if="!listOnly">
      <PTableRow style="height: 20.3mm;">
        <PTableCol label="标记唛码及备注">
          <ul class="list-inline m-0" style="width: 87%;padding: 0;">
            <li class="list-inline-item" v-if="infoHead.noteS">
              备注：{{ infoHead.noteS }}
            </li>
            <li class="list-inline-item" v-if="infoHead.markNo">
              标记唛码：{{ infoHead.markNo }}
            </li>
            <li class="list-inline-item" v-if="infoEntryFreeTxt.relId">
              关联报关单号：{{ infoEntryFreeTxt.relId }}
            </li>
            <li class="list-inline-item" v-if="infoEntryFreeTxt.relManNo">
              关联备案：{{ infoEntryFreeTxt.relManNo }}
            </li>
            <li class="list-inline-item" v-if="containerNos">
              集装箱标箱数及号码：{{ containerNos }}
            </li>
          </ul>
          <ul class="list-inline m-0" style="width: 12%;position: absolute;top:0;right: 2px;padding: 0;">
            <li v-if="infoHead.prices" class="list-inline-item" style="line-height: 1.2em;margin: 2px 0 5px 0;">
              <b>商品总价：</b>{{ infoHead.prices }}
            </li>
            <li v-if="infoHead.grossWet" class="list-inline-item" style="line-height: 1.2em">
              <b>商品总重：</b>{{ infoHead.grossWet }}
            </li>
          </ul>
          <ul class="list-inline m-0" style="width: 35%;position: absolute;top: 40px;right: 2px;">
            <li v-if="infoHead.tips" class="list-inline-item" style="line-height: 1.2em">
              <b>温馨提示：</b>{{ infoHead.tips }}
            </li>
          </ul>
        </PTableCol>
      </PTableRow>
    </PTable>
    <table class="print-table print-table--list">
      <colgroup>
        <col style="width:12mm" />
        <col style="width:17mm" />
        <col />
        <col style="width:21mm" />
        <col style="width:24mm" />
        <col style="width:26mm" />
        <col style="width:26mm" />
        <col style="width:42mm" />
        <col style="width:16mm" />
      </colgroup>
      <thead>
      <tr class="print-text-tit">
        <th>项号</th>
        <th>商品编号</th>
        <th>商品名称、规格型号</th>
        <th>数量及单位</th>
        <th>单价/总价/币制</th>
        <th>原产国(地区)</th>
        <th>最终目的国(地区)</th>
        <th v-if="this.infoHead.ieFlag === 'I'">境内目的地</th>
        <th v-else>境内货源地</th>
        <th>征免</th>
      </tr>
      </thead>
      <tbody>
      <tr class="print-table__row" v-for="(item, index) in infoList" :key="index">
        <td style="height: 11mm">
          <div class="txt"><span v-if="item.seqNo">{{ item._index || (index + 1) }}</span></div>
          <div class="txt">{{ item.contrItem | f_bracket }}</div>
        </td>
        <td>{{ item.codeTS }}</td>
        <td>
          <div class="txt">{{ item.gName }}</div>
          <div class="txt">{{ item.gModel | f_bracket }}</div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.firstQty }}<span>{{ item.firstUnitName }}</span></div>
          <div class="txt">{{ item.secondQty }}<span>{{ item.secondUnitName }}</span></div>
          <div class="txt">{{ item.gQty }}<span>{{ item.gUnitName }}</span></div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.declPrice }}</div>
          <div class="txt">{{ item.declTotal }}</div>
          <div class="txt">{{ item.tradeCurrName }}</div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.originCountryName }}</div>
          <div class="txt">{{ item.originCountry|f_bracket }}</div>
        </td>
        <td class='text-right'>
          <div class="txt">{{ item.destinationCountryName }}</div>
          <div class="txt">{{ item.destinationCountry|f_bracket }}</div>
        </td>
        <td class='text-right'>
          <span
            class="txt">{{
              ((item.districtCode || '') + (item.destCode ? '/' + item.destCode : '')) | f_bracket
            }}</span>
          <span
            class="txt">{{ (item.districtCodeName || '') + (item.destCodeName ? '/' + item.destCodeName : '') }}</span>
        </td>
        <td class='text-right pr-1'>
          <div class="txt text-nowrap">{{ item.dutyModeName }}</div>
          <div class="txt">{{ item.dutyMode | f_bracket }}</div>
        </td>
      </tr>
      </tbody>
    </table>

    <PTable class="print-table--md" style="border: 1px solid;border-top: none;" v-if="!listOnly">
      <PTableRow height="6">
        <PTableCol style="border: none" label=""></PTableCol>
        <PTableCol label="特殊关系确认：" width="72" inline style="border: none">{{ promiseItmes[0] }}</PTableCol>
        <PTableCol label="价格影响确认：" width="67" inline style="border: none">{{ promiseItmes[1] }}</PTableCol>
        <PTableCol label="支付特许权使用费确认：" width="80" inline style="border: none"> {{ promiseItmes[2] }}</PTableCol>
        <PTableCol label="自报自缴：" width="43" inline style="border: none">{{ paySelf }}</PTableCol>
      </PTableRow>
    </PTable>

    <table class="print-table print-table--md" v-if="!listOnly">
      <colgroup>
        <col style="width:32mm" />
        <col style="width:43mm" />
        <col style="width:34mm" />
        <col style="width:82mm" />
        <col>
      </colgroup>
      <tbody>
      <tr>
        <td style="height:9mm; border-bottom: 0; border-right: 0">
          <CellText label="报关人员">{{ entrySign.operName }}</CellText>
        </td>
        <td style="border: 0">
          <CellText label="报关人员证号">{{ entrySign.declNo }}</CellText>
        </td>
        <td style="border: 0">
          <CellText label="电话">{{ entrySign.ext1 }}</CellText>
        </td>
        <td style="border: 0">
          <CellText label="兹申明对以上内容承担如实申报、依法纳税之法律责任"></CellText>
        </td>
        <td style="border-bottom: 0">
          <CellText label="海关批注及签章"></CellText>
        </td>
      </tr>
      <tr>
        <td colspan="4" style="border-right: 0">
          <CellText label="申报单位" inline style="display: inline-block; width: 150mm">{{
              infoHead.agentCodeScc | f_bracket
            }}{{ infoHead.agentName }}
          </CellText>
          <CellText label="申报单位（签章）" inline style="display: inline-block"></CellText>
        </td>
        <td></td>
      </tr>
      </tbody>
    </table>
    <div
      v-if="form.option && form.option.indexOf('4') >= 0"
      style="height: 1em; text-align: center; padding-top: 2mm; "
    >
      <span style="display: inline-block; width: 160px; text-align: left">检查人：</span>
      <span style="display: inline-block; width: 160px; text-align: left">复审人：</span>
    </div>
  </print-page>
</template>

<script>
import jsBarcode from 'jsbarcode'
import QRCode from 'qrcode'
import PrintPage from './components/PrintPage'
import CellText from './components/CellText'
import { PTable, PTableRow, PTableCol } from './components/PTable'
import CustomsLogo from './components/CustomsLogo'

const type = {
  '0': '仅供核对用',
  '1': '海关作业联',
  '2': '企业留存联',
  '3': '海关核销联',
}

export default {
  name: 'CustomsFormsEntry',
  components: {
    CustomsLogo,
    PrintPage,
    PTable,
    PTableRow,
    PTableCol,
    CellText,
  },
  filters: {
    f_bracket (v) {
      return v ? `(${v})` : v
    },
  },
  props: {
    // 是否套打（没有边框标题）
    undress: Boolean,
    // 打印的附加参数
    form: {
      type: Object,
      default: () => ({}),
    },
    // 报关单数据
    data: {
      type: Object,
      default: () => ({
        entryContainer: [], // 集装箱
        licenseDocusList: [], // 证件列表
        edocRealation: [], // 随附单据
        entryHead: {}, // 报关单表头
        entryList: [], // 商品列表
        otherPack: [], // 其它包装种类
        sumQty: '',
      }),
    },
    // 只显示列表（隐藏报关单表头）
    listOnly: Boolean,
    // 分页后的商品列表
    list: Array,
    // 分页后一页中要显示的商品条数
    listSize: {
      type: Number,
      default: 6,
    },
    // 当前页码
    pageNum: {
      type: String,
      default: '1/1',
    },
  },
  data () {
    return {
      qrCodeDataURL: '',
    }
  },
  computed: {
    // 费用
    fee () {
      return (curr = '000', rate = 0, mark = 1) => {
        return mark && `${curr || '000'}/${rate}/${mark}`
      }
    },
    type () {
      return this.form ? type[this.form.type] : ''
    },
    // 随附单证编号
    edocList () {
      return (this.data.licenseDocusList || []).map(el => el.docuName + el.certCode).join(';')
    },
    // 随附单据编号
    edocList2 () {
      return (this.data.edocRealation || []).map(el => el.edocCodeName).join(';')
    },
    // 集装箱号
    containerNos () {
      const list = (this.data.entryContainer || [])
      const containerNm = list.reduce((acc, cur) => +cur.containerNm + acc, 0)
      return containerNm + ';' + list.map(el => el.containerId).join(';')
    },
    infoHead () {
      return this.data.entryHead || {}
    },
    // 报关员信息
    entrySign () {
      return this.data.entrySign || {}
    },
    // 航次号
    infoEntryFreeTxt () {
      return this.data.entryFreeTxt || {}
    },
    infoList () {
      // 如果没有分页后的商品列表，就显示全部商品列表
      if (this.list) {
        return Array.from({ length: this.listSize }, (el, index) => {
          return this.list[index] || {}
        })
      } else {
        const len = this.data.entryList.length
        return Array.from({ length: len > 6 ? len : 6 }, (el, index) => {
          return this.data.entryList[index] || {}
        })
      }
    },
    promiseItmes () {
      const txt = this.infoHead.promiseItmes || ''
      const arr = txt.split(txt.indexOf(',') >= 0 ? ',' : '')
      return arr.map(el => {
        return { '1': '是', '0': '否' }[el] || ''
      })
    },
    paySelf () {
      return (this.infoHead.type || '').indexOf('Z') !== -1 ? '是' : '否'
      /*
      const type = this.infoHead.type || ''
      if (type) {
        return type.indexOf('Z') !== -1 ? '是' : '否'
      } else {
        return ''
      }
      */
    },
    // 进出口文字
    ieText () {
      return (iTxt = '进', eTxt = '出') => this.infoHead.ieFlag === 'E' ? eTxt : iTxt
    },
    // 包装种类
    wrapType () {
      const packType = (this.data.otherPack || []).map(el => el.packType).join('/')
      return (this.infoHead.wrapType || '') + (packType ? '/' + packType : '')
    },
    // 包装种类名称
    wrapTypeName () {
      const packTypeName = (this.data.otherPack || []).map(el => el.packTypeName).join('/')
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
  watch: {
    infoHead () {
      this.getQrcode()
    },
  },
  methods: {
    getQrcode () {
      const text = this.infoHead.entryId || this.infoHead.realSeqNo || this.infoHead.seqNo
      if (text) {
        QRCode.toDataURL(text, { margin: 0 }).then(url => {
          this.qrCodeDataURL = url
        })
      } else {
        this.qrCodeDataURL = ''
      }
    },
  },
  created () {
  },
  mounted () {
    this.getQrcode()
  },
}
</script>
