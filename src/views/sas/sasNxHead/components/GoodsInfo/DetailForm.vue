<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="120px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="序号" prop="gdsSeqNo">
            <el-input v-model.trim="formD.gdsSeqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备案序号" prop="purtuceGdsNo">
            <el-input onkeyup="this.value=this.value.replace(/[^\d]/g,'');" v-model.trim="formD.purtuceGdsNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备案料号" prop="purtuceMnto">
            <el-input v-model.trim="formD.purtuceMnto" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="商品编码" prop="purtuceCode">
            <el-input v-model.trim="formD.purtuceCode" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称" prop="purtuceNm">
            <el-input v-model.trim="formD.purtuceNm" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品规格" prop="purtuceModel">
            <el-input v-model.trim="formD.purtuceModel" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申报单位" prop="purtuceUnit">
            <el-input v-model.trim="formD.purtuceUnit" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="法定第一单位" prop="purtuceUnit1">
            <x-filter-select
              disabled
              v-model.trim="formD.purtuceUnit1"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="法定第二单位" prop="purtuceUnit2">
            <x-filter-select
              v-model.trim="formD.purtuceUnit2"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申报数量" prop="qty">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="formD.qty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="法定第一数量" prop="firstQty">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="formD.firstQty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="法定第二数量" prop="secondQty">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="formD.secondQty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申报单价" prop="price">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="formD.price" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报总金额" prop="amt">
            <el-input v-model.trim="formD.amt" v-x-enterindex="1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报币制" prop="purtuceCurr">
            <x-filter-select
              v-model.trim="formD.purtuceCurr"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="原产国" prop="tradeCountry">
            <x-filter-select
              v-model.trim="formD.tradeCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountryNew"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="毛重" prop="grossWt">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="formD.grossWt" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="净重" prop="netWt">
            <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model="formD.netWt"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="rmk">
            <el-input v-model="formD.rmk"></el-input>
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
import * as api from '@/api/sas/sasNxList'
import calculator from '@/utils/calculator'

export default {
  components: { XEnterindexGroup },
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
    action: String
  },
  data () {
    return {
      formD: {
        oid: '',
        gdsSeqNo: '',
        purtuceGdsNo: '',
        purtuceMnto: '',
        purtuceCode: '',
        purtuceNm: '',
        purtuceModel: '',
        purtuceUnit: '',
        purtuceUnit1: '',
        purtuceUnit2: '',
        qty: '',
        firstQty: '',
        secondQty: '',
        price: '',
        amt: '',
        purtuceCurr: '',
        tradeCountry: '',
        grossWt: '',
        netWt: '',
        rmk: '',
      },
      rulesD: {
        purtuceGdsNo: validateRules('required'),
        qty: validateRules('required'),
        firstQty: validateRules('required'),
        purtuceCurr: validateRules('required'),
        tradeCountry: validateRules('required'),
        secondQty: [],
      },
      optionDataSource: {
        codCusCountryNew: [], // 原产国（地区）
        codCusUnit: [], // 计量单位
        codCusCurr: [], // 币制代码
      },
    }
  },
  methods: {
    fetchData () {
      if (this.params.oid) {
        api.selectById(this.params.oid).then(res => {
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
          // console.log('data:', data, this.formD, { seqNo: this.params.seqNo }, this.params.seqNo)
          if (!data) {
            if (this.action === 'add') this.formD.purtuceCurr = '142'
            else this.formD.purtuceCurr = ''
          }
          objectFill(this.formD, data)
          // objectFill(this.formD, { seqNo: this.params.seqNo }, data)
          // console.log('reset', this.formD, { seqNo: this.params.seqNo }, data)
          resolve()
        })
      })
    },

    async copy (data) {
      await this.reset(data)
      console.log('copy====', data, this.formD)
      return api.insert({ ...this.formD, seqNo: this.params.seqNo, userType: this.$store.getters.menuKey })
    },

    async save () {
      try {
        await this.$refs.vcForm.validate()
        const saveFn = this.params.oid ? api.update : api.insert
        const res = await saveFn({ ...this.formD, ...this.params })
        objectFill(this.formD, res.data)
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },
    handleTotal () {
      const { price, qty } = this.formD
      if (!price || !qty) return
      this.formD.amt = +calculator(price).mul(qty)
    }
  },
  watch: {
    'formD.price' () {
      this.handleTotal()
    },
    'formD.qty' () {
      this.handleTotal()
    },
    'formD.purtuceUnit2' (val) {
      if (val) this.rulesD.secondQty = validateRules('required')
      else this.rulesD.secondQty = []
    },
  },
  mounted () {
    this.$watch('params', (v) => {
      console.log('params', v)
      this.fetchData()
    }, { deep: true, immediate: true })
  },
}
</script>
