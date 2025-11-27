<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title">
        <span>账册核销试算统计表</span>
      </div>
      <el-form class="cus-form" ref="vcForm" label-width="96px" :model="formD" :rules="formR" size="small">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="账册编号" prop="emsNo">
            <el-select v-model="formD.emsNo">
              <el-option
                v-for="(opt, optIndex) in getEmlNoList" :key="optIndex"
                :label="opt.text"
                :value="opt.id"></el-option>
            </el-select>
          </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="试算日期">
              <x-date-range-picker :start.sync="formD.decTimeStart" :end.sync="formD.decTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="预出口日期">
              <x-date-range-picker :start.sync="formD.iEDateStart" :end.sync="formD.iEDateEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align:right; width: 100%">
          <el-button size="small" type="primary" :loading="loadingDownload" @click="handleDownload">输出</el-button>
          <el-button size="small" type="primary" @click="handleQuery">搜索</el-button>
        </el-row>
      </el-form>
    </div>
    <div class="primary-table-box">
      <el-tabs v-model="tabActive" type="card" @tab-click="tabsClick" >
        <el-tab-pane label="核注清单列表①" name="first">
          <pane-first ref="vcPaneFirst" :extra-param="formD"></pane-first>
        </el-tab-pane>
        <el-tab-pane label="单损耗列表②" name="second">
          <pane-second ref="vcPaneSecond" :extra-param="formD"></pane-second>
        </el-tab-pane>
        <el-tab-pane label="预出口数列表③" name="third">
          <pane-third ref="vcPaneThird" :extra-param="formD"></pane-third>
        </el-tab-pane>
        <el-tab-pane label="试算平衡列表④" name="fourth">
          <pane-fourth ref="vcPaneFourth" :extra-param="formD"></pane-fourth>
        </el-tab-pane>
      </el-tabs>
    </div>
  </the-page>
</template>
<script>
import { emsNoImgList as getEmlNoList } from '@/api/rep/repExecution'
import { exportExcel } from '@/api/rep/invImgDto'
import ThePage from '@/components/ThePage/index'
import XDateRangePicker from '@/components/XDateRangePicker'
import PaneFirst from '@/views/rep/RepInvTrialBalanceStatistics/PaneFirst'
import PaneSecond from '@/views/rep/RepInvTrialBalanceStatistics/PaneSecond'
import PaneThird from '@/views/rep/RepInvTrialBalanceStatistics/PaneThird'
import PaneFourth from '@/views/rep/RepInvTrialBalanceStatistics/PaneFourth'

export default {
  name: 'RepInvTrialBalanceStatistics',
  components: {
    PaneFourth,
    PaneThird,
    PaneSecond,
    PaneFirst,
    XDateRangePicker,
    ThePage,
  },
  data () {
    return {
      tabActive: 'first',
      dialogImport: false,
      loadingDownload: false,
      getEmlNoList: [],
      formD: {
        emsNo: '',
        decTimeStart: '',
        decTimeEnd: '',
        iEDateStart: '',
        iEDateEnd: '',
        isFilter: '1'
      },
      formR: {
        emsNo: [
          { required: true, message: '账册编号不能为空', trigger: 'change' }
        ]
      }
    }
  },
  computed: {},
  methods: {
    tabsClick (label) {
      this.handleQuery()
    },
    validForm (cb) {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          cb()
        } else {
          setTimeout(() => {
            this.$refs.vcForm.clearValidate()
          }, 3000)
        }
      })
    },
    handleDownload () {
      this.validForm(() => {
        this.loadingDownload = true
        this.tabActive = 'fourth'
        this.$refs['vcPaneFourth'].query().then(res => {
          if (+res.total) {
            exportExcel({ emsNo: this.formD.emsNo })
          } else {
            this.$message.warning('没有试算平衡数据！')
          }
          this.loadingDownload = false
        })
      })
    },
    handleQuery () {
      this.validForm(() => {
        const tc = {
          'first': 'vcPaneFirst',
          'second': 'vcPaneSecond',
          'third': 'vcPaneThird',
          'fourth': 'vcPaneFourth'
        }[this.tabActive]
        this.$refs[tc].query()
      })
    }
  },
  created () {
    getEmlNoList().then(res => {
      this.getEmlNoList = res.data
    })
  }
}
</script>
<style lang="scss" scoped>
.gb-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.gui-select {
  display: block;
  width: 300px;
  margin: 40px auto;
}
.gb-dialog .el-dialog__header {
  display: none
}
</style>
