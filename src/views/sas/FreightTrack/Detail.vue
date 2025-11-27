<template>
  <the-page>
    <template #header>
      <div style="padding: 20px 20px 0">
        <el-button icon="el-icon-back" size="mini" @click="back()">返回</el-button>
        <el-button
          v-if="!isReadonly"
          type="primary"
          icon="el-icon-save"
          size="mini"
          :loading="loading"
          @click="handleSave()"
        >暂存
        </el-button>
        <el-button
          v-if="!isReadonly"
          type="primary"
          icon="el-icon-save"
          size="mini"
          :loading="okLoading"
          @click="handleOk()"
        >确认
        </el-button>
      </div>
    </template>
    <el-card v-loading="loading">
      <el-form ref="vcForm" :model="formD" label-width="130px" size="mini" :disabled="isReadonly">
        <el-row>
          <el-col :span="8">
            <el-form-item label="项目名称" prop="proName">
              <el-input v-model="formD.proName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="业务单据编号" prop="seqNo">
              <el-input v-model="formD.seqNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="运输方式" prop="trafName">
              <el-input v-model="formD.trafName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="物流状态" prop="logType">
              <x-filter-select
                v-model="formD.logType"
                :list="localDictionary.logType"
              />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="货代企业名称" prop="trafName">
              <el-input v-model="formD.dclEtpsname"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="note">
              <el-input v-model="formD.note"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <DetailFormImport
        v-if="ieFlag === 'I'"
        v-model="formD"
        :ie-flag="ieFlag"
        :readonly="isReadonly"
      ></DetailFormImport>
      <DetailFormExport
        v-else
        v-model="formD"
        :ie-flag="ieFlag"
        :readonly="isReadonly"
      ></DetailFormExport>

      <div class="bill--box">
        <div class="el-form">
          <el-collapse v-model="collapseName">
            <el-collapse-item name="good" title="商品明细">
              <goods-info :params="{seqNo: formD.seqNo}"></goods-info>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>
    </el-card>
  </the-page>
</template>

<script>
import ThePage from '@/components/ThePage'
import api, { updateModifyLogo } from '@/api/sas/freightTrack'
import localDictionary from './localDictionary.json'
import GoodsInfo from './components/GoodsInfo'
import DetailFormImport from './components/DetailFormImport'
import DetailFormExport from './components/DetailFormExport'

export default {
  name: 'FreightTrackDetail',
  components: {
    ThePage,
    GoodsInfo,
    DetailFormImport,
    DetailFormExport
  },
  data () {
    return {
      loading: false,
      okLoading: false,
      collapseName: [],
      formD: {
        oid: '',
        iEFlag: '',
        modifyLogo: '', // 修改标识
        // ---
        proName: '', // 项目名称
        seqNo: '', // 业务单据编号
        dclEtpsname: '', // 货代企业名称
        trafName: '', // 运输工具名称
        logType: '', // 物流状态
        note: '', // 备注
        // 提货地址
        deliveryTime: '', // 提货日期
        deliveryAddress: '', // 提货地址

        despPortCode: '', // 启运港
        despCustomsTime: '', // 国外报关时间
        despexamineTime: '', // 查验时间
        despreleaseTime: '', // 查验放行时间
        despPassTime: '', // 国外海关放行时间
        despEtdTime: '', // 离港时间

        distinatePortCode: '', // 经停港
        distinateArriveTime: '', // 抵达时间
        distinateEtdDate: '', // 离港时间

        destinationPortCode: '', // 目的港
        destinationArriveTime: '', // 到港时间
        destinationCustomsTime: '', // 国内货物报关时间
        destinationExamineTime: '', // 查验时间
        destinationReleaseTime: '', // 查验放行时间
        destinationPassTime: '', // 海关放行时间
        destinationTakeTime: '', // 港口提货时间

        domesticPortCode: '', // 国内运输
        domesticTakeTime: '', // 港口出发时间
        domesticArriveTime: '', // 到货时间
        // 工厂
        factoryDisburdenTime: '', // 卸货时间
        factoryTakeTime: '', // 提货时间
        factoryTakeAddress: '' // 到货地址
      }
    }
  },
  computed: {
    isReadonly () {
      return this.formD.modifyLogo === '1'
    },
    params () {
      return Object.assign({
        id: ''
      }, this.$route.query)
    },
    ieFlag () {
      return this.$route.query.ieFlag || this.formD.iEFlag || 'I'
    },
    localDictionary () {
      return localDictionary
    }
  },
  methods: {
    fetchData () {
      this.loading = true
      api.queryById(this.params.id).then(res => {
        this.formD = res.data
        console.log('formD', this.formD)
        // objectFill(this.formD, res.data)
      }).finally(() => {
        this.loading = false
      })
    },
    handleSave () {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          this.loading = true
          api.update(this.formD).then(res => {
            this.fetchData()
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleOk () {
      this.$confirm('确认完成后该记录无法再进行编辑！', '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.okLoading = true
          updateModifyLogo(this.formD.oid, this.formD).then(res => {
            this.fetchData()
          }).finally(() => {
            this.okLoading = false
          })
        }).catch(_ => _)
    },
    back () {
      this.$router.replace({
        path: this.$route.path
      })
    }
  },
  mounted () {
    this.fetchData()
  }
}
</script>
