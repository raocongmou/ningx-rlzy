<template>
  <lodop-print-page>
    <div class="lodop-print-page--bonded-check-list">
      <h1 class="print-page-title" style="margin:0;">保税核注清单（{{infoD.iEFlag|fDict('iEFlag')}}）</h1>
      <p style="text-align: center; font-size: 16px">(仅供核对使用)</p>
      <table class="print-table print-table--md" style="margin-bottom: 5px; font-size: 7.8pt" v-if="!listOnly">
        <colgroup>
          <col width="160">
          <col>
          <col width="120">
          <col>
          <col width="120">
          <col>
          <col width="120">
          <col>
        </colgroup>
        <tbody>
        <tr>
          <td>预录入统一编号</td>
          <td>{{infoD.invtPreentNo}}</td>
          <td>清单编号</td>
          <td>{{infoD.bondInvtNo}}</td>
          <td>清单类型</td>
          <td>{{infoD.bondInvtTypecdnm}}</td>
          <td>手(账)册编号</td>
          <td>{{infoD.putrecNo}}</td>
        </tr>
        <tr>
          <td>经营单位代码</td>
          <td>{{infoD.bizopEtpsno}}</td>
          <td>经营单位社会信用代码</td>
          <td>{{infoD.bizopEtpsSccd}}</td>
          <td>经营单位名称</td>
          <td>{{infoD.bizopEtpsNm}}</td>
          <td>加工单位代码</td>
          <td>{{infoD.rcvgdEtpsno}}</td>
        </tr>
        <tr>
          <td>加工单位社会信用代码</td>
          <td>{{infoD.rvsngdEtpsSccd}}</td>
          <td>加工单位名称</td>
          <td>{{infoD.rcvgdEtpsNm}}</td>
          <td>申报单位编码</td>
          <td>{{infoD.inputCopNo}}</td>
          <td>申报单位社会信用代码</td>
          <td>{{infoD.inputEtpsSccd}}</td>
        </tr>
        <tr>
          <td>申报单位名称</td>
          <td>{{infoD.inputCopName}}</td>
          <td>录入单位编码</td>
          <td>{{infoD.inputCopNo}}</td>
          <td>录入单位社会信用代码</td>
          <td>{{infoD.inputEtpsSccd}}</td>
          <td>录入单位名称</td>
          <td>{{infoD.inputCopName}}</td>
        </tr>
        <tr>
          <td>录入日期</td>
          <td>{{infoD.decTime}}</td>
          <td>清单申报日期</td>
          <td>{{infoD.invtDclTime}}</td>
          <td>清单进出卡口状态</td>
          <td>{{infoD.invtIochkptStucdnm}}</td>
          <td>核扣标志</td>
          <td>{{infoD.vrfdedMarkcdnm}}</td>
        </tr>
        <tr>
          <td>企业内部编号</td>
          <td>{{infoD.etpsInnerInvtNo}}</td>
          <td>出境关别</td>
          <td>{{infoD.impexpPortNm}}</td>
          <td>主管海关</td>
          <td>{{infoD.dclPlcCuscdName}}</td>
          <td>运抵国(地区)</td>
          <td>{{infoD.natcdNm}}</td>
        </tr>
        <tr>
          <td>料件、成品标志</td>
          <td>{{infoD.mtpckEndprdMarkNm}}</td>
          <td>监管方式</td>
          <td>{{infoD.supvModecdName}}</td>
          <td>运输方式</td>
          <td>{{infoD.trspModeNm}}</td>
          <td>申报表编号</td>
          <td>{{infoD.applyNo}}</td>
        </tr>
        <tr>
          <td>流转类型</td>
          <td>{{infoD.listTypeNm}}</td>
          <td>报关标志</td>
          <td>{{infoD.dclcusFlagNm}}</td>
          <td>报关类型</td>
          <td>{{infoD.dclcusTypeNm}}</td>
          <td>报关单类型</td>
          <td>{{infoD.decTypeNm}}</td>
        </tr>
        <tr>
          <td>关联清单编号</td>
          <td>{{infoD.rltInvtNo}}</td>
          <td>关联手(账)册备案号</td>
          <td>{{infoD.rltPutreNo}}</td>
          <td>对应报关单编号</td>
          <td>{{infoD.rltEntryNo}}</td>
          <td>对应报关单位申报代码</td>
          <td>{{infoD.rltEntryBizopEtpsno}}</td>
        </tr>
        <tr>
          <td>对应报关申报单位社会信用代码</td>
          <td>{{infoD.rltEntryBizopEtpsSccd}}</td>
          <td>对应报关申报单位名称</td>
          <td colspan="2">{{infoD.rltEntryBizopEtpsNm}}</td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td>备注</td>
          <td colspan="7">{{infoD.rmk}}</td>
        </tr>
        </tbody>
      </table>
      <div></div>
      <table class="print-table print-table--th-center" style="font-size: 7.8pt">
        <colgroup>
          <col width="24">
          <col width="24">
          <col width="36">
          <col width="40">
          <col width="72">
          <col width="128">
          <col width="128">
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col width="44">
          <col>
        </colgroup>
        <thead>
        <tr>
          <th style="height: 10em">商品序号</th>
          <th style="writing-mode:vertical-lr"><span>报关单商品序号</span></th>
          <th>备案序号</th>
          <th>商品料号</th>
          <th>商品编码</th>
          <th>商品名称</th>
          <th>规格型号</th>
          <th>原产国(地区)</th>
          <th>最终目的国(地区)</th>
          <th>币制</th>
          <th>申报单价</th>
          <th>申报数量</th>
          <th>申报计量单位</th>
          <th>申报总价</th>
          <th>法定计量单位</th>
          <th>第二法定数量</th>
          <th>法定第二计量单位</th>
          <th>征免<br>方式</th>
          <th>单耗版本号</th>
        </tr>
        </thead>
        <tbody v-if="listD.length">
        <tr v-for="(item,index) in listD" :key="index">
          <td style="height: 3.2em">{{item._index}}</td>
          <td>{{item.entryGdsSeqno}}</td>
          <td aria-placeholder="备案序号">{{item.putrecSeqno}}</td>
          <td aria-placeholder="商品料号">{{item.gdsMtno}}</td>
          <td aria-placeholder="商品编码">{{item.gdecd}}</td>
          <td aria-placeholder="商品名称">{{item.gdsNm}}</td>
          <td aria-placeholder="规格型号">{{item.endprdGdsSpcfModelDesc}}</td>
          <td aria-placeholder="原产国(地区)">{{item.natnm}}</td>
          <td aria-placeholder="最终目的国(地区)">{{item.destinationNatNm}}</td>
          <td aria-placeholder="币制">{{item.dclCurrnm}}</td>
          <td aria-placeholder="申报单价">{{item.dclUprcAmt}}</td>
          <td aria-placeholder="申报数量">{{item.dclQty}}</td>
          <td aria-placeholder="申报计量单位">{{item.dclUnitnm}}</td>
          <td aria-placeholder="申报总价">{{item.dclTotalAmt}}</td>
          <td aria-placeholder="法定计量单位">{{item.lawfUnitnm}}</td>
          <td aria-placeholder="第二法定数量">{{item.secdLawfQty}}</td>
          <td aria-placeholder="法定第二计量单位">{{item.secdLawfUnitnm}}</td>
          <td aria-placeholder="征免方式">{{item.lvyrlfModenm}}</td>
          <td aria-placeholder="单耗版本号">{{item.ucnsVerno}}</td>
        </tr>
        </tbody>
        <tbody v-else>
        <tr>
          <td colspan="19" style="text-align: center; padding: 1em;">无商品信息</td>
        </tr>
        </tbody>
      </table>
    </div>
  </lodop-print-page>
</template>

<script>
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'

export default {
  name: 'BondedCheckList',
  components: {
    LodopPrintPage,
  },
  props: {
    infoD: {
      type: Object,
      default: () => ({}),
    },
    listD: {
      type: Array,
      default: () => [],
    },
    listOnly: Boolean,
  },
}
</script>
