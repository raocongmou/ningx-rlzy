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
          <el-form-item label="序号" prop="gno" label-width="240px">
            <el-input v-model.trim="formD.gno" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="临时进口国/地区" prop="tempInCountry">
            <x-filter-select
              v-model.trim="formD.tempInCountry"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCountryNew"
            />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="货物用途" prop="gdsUse">
            <x-filter-select
              v-model.trim="formD.gdsUse"
              v-x-enterindex="1"
              :list="localDataSource.gdsUse"
            />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="具体描述" prop="gdsUseDes">
            <el-input v-model.trim="formD.gdsUseDes" v-x-enterindex="1"></el-input>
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
import localDataSource from '@/views/zcAta/localDataSource'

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
        DataNo: '',
        gno: '', // 序号
        tempInCountry: '', // 临时进口国/地区
        gdsUse: '', // 货物用途
        gdsUseDes: '' // 具体描述
      },
      rulesD: {
        TempInCountry: validateRules('required'),
        GdsUse: validateRules('required')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountryNew: [] // 原产国（地区）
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
