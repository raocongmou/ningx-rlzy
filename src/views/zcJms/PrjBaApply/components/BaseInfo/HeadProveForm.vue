<template>
  <el-form
    ref="vcForm"
    label-width="140px"
    size="mini"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <el-row>
        <el-col :span="8">
          <el-form-item label="免表单据编号" prop="mbDataNo">
            <el-input v-model.trim="formD.mbDataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="征免税证明编号" prop="cutId" id="cutId">
            <!--
            <el-input v-model.trim="formD.cutId" :disabled="isDisabled('cutId')" maxlength="18"></el-input>
            -->
            <el-input v-model.trim="formD.cutId" maxlength="18"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政策项目编号" prop="projectId">
            <el-input v-model.trim="formD.projectId" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="免表类型" prop="redType">
            <el-input v-model.trim="formD.redType" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="征免性质" prop="cutMode">
            <el-input v-model.trim="formD.cutMode" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="有效日期" prop="limitDate">
            <el-date-picker
              v-model.trim="formD.limitDate"
              v-x-enterindex="1"
              :disabled="isDisabled('limitDate')"
              value-format="yyyy-MM-dd HH:mm:ss"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="项目性质" prop="projectType">
            <el-input v-model.trim="formD.projectType" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="主管单位" prop="f2">
            <el-input v-model.trim="formD.f2" v-x-enterindex="1" :disabled="isDisabled('f2')"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="免税物资确认表编号" prop="cutMatId">
            <el-input v-model.trim="formD.cutMatId" v-x-enterindex="1" :disabled="isDisabled('cutMatId')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="物资确认表有效期" prop="cutMatDate">
            <el-date-picker v-model.trim="formD.cutMatDate" v-x-enterindex="1" :disabled="isDisabled('cutMatDate')"
                            value-format="yyyy-MM-dd HH:mm:ss"/>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="减免税申请人" prop="applyCoScc">
            <el-input v-model.trim="formD.applyCoScc" disabled placeholder="登录用户所属企业18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="applyCode">
            <el-input v-model="formD.applyCode" disabled placeholder="登录用户所属企业10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="applyName">
            <el-input v-model.trim="formD.applyName" disabled placeholder="登录用户所属企业名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="收发货人" prop="ownerCoScc">
            <el-input v-model.trim="formD.ownerCoScc" v-x-enterindex="1" :disabled="isDisabled('ownerCoScc')"
                      placeholder="企业18位社会信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="ownerCode">
            <el-input v-model="formD.ownerCode" v-x-enterindex="1" :disabled="isDisabled('ownerCode')"
                      placeholder="企业10位海关编码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="0" prop="ownerName">
            <el-input v-model.trim="formD.ownerName" v-x-enterindex="1" :disabled="isDisabled('ownerName')"
                      placeholder="企业名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="项目主管部门" prop="projectDept">
            <el-input v-model.trim="formD.projectDept" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="投资项目自适用产业政策条目/代码" prop="f1" label-width="220px">
            <el-input v-model.trim="formD.f1" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="货物是否已向海关申报进口" prop="declGoodsFlag" label-width="180px">
            <x-filter-select
              v-model="formD.declGoodsFlag"
              v-x-enterindex="1"
              :list="localDataSource.yesNo"
              :disabled="isDisabled('declGoodsFlag')"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="合同号" prop="contrNo">
            <el-input v-model.trim="formD.contrNo" v-x-enterindex="1" :disabled="isDisabled('contrNo')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政策依据" prop="apprReason">
            <el-input v-model.trim="formD.apprReason" v-x-enterindex="1"
                      :disabled="isDisabled('apprReason')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="许可证编号" prop="licenseNo">
            <el-input v-model.trim="formD.licenseNo" v-x-enterindex="1" :disabled="isDisabled('licenseNo')"></el-input>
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
              :disabled="isDisabled('iePort')"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="进（出）口标志" prop="ieFlag">
            <x-filter-select
              v-model="formD.ieFlag"
              v-x-enterindex="1"
              :disabled="isDisabled('ieFlag')"
              :list="localDataSource.ieFlag"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成交方式" prop="transMode">
            <x-filter-select
              v-model="formD.transMode"
              v-x-enterindex="1"
              :disabled="isDisabled('transMode')"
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
              :disabled="isDisabled('feeMark')"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.feeCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.feeRate" v-x-enterindex="1"
                      :disabled="isDisabled('feeRate')" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.feeCurr"
              v-x-enterindex="1"
              placeholder="币制"
              :disabled="isDisabled('feeCurr')"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="保费/率" prop="insurRate">
            <x-filter-select
              v-model="formD.insurMark"
              v-x-enterindex="1"
              :disabled="isDisabled('insurMark')"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.insurCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.insurRate" v-x-enterindex="1"
                      :disabled="isDisabled('insurRate')" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.insurCurr"
              v-x-enterindex="1"
              :disabled="isDisabled('insurCurr')"
              placeholder="币制"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="杂费/率" prop="otherMark">
            <x-filter-select
              v-model="formD.otherMark"
              v-x-enterindex="1"
              :disabled="isDisabled('otherMark')"
              :list="localDataSource.feeMark"
              placeholder="标记"
              @change="v => {v === '1' ? formD.otherCurr = '' : ''}"
            />
            <el-input v-model.trim="formD.otherRate" v-x-enterindex="1"
                      :disabled="isDisabled('otherRate')" placeholder="费/率"></el-input>
            <x-filter-select
              v-model="formD.otherCurr"
              v-x-enterindex="1"
              :disabled="isDisabled('otherCurr')"
              placeholder="币制"
              :list="optionDataSource.codCusCurr"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="联系人" prop="contactor">
            <el-input v-model.trim="formD.contactor" v-x-enterindex="1" :disabled="isDisabled('contactor')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="手机" prop="contactCellphone">
            <el-input v-model.trim="formD.contactCellphone" v-x-enterindex="1"
                      :disabled="isDisabled('contactCellphone')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="固定电话" prop="contactPhone">
            <el-input v-model.trim="formD.contactPhone" v-x-enterindex="1"
                      :disabled="isDisabled('contactPhone')"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申请形式" prop="zmApplyType">
            <x-filter-select
              v-model.trim="formD.zmApplyType"
              v-x-enterindex="1"
              :disabled="isDisabled('zmApplyType')"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="是否按规定递交《减免税货物使用状况报告书》" prop="hasSpecFile" label-width="300px">
            <x-filter-select
              v-model="formD.hasSpecFile"
              v-x-enterindex="1"
              :disabled="isDisabled('hasSpecFile')"
              :list="localDataSource.yesNo"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="note">
            <el-input v-model.trim="formD.note" v-x-enterindex="1" :disabled="isDisabled('note')"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="录入日期" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="录入人" prop="createName">
            <el-input v-model.trim="formD.createName" disabled></el-input>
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
  mixins: [formMixin],
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  props: {
    readonly: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      formD: {
        mbDataNo: '', // 免表单据编号
        cutId: '', // 征免税证明编号
        projectId: '', // 政策项目编号
        redType: '', // 免表类型
        cutMode: '', // 征免性质
        limitDate: '', // 有效日期
        projectType: '', // 项目性质
        f2: '', // 主管单位
        cutMatId: '', // 免税物资确认表编号
        cutMatDate: '', // 物资确认表有效期
        applyCoScc: '', // 减免税申请人(企业社会信用代码)
        applyTradeType: '', // 减免税申请人企业种类
        applyCode: '', // 减免税申请人企业代码
        applyName: '', // 减免税申请人企业名称
        ownerCoScc: '', // 收发货人企业社会信用代码
        ownerCode: '', // 收发货人企业代码(海关编码)
        ownerName: '', // 收发货人企业名称
        projectDept: '', // 项目主管部门
        f1: '', // 投资项目自适用产业政策条目/代码
        declGoodsFlag: '', // 货物是否已向海关申报进口
        contrNo: '', // 合同号
        apprReason: '', // 政策依据
        licenseNo: '', // 许可证编号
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
        zmApplyType: '', // 申请形式
        hasSpecFile: '', // 是否按规定递交《减免税货物使用状况报告书》
        note: '', // 备注
        createTime: '', // 录入日期
        createName: '' // 录入人
      },
      rulesD: {
        // 有效日期
        limitDate: validateRules('required'),
        // 货物是否已向海关申报进口
        declGoodsFlag: validateRules('required'),
        // 进出口岸
        iePort: validateRules('required'),
        // 进（出）口标志
        ieFlag: validateRules('required'),
        // 成交方式
        transMode: validateRules('required'),
        // 联系人
        contactor: validateRules('required'),
        // 手机
        contactCellphone: validateRules('required'),
        // 固定电话
        contactPhone: validateRules('required'),
        // 申请形式
        applyType: validateRules('required'),
        // 是否按规定递交《减免税货物使用状况报告书》
        hasSpecFile: validateRules('required')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  },
  computed: {
    isDisabled () {
      return field => {
        const fieldsDisabled = {
          feeCurr: this.formD.feeMark === '1',
          insurCurr: this.formD.insurMark === '1',
          otherCurr: this.formD.otherMark === '1',
        }

        /*
        if (field === 'cutId') {
          return !this.readonly
        }
        */

        return fieldsDisabled[field] || this.readonly
      }
    }
  }
}
</script>
