<template>
  <x-enterindex-group class="bill--box">
    <el-form
      ref="vcForm"
      size="mini"
      label-width="150px"
      :disabled="readonly"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <fieldset class="fieldset">
        <div class="fieldset__title">添加原产地</div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="序号" prop="oriSeqNo">
              <el-input v-model.trim="formD.oriSeqNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原产地" prop="oriCountry">
              <x-filter-select
                v-model.trim="formD.oriCountry"
                v-x-enterindex="1"
                :list="optionDataSource.codCusCountryNew"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </fieldset>
    </el-form>
  </x-enterindex-group>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import validateRules from '@/utils/validateRules'
import { objectFill } from '@/utils/commonFn'
import { addZcImpOric } from '@/api/crrc/impExpOri'
import XFilterSelect from '@/components/XFilterSelect'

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
        dataNo: '',
      }),
    },
  },
  data () {
    return {
      formD: {
        oid: '',
        dataNo: '',
        oriSeqNo: '', // 序号
        oriCountry: '', // 原产地
      },
      rulesD: {
        oriCountry: validateRules('required'),
      },
      optionDataSource: {
        codCusCountryNew: [], // 原产国（地区）
      },
    }
  },
  methods: {
    fetchData () {
      if (this.params.oid) {
        objectFill(this.formD, this.params)
      } else {
        this.reset({
          oid: '',
          dataNo: this.params.dataNo,
        })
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
        const res = await addZcImpOric({ ...this.params, ...this.formD })
        objectFill(this.formD, res.data)
        return res
      } catch (e) {
        return Promise.reject(e)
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
