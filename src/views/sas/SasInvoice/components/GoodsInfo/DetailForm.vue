<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="140px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="序号" prop="itemNo">
            <el-input v-model.trim="formD.itemNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称" prop="gname">
            <el-input v-model.trim="formD.gname" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="规格型号" prop="gmodel">
            <el-input v-model.trim="formD.gmodel" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="decUnit">
            <x-filter-select v-model.trim="formD.decUnit" disabled :list="optionDataSource.codCusUnit" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数量" prop="decQty">
            <el-input v-model.trim="formD.decQty" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单价" prop="decPrice">
            <el-input v-model.trim="formD.decPrice" v-x-enterindex="1" type="number" @change="handleChangeDecPrice" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总金额" prop="decAmt">
            <el-input v-model.trim="formD.decAmt" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="币制" prop="decCurr">
            <x-filter-select v-model.trim="formD.decCurr" disabled :list="localDataSource.decCurr" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单价（CNY）" prop="priceCny">
            <el-input v-model.trim="formD.priceCny" v-x-enterindex="1" type="number"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总金额（CNY）" prop="amtCnyl">
            <el-input v-model.trim="formD.amtCnyl" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="汇率" prop="currRate">
            <el-input v-model.trim="formD.currRate" v-x-enterindex="1" type="number" @change="handleCny"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注" prop="rmk">
            <el-input v-model.trim="formD.rmk" v-x-enterindex="1"></el-input>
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
import api from '@/api/sas/sasInvDt'
import XFilterSelect from '@/components/XFilterSelect'
import localDataSource from '@/views/sas/SasInvoice/localDataSource'

export default {
  components: { XFilterSelect, XEnterindexGroup },
  directives: {
    XEnterindex,
  },
  mixins: [formMixin],
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        seqNo: '',
      }),
    },
  },
  data () {
    return {
      formD: {
        seqNo: '',
        oid: '',
        itemNo: '', // 序号
        gname: '', // 商品名称
        gmodel: '', // 规格型号
        decUnit: '', // 计量单位
        decQty: '', // 数量
        decPrice: '', // 单价
        decAmt: '', // 总金额
        decCurr: '', // 币制
        priceCny: '', // 单价（CNY）
        amtCnyl: '', // 总金额（CNY）
        currRate: '', // 汇率
        rmk: '', // 备注
      },
      rulesD: {
        decPrice: validateRules('required'), // 单价
        priceCny: validateRules('required'), // 单价（CNY）
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusUnit: [], // 计量单位
        codCusCurr: [], // 币制代码
      },
    }
  },
  methods: {
    fetchData () {
      if (this.params.oid) {
        api.queryById(this.params.oid).then(res => {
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
          objectFill(this.formD, data)
          resolve()
        })
      })
    },

    async copy (data) {
      await this.reset(data)
      console.log('copy====', data, this.formD)
      return api.insert({ ...this.formD })
    },

    async save () {
      try {
        await this.validate()
        const saveFn = this.params.oid ? api.update : api.insert
        const res = await saveFn({ ...this.formD, ...this.params })
        objectFill(this.formD, res.data)
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },

    // 单价
    handleChangeDecPrice () {
      const { decPrice, decQty } = this.formD
      this.formD.decAmt = +decPrice * +decQty
      this.handleCny()
    },

    // 计算 单价（CNY）、总金额（CNY）
    handleCny () {
      const { decPrice, currRate, decQty } = this.formD
      if (decPrice && currRate) {
        this.formD.priceCny = (+decPrice * +currRate)
        this.formD.amtCnyl = this.formD.priceCny * +decQty
      }
    },
  },

  mounted () {
    this.$watch('params', (v) => {
      this.fetchData()
    }, { deep: true, immediate: true })
  },
}
</script>
