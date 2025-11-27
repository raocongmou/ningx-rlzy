<template>
  <div class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      labelWidth="140px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="序号" prop="gno">
            <el-input v-model.trim="formD.gno" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否非货物项" prop="goodsItemFlag">
            <el-input v-model.trim="formD.goodsItemFlag" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="HS编码" prop="hsCode">
            <el-input v-model.trim="formD.hsCode" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产地标准" prop="oriCriteria">
            <el-input v-model.trim="formD.oriCriteria" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产地标准辅助项" prop="oriCriteriaRef">
            <el-input v-model.trim="formD.oriCriteriaRef" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="非原产成份" prop="icompPrpr">
            <el-input v-model.trim="formD.icompPrpr" disabled>
              <template #suffix><span style="color:#5a5a5a">%</span></template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="货物中文名称" prop="goodsName">
            <el-input v-model.trim="formD.goodsName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="货物英文名称" prop="goodsNamee">
            <el-input v-model.trim="formD.goodsNamee" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="包装件数" prop="packQty">
            <el-input v-model.trim="formD.packQty" disabled></el-input>
            <el-input v-model.trim="formD.packUnit" disabled placeholder="英文单位"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数量／重量单位" prop="goodsQty">
            <el-input v-model.trim="formD.goodsQty" disabled></el-input>
            <el-input v-model.trim="formD.goodsUnite" disabled placeholder="英文单位"></el-input>
            <x-filter-select v-model="formD.goodsUnit" :list="optionDataSource.codCusUnit" disabled
                             placeholder="中文单位" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="货物描述" prop="producer">
            <el-input v-model.trim="formD.producer" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="辅助数量／单位" prop="goodsQtyRef">
            <el-input v-model.trim="formD.goodsQtyRef" disabled></el-input>
            <el-input v-model.trim="formD.goodsUnitRef" disabled placeholder="英文单位"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="第二辅助数量／单位" prop="secdGoodsQtyRef">
            <el-input v-model.trim="formD.secdGoodsQtyRef" disabled></el-input>
            <el-input v-model.trim="formD.secdGoodsUnitRef" disabled placeholder="英文单位"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="发票单价" prop="invPrice">
            <el-input v-model.trim="formD.invPrice" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="（FOB）发票金额" prop="invValue">
            <el-input v-model.trim="formD.invValue" disabled></el-input>
            <x-filter-select v-model="formD.invUnit" :list="optionDataSource.codCusCurr" disabled
                             placeholder="币制" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="FOB值（美元）" prop="fobValue">
            <el-input v-model.trim="formD.fobValue" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="生产企业代码" prop="ciqRegNo">
            <el-input v-model.trim="formD.ciqRegNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="生产企业名称" prop="prdcetpsName">
            <el-input v-model.trim="formD.prdcetpsName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系人" prop="prdcetpsConcer">
            <el-input v-model.trim="formD.prdcetpsConcer" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系电话" prop="prdcetpsTel">
            <el-input v-model.trim="formD.prdcetpsTel" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import formMixin from '@/mixins/formMixin'
import { objectFill } from '@/utils/commonFn'
import { selectZcOriCertBodyById } from '@/api/crrc/zcOriCertHead'

export default {
  mixins: [formMixin],
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        dataNo: ''
      })
    }
  },
  data () {
    return {
      formD: {
        oid: '',
        gno: '', // 序号
        goodsItemFlag: '', // 是否非货物项
        hsCode: '', // HS编码
        oriCriteria: '', // 原产地标准
        oriCriteriaRef: '', // 原产地标准辅助项
        icompPrpr: '', // 非原产成份
        goodsName: '', // 货物中文名称
        goodsNamee: '', // 货物英文名称
        packQty: '', // 包装件数
        packUnit: '', // 包装计量单位
        goodsQty: '', // 数量／重量单位
        goodsUnit: '', // 数量中文计量单位
        goodsUnite: '', // 数量英文计量单位
        producer: '', // 货物描述
        goodsQtyRef: '', // 辅助数量／单位
        goodsUnitRef: '', // 辅助数量英文单位
        secdGoodsQtyRef: '', // 第二辅助数量／单位
        secdGoodsUnitRef: '', // 第二辅助数量英文单位
        invPrice: '', // 发票单价
        invValue: '', // （FOB）发票金额
        invUnit: '', // （FOB）发票货币单位
        fobValue: '', // FOB值（美元）
        ciqRegNo: '', // 生产企业代码
        prdcetpsName: '', // 生产企业名称
        prdcetpsConcer: '', // 联系人
        prdcetpsTel: '' // 联系电话
      },
      rulesD: {},
      optionDataSource: {
        codCusCurr: [], // 币制代码
        codCusUnit: [] // 计量单位
      }
    }
  },
  methods: {
    fetchData () {
      if (this.params.oid) {
        selectZcOriCertBodyById(this.params.oid).then(res => {
          objectFill(this.formD, res.data)
        })
      } else {
        this.reset()
      }
    },

    reset (data) {
      return new Promise(resolve => {
        this.$refs.vcForm.resetFields()
        this.$nextTick(() => {
          objectFill(this.formD, { dataNo: this.params.dataNo }, data)
          resolve()
        })
      })
    }
  },

  mounted () {
    this.$watch('params', (v) => {
      this.fetchData()
    }, { deep: true, immediate: true })
  }
}
</script>
