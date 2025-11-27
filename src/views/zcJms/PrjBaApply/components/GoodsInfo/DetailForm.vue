<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="120px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="商品序号" prop="gno">
            <el-input v-model.trim="formD.gno" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="订单编号" prop="purOrdNo">
            <el-input v-model.trim="formD.purOrdNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="物资编码" prop="goodsNo">
            <el-input v-model.trim="formD.goodsNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col class="with-btn-box" :span="8">
          <el-form-item label="商品编码" prop="codeTS">
            <el-input v-model.trim="formD.codeTS" v-x-enterindex="1"></el-input>
          </el-form-item>
          <el-button type="primary" icon="el-icon-more" size="mini" circle></el-button>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称" prop="gname">
            <el-input v-model.trim="formD.gname" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="规格型号" prop="gmodel">
            <el-input v-model.trim="formD.gmodel" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申报数量" prop="gqty">
            <el-input v-model.trim="formD.gqty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="gunit">
            <x-autocomplete
              v-model="formD.gunit"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品总价" prop="tradeTotal">
            <el-input v-model.trim="formD.tradeTotal" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="币制" prop="tradeCurr">
            <x-autocomplete
              v-model="formD.tradeCurr"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产国（地区）" prop="originCountry">
            <el-input v-model.trim="formD.originCountry" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="进口报关单号" prop="entryId">
            <el-input v-model.trim="formD.entryId" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="进口放行日期" prop="passDate">
            <el-input v-model.trim="formD.passDates" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="货物监管年限" prop="gdsYear">
            <el-input v-model.trim="formD.gdsYear" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </x-enterindex-group>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import validateRules from '@/utils/validateRules'
import { objectFill } from '@/utils/commonFn'
import { getZcJmsPrjbaset } from '@/api/crrc/zcJmsPrjbaset'
import {
  selectZcJmsPrjbalistById,
  addZcJmsPrjbalist,
  updateZcJmsPrjbalist
} from '@/api/crrc/zcJmsPrjbalist'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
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
        dataNo: '',
        gno: '', // 商品序号
        purOrdNo: '', // 订单编号
        goodsNo: '', // 物资编码
        codeTS: '', // 商品编码
        gname: '', // 商品名称
        gmodel: '', // 规格型号
        gqty: '', // 申报数量
        gunit: '', // 计量单位
        tradeTotal: '', // 商品总价
        tradeCurr: '', // 币制
        originCountry: '', // 原产国（地区）
        entryId: '', // 进口报关单号
        passDate: '', // 进口放行日期
        passDates: '', // 进口放行日期（多个）
        gdsYear: '' // 货物监管年限
      },
      rulesD: {
        // 有效日期
        limitDate: validateRules('required'),
        // 商品名称
        gname: validateRules('required'),
        // 申报数量
        gqty: validateRules('required'),
        // 计量单位
        gunit: validateRules('required'),
        // 商品总价
        tradeTotal: validateRules('required'),
        // 币制
        tradeCurr: validateRules('required')
      },
      optionDataSource: {
        codCusCountryNew: [], // 原产国（地区）
        codCusUnit: [], // 计量单位
        codCusCurr: [] // 币制代码
      }
    }
  },
  methods: {
    async fetchData () {
      if (this.params.oid) {
        const res = await selectZcJmsPrjbalistById(this.params.oid)
        objectFill(this.formD, res.data)
      } else {
        this.reset()
      }
    },

    reset (data) {
      return new Promise(resolve => {
        this.$refs.vcForm.resetFields()
        this.$nextTick(() => {
          getZcJmsPrjbaset().then(res => {
            objectFill(this.formD, res.data, { dataNo: this.params.dataNo }, data)
            resolve()
          })
        })
      })
    },

    async copy (data) {
      await this.reset(data)
      return addZcJmsPrjbalist(this.formD)
    },

    async save () {
      try {
        await this.validate()
        const saveFn = this.params.oid ? updateZcJmsPrjbalist : addZcJmsPrjbalist
        const res = await saveFn({ ...this.formD, ...this.params })
        objectFill(this.formD, res.data)
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    }
  },

  mounted () {
    this.$watch('params', (v) => {
      this.fetchData()
    }, { deep: true, immediate: true })
  }
}
</script>
