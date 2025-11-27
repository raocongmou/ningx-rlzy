<template>
  <div class="print-page print-page--horizontal" style="width: auto; height: auto">
    <div class="print-page-body">

      <h1 class="print-page-title" style="margin:0; padding:3mm 0 4mm;">中华人民共和国海关{{ ieText() }}口货物报关单</h1>

      <div>
        <PTable class="print-table-noborder">
          <!--
          <PTableCol label="预录入编号："
                     inline>{{ infoHead.cusCiqNo }}
          </PTableCol>
          -->
          <PTableCol label="预录入编号："
                     inline>{{ infoHead.seqNo }}
          </PTableCol>
          <PTableCol label="海关编号：" width="147" inline>{{ infoHead.entryId || '' }}</PTableCol>
        </PTable>
      </div>

      <!--表体-->
      <PTable>
        <PTableRow :height="8">
          <PTableCol :label="`境内${ieText('收','发')}货人`"
                     :value="infoHead.tradeCodeScc|f_bracket">
            <span>{{ infoHead.tradeName }}</span>
          </PTableCol>
          <PTableCol :label="`${ieText()}境关别`" width="47"
                     :value="infoHead.iePort|f_bracket">{{ infoHead.iePortName }}
          </PTableCol>
          <PTableCol :label="`${ieText()}口日期`" width="55">{{ infoHead.ieDate }}</PTableCol>
          <PTableCol label="申报日期" width="43.7">{{ infoHead.dclTime }}</PTableCol>
          <PTableCol label="备案号" width="52">{{ infoHead.manualNo }}</PTableCol>
        </PTableRow>

        <PTableRow>
          <PTableCol :label="`境外${ieText('发','收')}货人`"
                     :value="infoHead.overseasConsignorCode|f_bracket">{{ infoHead.overseasConsignorEname }}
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
          <PTableCol label="消费使用单位"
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

      <PTable>
        <PTableCol label="包装种类"
                   :value="infoHead.wrapType|f_bracket">{{ infoHead.wrapTypeName }}
        </PTableCol>
        <PTableCol label="件数" width="13">{{ infoHead.packNo }}</PTableCol>
        <PTableCol label="毛重(千克)" width="34">{{ infoHead.grossWet }}</PTableCol>
        <PTableCol label="净重(千克)" width="33.5">{{ infoHead.netWt }}</PTableCol>
        <PTableCol label="成交方式" width="21.5"
                   :value="infoHead.transMode|f_bracket">{{ infoHead.transModeName }}
        </PTableCol>
        <PTableCol label="运费" width="32.1">
          <span>{{fee(infoHead.feeCurr,infoHead.feeRate,infoHead.feeMark)}}</span>
        </PTableCol>
        <PTableCol label="保费" width="32">
          <span>{{fee(infoHead.insurCurr,infoHead.insurRate,infoHead.insurMark)}}</span>
        </PTableCol>
        <PTableCol label="杂费" width="32">
          <span>{{fee(infoHead.otherCurr,infoHead.otherRate,infoHead.otherMark)}}</span></PTableCol>
      </PTable>
      <PTable>
        <PTableCol label="标记唛码及备注" style="height: 20.3mm">
          <ul class="list-inline m-0">
            <li class="list-inline-item">
              备注：{{ infoHead.noteS }}
            </li>
            <li class="list-inline-item">
              标记唛码：{{ infoHead.markNo }}
            </li>
            <li class="list-inline-item">
              关联报关单号：{{ infoEntryFreeTxt.relId }}
            </li>
            <li class="list-inline-item">
              关联备案：{{ infoEntryFreeTxt.relManNo }}
            </li>
          </ul>
        </PTableCol>
      </PTable>
    </div>
  </div>
</template>

<script>
import { PTable, PTableRow, PTableCol } from './components/PTable'

export default {
  name: 'CustomsFormsEntry',
  components: {
    PTable,
    PTableRow,
    PTableCol
  },
  filters: {
    f_bracket (v) {
      return v ? `(${v})` : v
    },
  },
  props: {
    // 报关单数据
    data: {
      default: () => ({
        entryHead: {}, // 报关单表头
      })
    },
  },
  created () {
  },
  computed: {
    // 费用
    fee () {
      return (curr = '000', rate = 0, mark = 1) => {
        return mark && `${curr || '000'}/${+mark === 1 ? rate / 100 : rate}/${mark}`
      }
    },
    infoHead () {
      return this.data.entryHead || {}
    },
    // 航次号
    infoEntryFreeTxt () {
      return this.data.entryFreeTxt || {}
    },
    // 进出口文字
    ieText () {
      return (iTxt = '进', eTxt = '出') => this.infoHead.ieFlag === 'E' ? eTxt : iTxt
    },
  }
}
</script>
