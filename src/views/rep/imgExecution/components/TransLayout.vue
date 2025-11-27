<template>
  <div class="ly-wrap">
    <div class="case-1">
      <trans-table
      :height="400"
      :columns="column1">
        <span>待归并物料</span>
      </trans-table>
    </div>
    <div class="case-2">
      <el-button type="primary" style="margin: 10px 0;">归并<i class="el-icon-d-arrow-right"></i></el-button>
      <el-button type="primary" style="margin: 10px 0;"><i class="el-icon-d-arrow-left"></i>撤销</el-button>
    </div>
    <div class="case-3">
      <div class="case-up">
         <trans-table
         :height="200"
         :columns="column2">
           <span>十位商品编码</span>
         </trans-table>
      </div>
      <div class="case-down">
         <trans-table
         :hasQuery="false"
         :hasSelection="false"
         :height="150"
         :columns="column3">
          <span>归并关系</span>
         </trans-table>
      </div>
    </div>
  </div>
</template>
<script>
import TransTable from './TransTable'
export default {
  components: {
    TransTable
  },
  data () {
    return {
      column1: [
        {
          prop: 'gdsMtno',
          label: '料号'
        },
        {
          prop: 'gdecd',
          label: '十位商品编码',
          width: '140px'
        },
        {
          prop: 'gdsNm',
          label: '商品名称'
        }
      ],
      column2: [
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号'
        },
        {
          prop: 'dclUnitcd',
          label: '申报单位'
        },
        {
          prop: 'dclCurrcd',
          label: '币制'
        }
      ],
      column3: [
        {
          prop: 'gdsSpcfModelDesc',
          label: '规格型号'
        },
        {
          prop: 'dclUnitcd',
          label: '申报单位'
        },
        {
          prop: 'dclCurrcd',
          label: '币制'
        }
      ]
    }
  }
}
</script>
<style lang="scss" scoped>
.ly-wrap{
  display: flex;
  height: 500px;
}
.ly-wrap > div {
  height: 100%;
}
.case-1{
  flex: 0 0 350px;
  padding-right: 5px;
  overflow: hidden;
}
.case-2 {
  display: flex;
  flex: auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.case-3{
  flex: 0 0 500px;
   overflow: hidden;
  padding-left: 5px;
}
</style>
