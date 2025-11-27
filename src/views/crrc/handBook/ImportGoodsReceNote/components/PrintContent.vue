<template>
  <div class="pp-box">
    <h4 class="pp-title pp-mb-2">装箱单&到货签收单</h4>
    <table class="pp-field-table pp-mb-2 pp-text-xs">
      <tbody>
      <tr>
        <th style="width: 7em;">项目号：</th>
        <td>{{ infoD.pronname }}</td>
        <th style="width: 10em;">代理公司：</th>
        <td>{{ infoD.entName }}</td>
      </tr>
      <tr>
        <th>车 号：</th>
        <td></td>
        <th>联系人&电话：</th>
        <td>{{ infoD.contacCo }}</td>
      </tr>
      <tr>
        <th>合同号：</th>
        <td>{{ infoD.conNo }}</td>
        <th>运输商：</th>
        <td>{{ infoD.entName }}</td>
      </tr>
      <tr>
        <th>发货地点：</th>
        <td>{{ infoD.destinationPortName }}</td>
        <th>运输联系人&电话：</th>
        <td>{{ infoD.telCo }}</td>
      </tr>
      <tr>
        <th>到货地点：</th>
        <td>{{ infoD.factoryTakeAddress }}</td>
        <th>提货日期：</th>
        <td>{{ infoD.deliveryTime }}</td>
      </tr>
      <tr>
        <th></th>
        <th></th>
        <th>到货日期：</th>
        <td>{{ infoD.farrivaldate }}</td>
      </tr>
      <tr>
        <th rowspan="2">入库方式：</th>
        <td>{{ infoD.abbrTrade }}</td>
        <th>交接单号：</th>
        <td>{{ infoD.fbizNo }}</td>
      </tr>
      </tbody>
    </table>

    <div class="pp-text-bold">总箱数：共{{ infoD.totalBoxNum }}箱</div>
    <p class="pp-my-0">
      备 注：1．需在本表中列出所交付的每一项物料，且每一种物料号在本表中只允许出现一次，并按物料号大小按升序进行排列。2．本通知至少在到货前1日提交采购人员确认。
    </p>
    <div class="pp-text-bold">装箱说明：</div>
    <div> 1.按计划发货</div>

    <table class="pp-table pp-table--border">
      <thead>
      <tr>
        <th>序号</th>
        <th>包装箱号</th>
        <th>包装箱数</th>
        <th>物料号</th>
        <th>物料名称</th>
        <th>订单编号</th>
        <th>数量/单位</th>
        <th>进口商品所属项目</th>
        <th>净重(kg)</th>
        <th>毛重(kg)</th>
        <th>备注</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(item) in listD" :key="item.id">
        <td>{{ item.itemNo }}</td>
        <td>{{ item.containerId }}</td>
        <!--item.boxNum-->
        <td></td>
        <td>{{ item.gdsMtno }}</td>
        <td>{{ item.gdsNm }}</td>
        <td>{{ item.entPoNo }}</td>
        <td>{{ item.dclQty }} / {{ item.dclUnitcd }}</td>
        <td>{{ item.pronname }}</td>
        <td>{{ item.netWt }}</td>
        <td>{{ item.grossWt }}</td>
        <td>{{ item.fbizNo }}</td>
      </tr>
      </tbody>
      <tfoot>
      <tr>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td colspan="2">合计：共{{ infoD.totalBoxNum }}箱</td>
        <td></td>
        <td></td>
        <td>{{ totalNetWt }}KGS</td>
        <td>{{ totalGrossWt }}KGS</td>
        <td></td>
      </tr>
      </tfoot>
    </table>

    <div class="pp-row">
      <div class="pp-col-6" style="padding: 5%">
        <div class="pp-field">
          <span class="pp-field-tit">采购人员：</span>
          <span class="pp-field-val">{{ infoD.totalScore }}</span>
        </div>
        <div class="pp-field">
          <span class="pp-field-tit">关务人员：</span>
          <span class="pp-field-val">{{ infoD.tumbleScore }}</span>
        </div>
        <div class="pp-field">
          <span class="pp-field-tit">物流人员：</span>
          <span class="pp-field-val">{{ infoD.accompanyingName }}</span>
        </div>
        <div>一式三份（采购员、关务人员留存）</div>
      </div>
    </div>
  </div>
</template>

<script>
import { printList } from '@/api/sas/noticeArrival'

export default {
  name: 'PrintContent',
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
      }),
    },
  },
  data () {
    return {
      infoD: {},
      listD: [],
    }
  },
  computed: {
    totalNetWt () {
      return this.listD.reduce((total, item) => item.netWt + total, 0)
      // return this.infoD.sumNetWt
    },
    totalGrossWt () {
      // return this.listD.reduce((total, item) => item.grossWt + total, 0)
      // return this.infoD.sumGrossWt
      return this.infoD.totalGrossWt
    },
  },
  methods: {
    fetchData () {
      printList(this.params).then(res => {
        this.infoD = res.data[0][0] || {}
        this.listD = res.data[1] || []
      })
    },
  },
  mounted () {
    this.fetchData()
  },
}
</script>
