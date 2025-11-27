<template>
  <el-form
    ref="vcForm"
    label-width="140px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group class="fieldset">
      <div class="fieldset__title">征免税证明表头</div>
      <el-row>
        <el-col :span="8">
          <el-form-item label="收发货人" prop="ownerCoScc">
            <el-input v-model.trim="formD.ownerCoScc" v-x-enterindex="1" placeholder="企业18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="ownerCode">
            <el-input v-model="formD.ownerCode" v-x-enterindex="1" placeholder="企业10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="ownerName">
            <el-input v-model.trim="formD.ownerName" v-x-enterindex="1" placeholder="企业名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="货物是否已向海关申报进口" prop="declGoodsFlag" label-width="180px">
            <el-input v-model.trim="formD.declGoodsFlag" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政策依据" prop="apprReason">
            <el-input v-model.trim="formD.apprReason" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申请形式" prop="zmApplyType">
            <x-filter-select
              v-model.trim="formD.zmApplyType"
              v-x-enterindex="1"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="进出口岸" prop="iePort">
            <x-filter-select
              v-model="formD.iePort"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCustomsrel"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="进（出）口标志" prop="ieFlag">
            <x-filter-select
              v-model="formD.ieFlag"
              v-x-enterindex="1"
              :list="localDataSource.ieFlag"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成交方式" prop="transMode">
            <x-filter-select
              v-model="formD.transMode"
              v-x-enterindex="1"
              :list="optionDataSource.codCusTrans"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="运费/率" prop="feeRate">
            <x-filter-select
              v-model="formD.feeMark"
              v-x-enterindex="1"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.feeCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.feeRate" v-x-enterindex="1" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.feeCurr"
              v-x-enterindex="1"
              placeholder="币制"
              :disabled="formD.feeMark === '1'"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="保费/率" prop="insurRate">
            <x-filter-select
              v-model="formD.insurMark"
              v-x-enterindex="1"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.insurCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.insurRate" v-x-enterindex="1" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.insurCurr"
              v-x-enterindex="1"
              placeholder="币制"
              :disabled="formD.insurMark === '1'"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="杂费/率" prop="otherMark">
            <x-filter-select
              v-model="formD.otherMark"
              v-x-enterindex="1"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.otherCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.otherRate" v-x-enterindex="1" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.otherCurr"
              v-x-enterindex="1"
              placeholder="币制"
              :disabled="formD.otherMark === '1'"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="联系人" prop="contactor">
            <el-input v-model.trim="formD.contactor" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="手机" prop="contactCellphone">
            <el-input v-model.trim="formD.contactCellphone" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="固定电话" prop="contactPhone">
            <el-input v-model.trim="formD.contactPhone" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import validateRules from '@/utils/validateRules'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcJms/localDataSource'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  data () {
    return {
      formD: {
        ownerCoScc: '', // 收发货人企业社会信用代码
        ownerCode: '', // 收发货人企业代码(海关编码)
        ownerName: '', // 收发货人企业名称
        declGoodsFlag: '', // 货物是否已向海关申报进口
        apprReason: '', // 政策依据
        iePort: '', // 进出口岸
        ieFlag: '', // 进（出）口标志
        transMode: '', // 成交方式
        feeMark: '', // 运费标记（1：率；2：单价；3：总）
        feeRate: '', // 运费/率
        feeCurr: '', // 运费币制
        insurMark: '', // 保费标志（1：率；2：单价；3：总）
        insurRate: '', // 保费/率
        insurCurr: '', // 保险费币制
        otherMark: '', // 杂费标志（1：率；2：单价；3：总）
        otherRate: '', // 杂费/率
        otherCurr: '', // 杂费币制
        contactor: '', // 联系人
        contactCellphone: '', // 手机
        contactPhone: '', // 固定电话
        zmApplyType: '' // 申请形式
      },
      rulesD: {
        // 收发货人企业社会信用代码
        ownerCoScc: validateRules('entCodeScc'),
        // 收发货人企业代码(海关编码)
        ownerCode: validateRules('entCode'),
        // 手机
        contactCellphone: validateRules('mobile')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  }
}
</script>
