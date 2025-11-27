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
        <el-col :span="8">
          <el-form-item label="单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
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
        <el-col :span="8">
          <el-form-item label="联系人及电话" prop="contactor">
            <el-input v-model.trim="formD.contactor" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col class="with-btn-box" :span="8">
          <el-form-item label="征免税证明编号" prop="cutId">
            <el-input v-model.trim="formD.cutId" v-x-enterindex="1" @change="v=>handleFormChange('cutId',v)"></el-input>
            <el-button
              type="primary"
              title="载入货物信息"
              icon="el-icon-goods"
              circle
              @click="handleFormChange('cutId', formD.cutId)"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="解除监管理由" prop="jcUseRsn">
            <el-input v-model.trim="formD.jcUseRsn" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="申请形式" prop="applyType">
            <x-filter-select
              v-model.trim="formD.applyType"
              v-x-enterindex="1"
              :list="localDataSource.applyType"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="解除监管类型" prop="jcUseType">
            <x-filter-select
              v-model.trim="formD.jcUseType"
              v-x-enterindex="1"
              :list="localDataSource.jcUseType"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注" prop="notes">
            <el-input v-model.trim="formD.notes" v-x-enterindex="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="政策项目编号" prop="projectId">
            <el-input v-model.trim="formD.projectId" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政策项目名称" prop="projectName">
            <el-input v-model.trim="formD.projectName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入日期" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="录入人" prop="createName">
            <el-input v-model.trim="formD.createName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <div class="field-title"></div>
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
        contactor: '', // 联系人及电话
        cutId: '', // 征免税证明编号
        jcUseRsn: '', // 解除监管理由
        applyType: '', // 申请形式
        jcUseType: '', // 解除监管类型
        notes: '', // 备注
        projectId: '', // 政策项目编号
        projectName: '', // 政策项目名称
        createTime: '', // 录入日期
        createName: '' // 录入人
      },
      rulesD: {
        // 申报地海关
        dclCus: validateRules('required'),
        contactor: validateRules('required'),
        cutId: validateRules('required'),
        jcUseRsn: validateRules('required')
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCustomsfec: [] // 关区代码
      }
    }
  },
  methods: {
    handleFormChange (field, value) {
      this.$emit('form-change', field, value)
    }
  }
}
</script>
