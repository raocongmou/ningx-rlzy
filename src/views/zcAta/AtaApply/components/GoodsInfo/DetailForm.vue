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
        <el-col :span="24">
          <el-form-item label="项号" prop="gno" label-width="240px">
            <el-input v-model.trim="formD.gno" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="货物品名、标记及号码（中文）" prop="gname" label-width="240px">
            <el-input v-model.trim="formD.gname" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="货物品名、标记及号码（英文）" prop="gnameE" label-width="240px">
            <el-input v-model.trim="formD.gnameE" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="数量" prop="gqty">
            <el-input v-model.trim="formD.gqty" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数量单位" prop="gunit">
            <x-filter-select
              v-model.trim="formD.gunit"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="重量或体积" prop="gwetVol">
            <el-input v-model.trim="formD.gwetVol" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="计量单位" prop="wunit">
            <x-filter-select
              v-model.trim="formD.wunit"
              v-x-enterindex="1"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="价值（CNY）" prop="gtotal">
            <el-input v-model.trim="formD.gtotal" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="原产国" prop="originCountry">
            <x-filter-select
              v-model.trim="formD.originCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountryNew"
            />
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
import { getZcAtaAppset } from '@/api/crrc/zcAtaAppset'
import api from '@/api/crrc/zcAtaApplist'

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
        gno: '', // 项号
        gname: '', // 货物品名、标记及号码（中文）
        gnameE: '', // 货物品名、标记及号码（英文）
        gqty: '', // 数量
        gunit: '', // 数量单位
        gwetVol: '', // 重量或体积
        wunit: '', // 计量单位
        gtotal: '', // 价值（CNY）
        originCountry: '' // 原产国
      },
      rulesD: {
        gname: validateRules('required'),
        gnameE: validateRules('required'),
        gqty: validateRules('required'),
        gunit: validateRules('required'),
        gwetVol: validateRules('required'),
        wunit: validateRules('required'),
        gtotal: validateRules('required'),
        originCountry: validateRules('required')
      },
      optionDataSource: {
        codCusCountryNew: [], // 原产国（地区）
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
          getZcAtaAppset().then(res => {
            objectFill(this.formD, res.data, { dataNo: this.params.dataNo }, data)
            resolve()
          })
        })
      })
    },

    async copy (data) {
      await this.reset(data)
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
