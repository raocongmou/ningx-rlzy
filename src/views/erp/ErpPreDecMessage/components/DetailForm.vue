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
          <el-form-item label="序号" prop="gdsSeqno">
            <el-input v-model.trim="formD.gdsSeqno" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="往来企业编码" prop="ownerCode">
            <el-input v-model.trim="formD.ownerCode" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="往来企业名称" prop="ownerName">
            <el-input v-model.trim="formD.ownerName" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="主管海关" prop="masterCuscd">
            <x-filter-select
              v-model="formD.masterCuscd"
              v-x-enterindex="1"
              size="mini"
              :list="optionDataSource.codCusCustomsfec"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="往来企业银行账号" prop="ownerBankNo">
            <el-input v-model.trim="formD.ownerBankNo" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="往来企业银行名称" prop="ownerBankName">
            <el-input v-model.trim="formD.ownerBankName" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="note">
            <el-input v-model.trim="formD.note" v-x-enterindex="1"></el-input>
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
import {
  selectErpPreDecMessageById,
  addErpPreDecMessage,
  updateErpPreDecMessage
} from '@/api/erp/erpPreDecMessage'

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
        oid: ''
      })
    }
  },
  data () {
    return {
      formD: {
        gdsSeqno: '', // 序号
        ownerCode: '', // 往来企业编码
        ownerName: '', // 往来企业名称
        masterCuscd: '', // 主管海关
        ownerBankNo: '', // 往来企业银行账号
        ownerBankName: '', // 往来企业银行名称
        note: '' // 备注
      },
      rulesD: {
        // 往来企业编码
        ownerCode: validateRules('required'),
        // 往来企业名称
        ownerName: validateRules('required'),
        // 主管海关
        masterCuscd: validateRules('required')
      },
      optionDataSource: {
        codCusCustomsfec: [] // 主管海关
      }
    }
  },
  methods: {
    async fetchData () {
      if (this.params.oid) {
        const res = await selectErpPreDecMessageById(this.params.oid)
        objectFill(this.formD, res.data)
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

    async save () {
      try {
        await this.validate()
        const saveFn = this.params.oid ? updateErpPreDecMessage : addErpPreDecMessage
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
