<template>
  <el-form
    ref="vcForm"
    label-width="160px"
    size="mini"
    :disabled="readonly"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <div class="fieldset">
        <div class="fieldset__title">申请人基本情况</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="申请人身份证明文件类型" prop="appIdName">
              <x-filter-select
                v-model.trim="formD.appIdName"
                v-x-enterindex="1"
                :list="localDataSource.appIdName"
              />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="申请人身份证明文件号码" prop="appIdNum">
              <el-input v-model.trim="formD.appIdNum" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="申请人名称" prop="appName">
              <el-input v-model.trim="formD.appName" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="Applicant’s Name" prop="appNameE">
              <el-input v-model.trim="formD.appNameE" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="申请人法定地址" prop="appAddress">
              <el-input v-model.trim="formD.appAddress" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="Applicant’s Legal Address" prop="appAddressE">
              <el-input v-model.trim="formD.appAddressE" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="法人代表" prop="corpRep">
              <el-input v-model.trim="formD.corpRep" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="电话" prop="corpRepTel">
              <el-row type="flex">
                <el-input v-model.trim="formD.corpRepZone" v-x-enterindex="1" placeholder="区号"></el-input>
                <el-input v-model.trim="formD.corpRepTel" v-x-enterindex="1" placeholder="电话"></el-input>
              </el-row>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="手机" prop="corpRepPho">
              <el-input v-model.trim="formD.corpRepPho" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="E-mail" prop="corpRepEmail">
              <el-input v-model.trim="formD.corpRepEmail" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="传真" prop="corpRepFax">
              <el-input v-model.trim="formD.corpRepFax" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <div class="field-title"></div>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="申办联系人" prop="contact">
              <el-input v-model.trim="formD.contact" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="电话" prop="contactTel">
              <el-row type="flex">
                <el-input v-model.trim="formD.contactZone" v-x-enterindex="1" placeholder="区号"></el-input>
                <el-input v-model.trim="formD.contactTel" v-x-enterindex="1" placeholder="电话"></el-input>
              </el-row>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="手机" prop="contactPho">
              <el-input v-model.trim="formD.contactPho" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="E-mail" prop="contactEmail">
              <el-input v-model.trim="formD.contactEmail" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="传真" prop="contactFax">
              <el-input v-model.trim="formD.contactFax" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <div class="field-title"></div>
          </el-col>
        </el-row>
      </div>

      <div class="fieldset">
        <div class="fieldset__title">单证册基本情况</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="临时进口国/地区" prop="tempInCountry">
              <x-filter-select
                v-model.trim="formD.tempInCountry"
                v-x-enterindex="1"
                :list="optionDataSource.codCusCountry"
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
        <el-row>
          <el-col :span="8">
            <el-form-item label="出境报关口岸" prop="outPort">
              <x-filter-select
                v-model.trim="formD.outPort"
                v-x-enterindex="1"
                :list="optionDataSource.codCusCustomsrel"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="运输方式" prop="transMode">
              <x-filter-select
                v-model.trim="formD.transMode"
                v-x-enterindex="1"
                :list="localDataSource.transMode"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报关日期" prop="outDate">
              <el-date-picker
                v-model.trim="formD.outDate"
                v-x-enterindex="1"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="过境国/地区" prop="passCountry">
              <x-filter-select
                v-model.trim="formD.passCountry"
                v-x-enterindex="1"
                :list="optionDataSource.codCusCountry"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="计划行程" prop="projLine">
              <el-input v-model.trim="formD.projLine" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="签证机构" prop="visainst">
              <el-input v-model.trim="formD.visainst" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="取证方式" prop="takeMode">
              <x-filter-select
                v-model.trim="formD.takeMode"
                v-x-enterindex="1"
                :list="localDataSource.takeMode"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="邮寄信息" prop="mailAddress">
              <el-input v-model.trim="formD.mailAddress" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="授权报关代表" prop="autRep">
              <el-input v-model.trim="formD.autRep" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="16">
            <el-form-item label="Authorized Representatives" prop="autRepE" label-width="200px">
              <el-input v-model.trim="formD.autRepE" v-x-enterindex="1"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <div class="fieldset">
        <div class="fieldset__title">担保</div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="担保方式" prop="assureMode">
              <x-filter-select
                v-model.trim="formD.assureMode"
                v-x-enterindex="1"
                :list="localDataSource.assureMode"
              />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <div class="field-title"></div>
          </el-col>
        </el-row>
      </div>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import validateRules from '@/utils/validateRules'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcAta/localDataSource'

export default {
  components: { XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  data () {
    return {
      formD: {
        // #=申请人基本情况
        appIdName: '', // 申请人身份证明文件类型
        appIdNum: '', // 申请人身份证明文件号码
        appName: '', // 申请人名称
        appNameE: '', // Applicant’s Name
        appAddress: '', // 申请人法定地址
        appAddressE: '', // Applicant’s Legal Address
        corpRep: '', // 法人代表
        corpRepZone: '', // 区号
        corpRepTel: '', // 电话
        corpRepPho: '', // 手机
        corpRepEmail: '', // E-mail
        corpRepFax: '', // 传真
        contact: '', // 申办联系人
        contactZone: '', // 区号
        contactTel: '', // 电话
        contactPho: '', // 手机
        contactEmail: '', // E-mail
        contactFax: '', // 传真
        // #=单证册基本情况
        tempInCountry: '', // 临时进口国/地区
        gdsUse: '', // 货物用途
        gdsUseDes: '', // 具体描述
        outPort: '', // 出境报关口岸
        transMode: '', // 运输方式
        outDate: '', // 报关日期
        passCountry: '', // 过境国/地区
        projLine: '', // 计划行程
        visainst: '湖南商会', // 签证机构
        takeMode: '1', // 取证方式
        mailAddress: '', // 邮寄信息
        autRep: '任何的授权报关代表', // 授权报关代表
        autRepE: 'Any Authorized Representatives', // Authorized Representatives
        // #=担保
        assureMode: '' // 担保方式
      },
      rulesD: {
        // 手机
        corpRepPho: validateRules('mobile'),
        contactPho: validateRules('mobile'),
        // E-mail
        corpRepEmail: validateRules('email'),
        contactEmail: validateRules('email')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [], // 国别地区
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  }
}
</script>
