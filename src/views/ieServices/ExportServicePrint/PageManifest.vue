<template>
  <lodop-print-page v-loading="loading">
    <div class="lodop-print-page--page-manifest">
      <div class="top-title">舱单</div>
      <table cellspacing="0" cellpadding="0" border="0" width="100%">
        <colgroup>
          <col width="50%">
          <col align="center" width="50%">
        </colgroup>
        <tr>
          <td><p style="height: 18mm">{{infoD.tradeName}}</p></td>
          <td><p style="height: 18mm">{{infoD.bookingNo}}</p></td>
        </tr>
        <tr>
          <td colspan="2">{{infoD.tradeName}}</td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td>
            <div style="height: 26mm;">
              <p>IMOCODE：{{infoD.imo}}</p>
              <p>航次号：{{infoD.voyNo}}</p>
              <p>总提运单号：{{infoD.billNo}}</p>
              <p>装船单号：{{infoD.billNo}}</p>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">THE SAME AS CONSIGNEE</td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td>
            <div style="height: 36mm;">
              <p>船代截单日期：</p>
              <p>海关截关日期：{{infoD.clearanceDate|formatDate('yyyy年M月d日') }}</p>
              <p>船代公司：</p>
              <p>报关公司：</p>
              <p>报关操作员：{{infoD.createBy}}</p>
              <p>联系人：{{infoD.cneeName}}&nbsp;&nbsp;联系电话：{{infoD.cnorNumber}}</p>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">
            <p style="height: 20mm">
              {{infoD.shipName}} {{infoD.voyNo}} {{infoD.wharfCode}} <br>{{infoD.tradeAreaCodeNm}}
            </p>
          </td>
        </tr>
        <tr>
          <td style="vertical-align: top;">
            <div v-for="(item, index) in infoD.sasContainerList" :key="'c'+index">
              {{item.containerId}}/{{item.containerSize}}（{{item.lclFlagName}}）
            </div>
          </td>
          <td style="vertical-align: top;">
            {{infoD.packNo || 0}} {{infoD.wrapTypeName}} {{infoD.gName}}<br>{{infoD.grossWet|| 0}}KGS
          </td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td style="text-align: right;">
            <div style="margin-bottom: 3mm" v-html="barcode(infoD.trafName)"></div>
            <div style="margin-bottom: 3mm" v-html="barcode(infoD.voyNo)"></div>
            <div style="margin-bottom: 3mm" v-html="barcode(infoD.billNo)"></div>
          </td>
        </tr>
        <tr>
          <td colspan="2">
            <p><span style="margin-left:20mm">{{(new Date()).getTime()|formatDate('M月d日')}}</span><span
              style="margin-left:50mm">{{containerTotal}}</span></p>
          </td>
        </tr>
      </table>
    </div>
  </lodop-print-page>
</template>
<script>
import jsBarcode from 'jsbarcode'
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import { printSasExpInfo } from '@/api/entry/exportServicePrint'

export default {
  name: 'PageManifest',
  components: {
    LodopPrintPage,
  },
  props: {
    param: {
      type: Object,
      default: () => ({ seqNo: '', oid: '' }),
    },
  },
  data () {
    return {
      loading: false,
      infoD: {},
    }
  },
  computed: {
    barcode () {
      return (text) => {
        if (text) {
          const img = document.createElement('img')
          jsBarcode(img, text, {
            margin: 0,
            format: 'CODE128',
            text: text,
            textMargin: 0,
            height: 30,
            fontOptions: 'bold',
            displayValue: true,
          })
          return img.outerHTML
        } else {
          return ''
        }
      }
    },
    containerTotal () {
      const list = this.infoD.sasContainerList || []
      return list.length ? `${list.length}x${list[0].containerSize}` : ''
    },
  },
  watch: {
    param () {
      this.fetchData()
    },
  },
  methods: {
    fetchData () {
      if (this.param.oid) {
        this.loading = true
        printSasExpInfo(this.param.oid).then(res => {
          this.infoD = res.data
        }).finally(() => {
          this.loading = false
        })
      }
    },
  },
  mounted () {
    this.fetchData()
  },
}
</script>
