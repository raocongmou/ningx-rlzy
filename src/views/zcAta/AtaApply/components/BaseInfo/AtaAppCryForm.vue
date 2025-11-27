<template>
  <x-enterindex-group
    class="bill--box"
    style="margin-bottom: 20px"
    >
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
        <el-col class="with-btn-box" :span="8">
          <el-form-item label="项号" prop="gNo">
            <el-input v-model.trim="formD.gNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="16">
          <el-form-item label="临时进口国/地区" prop="tempInCountry">
              <x-filter-select
                v-model.trim="formD.tempInCountry"
                v-x-enterindex="1"
                :disabled="readonly"
                :list="optionDataSource.codCusCountry"
                />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="货物用途" prop="gdsUse">
            <x-filter-select
              v-model.trim="formD.gdsUse"
              v-x-enterindex="1"
              :disabled="readonly"
              :list="localDataSource.gdsUse"
              />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="具体描述" prop="gdsUseDes">
            <el-input v-model.trim="formD.gdsUseDes" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

    </el-form>
  </x-enterindex-group>
</template>

<script>
import localDataSource from '@/views/zcAta/localDataSource'
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import validateRules from '@/utils/validateRules'
import { objectFill } from '@/utils/commonFn'
import {
  selectAtaAppCryById,
  addAtaAppCry,
  updateAtaAppCry
} from '@/api/crrc/zcAtaAppCry'

export default {
  name: 'AtaAppCryForm',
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
        dataNo: '' // 表头id
      })
    }
  },
  data () {
    return {
      formD: {
        oid: '',
        dataNo: '', // 备案单据编号
        gNo: '', // 项号
        tempInCountry: '', // 临时进口国/地区
        gdsUse: '', // 货物用途
        gdsUseDes: ''// 具体描述
      },
      rulesD: {
        tempInCountry: validateRules('required'),
        gdsUse: validateRules('required'),
        gdsUseDes: validateRules('required')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [] // 国别地区
      }
    }
  },
  methods: {
    async fetchData () {
      if (this.params.oid) {
        const res = await selectAtaAppCryById(this.params.oid)
        objectFill(this.formD, res.data)
      } else {
        this.reset()
      }
    },

    reset (data) {
      return new Promise(resolve => {
        this.$refs.vcForm.resetFields()
      })
    },

    async copy (data) {
      await this.reset(data)
      return addAtaAppCry(this.formD)
    },

    async save () {
      try {
        await this.validate()
        const saveFn = this.params.oid ? updateAtaAppCry : addAtaAppCry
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
