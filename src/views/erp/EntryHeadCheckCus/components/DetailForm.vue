<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="140px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
      :validate-on-rule-change="false"
      @validate="handleValidate"
    >
      <div class="fieldset">
        <div class="fieldset__title">查获信息补充</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="报关单编号" prop="entryId">
              <el-input
                v-model.trim="formD.entryId"
                v-x-enterindex="1"
                :disabled="action==='edit'"
                @blur="handleDclTime"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报日期" prop="dclTime">
              <el-input v-model.trim="formD.dclTime" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="是否查获" prop="checkType">
              <x-filter-select
                v-model.trim="formD.checkType"
                v-x-enterindex="1"
                :list="[{id: '是', text: '是'}, {id: '否', text: '否'}]"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="查获原因说明" prop="checkNote">
              <el-input v-model.trim="formD.checkNote" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>
  </x-enterindex-group>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import validateRules from '@/utils/validateRules'
import { objectFill } from '@/utils/commonFn'
import api, { selectDclTimeByentryId, selectEntryHeadCheckCusList } from '@/api/erp/entryHeadCheckCus'
import XFilterSelect from '@/components/XFilterSelect'

const hasEntryId = {
  validator (rule, value, callback) {
    selectEntryHeadCheckCusList({ entryId: value }).then(res => {
      if (res.data.length) {
        callback(new Error(`报关单编号【${value}】已经存在`))
      } else {
        callback()
      }
    })
  },
  trigger: 'blur'
}

export default {
  components: { XFilterSelect, XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  props: {
    action: {
      type: String,
      default: 'view'
    },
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
        agentCode: '', // 申报单位代码
        agentName: '', // 申报单位名称
        overseasConsignorCode: '', // 境外收发货人代码
        overseasConsignorCname: '', // 境外收发货人名称
        entryId: '', // 报关单编号
        dclTime: '', // 申报日期
        checkType: '', // 是否查获
        checkNote: '', // 查获原因说明
        tradeCode: '', // 境内收发货人代码
        tradeName: '', // 境内收发货人名称
      },
      optionDataSource: {
        // codCusCountryNew: [], // 原产国（地区）
        codCusUnit: [] // 计量单位
      }
    }
  },
  computed: {
    rulesD () {
      const entryId = validateRules('required')
      if (this.action === 'add') {
        entryId.push(hasEntryId)
      }
      return {
        entryId,
        dclTime: validateRules('required'),
        checkType: validateRules('required'),
        checkNote: validateRules('required')
      }
    }
  },
  methods: {
    async fetchData () {
      await this.reset()
      if (this.params.oid) {
        const res = await api.queryById(this.params.oid)
        objectFill(this.formD, res.data)
      }
    },

    reset (data = {}) {
      return new Promise(resolve => {
        this.$refs.vcForm.resetFields()
        this.$refs.vcForm.clearValidate()
        this.$nextTick(() => {
          objectFill(this.formD, data)
          resolve()
        })
      })
    },

    add () {
      this.$nextTick(() => {
        this.reset(this.params)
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

    handleDclTime () {
      if (this.formD.entryId) {
        selectDclTimeByentryId(this.formD.entryId).then(res => {
          if (res.data) {
            this.formD.dclTime = res.data
          } else {
            this.$message.error(`报关单编号【${this.formD.entryId}】没找到！`)
          }
        })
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
