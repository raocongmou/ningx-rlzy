<template>
  <el-form
    ref="vcForm"
    label-width="150px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <el-row>
        <el-col :span="12">
          <el-form-item label="单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申报地海关" prop="dclCus">
            <x-filter-select
              v-model.trim="formD.dclCus"
              v-x-enterindex="1"
              :list="optionDataSource.codCusCustomsfec"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申请企业" prop="applyCoScc">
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
        <el-col :span="12">
          <el-form-item label="年报年度" prop="nbYear">
            <el-date-picker v-model.trim="formD.nbYear" v-x-enterindex="1" type="year" value-format="yyyy" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请形式" prop="applyType">
            <x-filter-select
              v-model.trim="formD.applyType"
              v-x-enterindex="1"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <fieldset class="fieldset">
        <div class="fieldset__title">企业自查内容与自查情况</div>
      </fieldset>

      <el-row>
        <el-col :span="16">
          <div class="field-title">自查内容</div>
        </el-col>
        <el-col :span="8">
          <div class="field-title">自查情况</div>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="1、减免税货物安装地点、使用情况" label-width="66.6667%" label-position="left" prop="selfCheck1">
            <el-input v-model.trim="formD.selfCheck1" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="2、减免税进口货物的调换、抵押、质押、留置、转让、出售、移作他用、退运境外或进行其他处置的情况" label-width="66.6667%"
                        prop="selfCheck2">
            <el-input v-model.trim="formD.selfCheck2" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="3、减免税进口货物超立项条目范围或未能完全按立项条目要求使用的情况" label-width="66.6667%" prop="selfCheck3">
            <el-input v-model.trim="formD.selfCheck3" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="4、实际进口的减免税货物的规格、型号和技术参数是否与申报时相同" label-width="66.6667%" prop="selfCheck4">
            <el-input v-model.trim="formD.selfCheck4" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="5、企业改制、转型、股权转让或合并、分立及其他资产重组情况" label-width="66.6667%" prop="selfCheck5">
            <el-input v-model.trim="formD.selfCheck5" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="6、减免税货物是否已入本单位固定资产账" label-width="66.6667%" prop="selfCheck6">
            <el-input v-model.trim="formD.selfCheck6" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row class="label-align-left">
        <el-col :span="24">
          <el-form-item label="7、其他需向海关说明的情况" label-width="66.6667%" prop="selfCheck7">
            <el-input v-model.trim="formD.selfCheck7" v-x-enterindex="1" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="notes">
            <el-input v-model.trim="formD.notes" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="录入日期" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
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
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],

  data () {
    const userInfo = this.$store.getters.userInfo
    return {
      formD: {
        dataNo: '', // 单据编号
        dclCus: '', // 申报地海关
        applyCoScc: userInfo.copGbCode, // 申请企业(企业社会信用代码)
        applyCode: userInfo.inputCopNo, // 申请企业代码
        applyName: userInfo.inputCopName, // 申请企业名称
        nbYear: '', // 年报年度
        applyType: '', // 申请形式
        selfCheck1: '', // 自查内容1
        selfCheck2: '', // 自查内容2
        selfCheck3: '', // 自查内容3
        selfCheck4: '', // 自查内容4
        selfCheck5: '', // 自查内容5
        selfCheck6: '', // 自查内容6
        selfCheck7: '', // 自查内容7
        notes: '', // 备注
        createTime: '', // 录入日期
        createName: '' // 录入人
      },
      rulesD: {
        // 申报地海关
        dclCus: validateRules('required'),
        nbYear: validateRules('required')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCustomsfec: [] // 关区代码
      }
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep {
  .label-align-left .el-form-item__label {
    padding-left: 10px;
    text-align: left !important;
  }
}
</style>
