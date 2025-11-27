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
          <el-form-item label="序号" prop="gno">
            <el-input v-model.trim="formD.gno" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称（英文）" prop="gnameE">
            <el-input v-model.trim="formD.gnameE" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称（中文）" prop="gname">
            <el-input v-model.trim="formD.gname" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产国（英文）" prop="originCountryE">
            <el-input v-model.trim="formD.originCountryE" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产国（中文）" prop="originCountry">
            <el-input v-model.trim="formD.originCountry" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报数量" prop="qty">
            <el-input v-model.trim="formD.qty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="unit">
            <x-filter-select v-model.trim="formD.unit" v-x-enterindex="1" :list="optionDataSource.codCusUnit" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="重量（KG）" prop="gweight">
            <el-input v-model.trim="formD.gweight" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成交币制（英文）" prop="currE">
            <el-input v-model.trim="formD.currE" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成交币制（中文）" prop="curr">
            <el-input v-model.trim="formD.curr" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报单价" prop="qprice">
            <el-input v-model.trim="formD.qprice" v-x-enterindex="1"></el-input>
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
import api from '@/api/crrc/zcAtaComelist'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: { XFilterSelect, XEnterindexGroup },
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
        dataNo: '',
        oid: '',
        gno: '', // 序号
        gnameE: '', // 商品名称（英文）
        gname: '', // 商品名称（中文）
        originCountryE: '', // 原产国（英文）
        originCountry: '', // 原产国（中文）
        qty: '', // 申报数量
        unit: '', // 计量单位
        gweight: '', // 重量（KG）
        currE: '', // 成交币制（英文）
        curr: '', // 成交币制（中文）
        qprice: '' // 申报单价
      },
      rulesD: {
        gnameE: validateRules('required'),
        gname: validateRules('required'),
        originCountryE: validateRules('required'),
        qty: validateRules('required'),
        unit: validateRules('required'),
        gweight: validateRules('required'),
        currE: validateRules('required'),
        curr: validateRules('required'),
        qprice: validateRules('required')
      },
      optionDataSource: {
        // codCusCountryNew: [], // 原产国（地区）
        codCusUnit: [] // 计量单位
      }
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
    }
  },

  mounted () {
    this.$watch('params', (v) => {
      this.fetchData()
    }, { deep: true, immediate: true })
  }
}
</script>
