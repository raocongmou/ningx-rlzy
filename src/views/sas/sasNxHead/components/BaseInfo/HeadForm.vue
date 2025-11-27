<template>
  <el-form
    ref="vcForm"
    label-width="160px"
    size="mini"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <div class="fieldset">
        <el-row>
          <el-col :span="8">
            <el-form-item label="业务单据编号" prop="seqNo">
              <el-input v-model.trim="formD.seqNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="手账册编号" prop="purtuceNo">
              <!-- <el-input v-model.trim="formD.purtuceNo" v-x-enterindex="1" :disabled="readonly"></el-input> -->
              <el-select v-model="formD.purtuceNo" v-x-enterindex="1">
                <el-option v-for="(option, i) in purtuceNoDropDown" :key="i" :value="option"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申请日期" prop="dclDate">
              <el-input v-model.trim="formD.dclDate" v-x-enterindex="1" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="rmk">
              <el-input v-model.trim="formD.rmk" :disabled="readonly"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </div>

    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcAta/localDataSource'
import * as api from '@/api/sas/sasNxHead'

export default {
  name: 'headForm',
  mixins: [formMixin],
  components: {
    XEnterindexGroup,
  },
  directives: {
    XEnterindex,
  },
  props: {
    readonly: Boolean,
  },
  data () {
    return {
      formD: {
        seqNo: '',
        purtuceNo: '',
        dclDate: '',
        rmk: '',
      },
      rulesD: {},
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [], // 国别地区
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [], // 币制代码
      },
      purtuceNoDropDown: [],
    }
  },
  created () {
    this.getPurtuceNoDropDown()
  },
  methods: {
    async getPurtuceNoDropDown () {
      const data = await api.getPurtuceNoDropDown(this.$store.getters.menuKey).then(res => res.data)
      this.purtuceNoDropDown = data
    },
  }
}
</script>
