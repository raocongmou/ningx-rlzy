<template>
  <div>
    <div class="action-bar mb-10px">
      <el-button type="primary" size="small" icon="el-icon-back" @click="handBack">返回</el-button>

      <el-button
        type="primary"
        size="small"
        :loading="loadingSave"
        :disabled="btnAuth(['list']) && chkStatus === '2'"
        @click="handSubmit"
      >暂存
      </el-button>

      <el-button
        v-if="btnAuth(['list'])"
        type="primary"
        size="small"
        :disabled="chkStatus === '2'"
        @click="handleAddElement"
      >补充要素
      </el-button>

      <el-button
        v-if="btnAuth(['list'])"
        type="primary"
        size="small"
        :disabled="chkStatus === '2'"
        @click="handleTranslateApprove"
      >提交货代
      </el-button>
      <!-- <el-button v-if="btnAuth(['list'])" type="primary" size="small" @click="visibleSetting=true">归类设置</el-button> -->

      <el-button
        v-if="btnAuth(['elementsAdded'])"
        type="primary"
        size="small"
        :loading="loadingConfirmElement"
        @click="handleConfirmElement"
      >确认要素
      </el-button>
      <el-button
        v-if="btnAuth(['elementsAdded'])"
        type="primary"
        size="small"
        @click="handleForward"
      >转交
      </el-button>

      <el-button v-if="chkStatus !== '1'" type="primary" size="small" @click="handleFactorSupplyDoc">附件信息</el-button>

      <el-button v-if="btnAuth(['check'])" type="primary" size="small" @click="handleCheckElement">校对</el-button>
    </div>

    <x-collapse-card class="mb-20px" title="预归类操作">
      <el-form
        ref="form"
        label-width="110px"
        size="mini"
        :disabled="chkStatus === '2'"
        :model="formData"
        :rules="chkStatus === '2' ? {} : formRules"
      >
        <el-row>
          <el-col :span="6">
            <el-form-item label="项目名称" prop="proName">
              <el-input v-model="formData.proName" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="物资编码" prop="gdsMtno">
              <el-input v-model="formData.gdsMtno" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input
                v-model="formData.gdecd"
                :maxlength="20"
                :disabled="!['3','4','5'].includes(chkStatus)"
              >
              </el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="商品名称" prop="gdsNm">
              <el-input :maxlength="255" v-model="formData.gdsNm" :disabled="chkStatus !== '2'"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="规范申报" prop="normGdsSpcfModelDesc">
              <el-input
                v-model="formData.normGdsSpcfModelDesc"
                :maxlength="255"
                :disabled="disabledNormGdsSpcfModelDesc"
              />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="参考商品编码" prop="gdecdP">
              <el-input
                v-model="formData.gdecdP"
                :maxlength="20"
                :disabled="chkStatus !== '1'"
                placeholder="回车选择商品加载要素项"
                @keyup.enter.native="showGdecdDialog">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="参考商品名称" prop="gdecdP">
              <el-input
                v-model="formData.gname"
                :maxlength="20"
                :disabled="chkStatus !== '1'"
                @keyup.enter.native="showGdecdDialog">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="6">
            <el-form-item label="企业计量单位" prop="entUnitcd">
              <el-input v-model="formData.entUnitcd" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item
              label="申报计量单位"
              prop="dclUnitcd"
              :required="disabledNormGdsSpcfModelDesc"
            >
              <x-filter-select
                v-model="formData.dclUnitcd"
                :list="optionDataSource.codCusUnit"
                :disabled="disabledNormGdsSpcfModelDesc"
              />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item
              label="企业单位比例因子"
              prop="entSfVal"
              label-width="140px"
              :required="disabledNormGdsSpcfModelDesc"
            >
              <el-input
                v-model.trim="formData.entSfVal"
                type="number"
                :disabled="disabledNormGdsSpcfModelDesc"
              />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="重量比例因子" prop="wtSfVal">
              <el-input
                v-model.trim="formData.wtSfVal"
                type="number"
                :disabled="disabledNormGdsSpcfModelDesc"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <!--要素项补充-->
      <el-row type="flex" style="background-color:#e6f7ff;">
        <el-col :span="visibleGModel ? 12 : 24">
          <factor-supply
            ref="factorSupply"
            :auth="auth"
            :chkStatus="chkStatus"
            :readonly="!['1','2'].includes(chkStatus)"
            :col-span="visibleGModel ? 24 : 6"
            :visible-g-model="visibleGModel"
            @calcSpc="calcSpc"
          ></factor-supply>
        </el-col>
        <el-col :span="12" v-if="visibleGModel">
          <div style="padding-left: 20px;">
            <div style=" margin-bottom: 20px; padding: 12px 15px; border-bottom: 1px solid #ccc; font-size: 15px;">
              规范申报
            </div>
            <div style="padding:0 20px 20px 0">
              <g-model
                ref="gModel"
                style="background-color:#fff;"
                size="mini"
                :value="formData.normGdsSpcfModelDesc"
                :params="{ codeTS: formData.gdecd, gName: formData.gdsNm }"
                :col-span="24"
                :autofocus="false"
                :relationList="relationList"
                :disabled="disabledNormGdsSpcfModelDesc"
                @input="v=>{formData.normGdsSpcfModelDesc=v}"
              ></g-model>
            </div>
          </div>
        </el-col>
      </el-row>

    </x-collapse-card>

    <!--要素历史-->
    <factor-history
      ref="factorHistory"
      class="mb-20px"
      :gdsMtno="echoRow.gdsMtno"
      @setData="setData"
    />

    <!--归类建议-->
    <classify-suggestions
      v-if="chkStatus !== '2'"
      ref="classifySuggestions"
      :gdsMtno="echoRow.gdsMtno"
      @setData="setData"
    />

    <!--商品预归类设置-->
    <el-dialog title="商品预归类设置" width="800px" :visible.sync="visibleSetting">
      <setting
        v-if="visibleSetting"
        @back="settingBack"
      ></setting>
    </el-dialog>

    <!-- 补充要素  -->
    <dialog-add-element ref="dialogAddElement" @beforeSave="handSubmit" @saved="handBack"/>

    <!-- 转交 -->
    <dialog-forward ref="dialogForward" @beforeSave="handSubmit" @saved="handBack"></dialog-forward>

    <!-- 提交货代 -->
    <dialog-translate-approve ref="dialogTranslateApprove" @beforeSave="handSubmit" @saved="handBack"/>

    <!-- 校对 -->
    <dialog-check-element ref="dialogCheckElement" @beforeSave="handCheckSubmit" @saved="handBack"/>

    <!-- 商品 -->
    <dialog-gdecd
      ref="dialogGdecd"
      :codeTS="formData.gdecdP"
      :gname="formData.gname"
      @back="handBack"
      @confirm="v=>{
      formData.gdecdP=v.codeTS;
      formData.gname=v.gName;
      setNormGdsSpcfModelDesc()
      }"
    />

    <!-- 附件 -->
    <dialog-factor-supply-doc
      ref="dialogFactorSupplyDoc"
      :readonly="!(auth === 'elementsAdded' && chkStatus === '2')"
    />
  </div>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import validateRules from '@/utils/validateRules'
import * as api from '@/api/crrc/preClassify'
import { loadDataSource } from '@/api/redis'
import GModel from '@/views/ieServices/ExportServiceEdit/components/GModel'
import factorSupply from './component/factorSupply'
import factorHistory from './component/factorHistory'
import DialogAddElement from './component/DialogAddElement'
import DialogForward from './component/DialogForward.vue'
import DialogTranslateApprove from './component/DialogTranslateApprove'
import DialogCheckElement from './component/DialogCheckElement'
import ClassifySuggestions from './component/ClassifySuggestions'
import DialogGdecd from './component/DialogGdecd'
import DialogFactorSupplyDoc from './component/DialogFactorSupplyDoc'
import setting from './setting'

export default {
  components: {
    GModel,
    factorSupply,
    factorHistory,
    DialogAddElement,
    DialogForward,
    DialogTranslateApprove,
    DialogCheckElement,
    ClassifySuggestions,
    DialogFactorSupplyDoc,
    setting,
    DialogGdecd,
  },
  props: {
    auth: {
      type: String,
      default: 'list', // list, elementsAdded, check
    },
  },
  data () {
    return {
      loadingSave: false,
      loadingConfirmElement: false,
      visibleSetting: false,
      formData: {
        oid: '',
        proName: '', // 项目名称
        gdsMtno: '', // 企业原始料号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        normGdsSpcfModelDesc: '', // 规范申报要素
        gdecdP: '', // 参考商品编码
        entUnitcd: '', // 企业计量单位
        dclUnitcd: '', // 申报计量单位
        entSfVal: '', // 企业单位比例因子
        wtSfVal: '', // 重量比例因子
        gname: '', // 参考商品名称
        relationList: [], // 要素
      },
      formRules: {
        dclUnitcd: validateRules('required'),
        entSfVal: validateRules('required'),
      },
      optionDataSource: {
        codCusUnit: [],
      },
      echoRow: {},
      pageType: '',
      watchFlag: false,
      elementList: [], // 要素列表
      relationList: [],
    }
  },
  computed: {
    visibleGModel () {
      return ['3', '4', '5'].includes(this.chkStatus)
    },
    disabledNormGdsSpcfModelDesc () {
      return !((this.isCreator && this.chkStatus !== '5') || (!this.isCreator && this.chkStatus === '4'))
    },
    isCreator () {
      return this.echoRow.bizopEtpsno === this.$store.getters.userInfo.inputCopNo
    },
    chkStatus () {
      return this.echoRow.chkStatus
    },
    btnAuth () {
      return authList => {
        return authList.includes(this.auth)
      }
    },
  },
  mounted () {
    loadDataSource({ codCusUnit: 'codCusUnit' }).then(res => {
      this.optionDataSource = res
    })
  },
  methods: {
    fetchData (rowData, pageType) {
      this.relationList = rowData.relationList
      this.pageType = pageType
      this.echoRow = rowData
      this.$refs.form.resetFields()
      objectFill(this.formData, rowData)
      console.log('echoData:', rowData)

      this.$nextTick(() => {
        // 查询申报历史
        this.$refs.factorHistory && this.$refs.factorHistory.query({
          gdsMtno: rowData.gdsMtno,
          gdecd: rowData.gdecd,
          gdsNm: rowData.gdsNm,
          gdsSpcfModelDesc: rowData.gdsSpcfModelDesc,
        })

        // 查询归类建议
        this.$refs.classifySuggestions && this.$refs.classifySuggestions.query({
          gName: rowData.gdsNm,
          codeT: rowData.gdecd,
          classSpec: rowData.gdsSpcfModelDesc,
        })

        if (rowData.relationList && rowData.relationList.length > 0) {
          this.$refs.factorSupply.echoData(rowData.relationList)
        } else {
          this.$refs.factorSupply.getSetting()
        }
      })
    },

    async saveCheck (data) {
      const res = await api.preClassifyTempSaveCheck(data)
      if (res.code === 2) {
        await this.$confirm(res.message, {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          dangerouslyUseHTMLString: true,
          type: 'warning',
        })
      }
      return res
    },

    async _getFormData () {
      try {
        await this.$refs.form.validate().catch(e => {
          this.$message.error('暂存表单验证不成功！')
          return Promise.reject(new Error('false'))
        })
        const relationList = await this.$refs.factorSupply.save()
        this.formData.relationList = relationList.map(item => Object.assign({
          gdecd: '', // 商品编码
          bizopEtpsno: this.echoRow.bizopEtpsno, // 经营企业编号
          gdsSeqno: this.echoRow.gdsSeqno, // 预归类编号
          gdsMtno: this.formData.gdsMtno, // 企业原始料号
        }, item))

        return this.formData
      } catch (e) {
        return Promise.reject(new Error('false'))
      }
    },

    async handSubmit () {
      try {
        this.loadingSave = true
        const data = await this._getFormData()
        // 增加对【规范申报】form表单的校验
        if (this.$refs['gModel']) {
          await this.$refs.gModel.validate().catch(() => {
            this.$message.error('【规范申报】红色必填项字段不能为空!')
            return Promise.reject(new Error('false'))
          })
        }
        await this.saveCheck(data)

        await api.preClassifyTempSave(data)
        this.$message.success('暂存成功！')
        this.loadingSave = false
        return Promise.resolve(true)
      } catch (e) {
        console.error(e)
        this.loadingSave = false
        return Promise.resolve(false)
      }
    },

    async handCheckSubmit () {
      try {
        // 校验规范申报
        const isPassed = await this.$refs.gModel.validate().catch(() => {
          this.$message.error('【规范申报】红色必填项字段不能为空!')
          return Promise.reject(new Error('false'))
        })
        if (isPassed) {
          return this.handSubmit()
        }
      } catch (e) {
        return Promise.resolve(false)
      }
    },

    handleAddElement () {
      this.$refs.dialogAddElement.open(this.echoRow)
    },

    handleForward () {
      console.log('转交', this.echoRow)
      this.$refs.dialogForward.open(this.echoRow)
    },

    async handleConfirmElement () {
      try {
        await this.$confirm('将保存表单并确认要素！')

        this.loadingConfirmElement = true

        const data = await this._getFormData()

        await api.preClassifyTempSave(data)

        await api.preClassifyConfirmElement(data.oid)

        this.$message.success('确认要素成功！')
        this.$emit('back')
        this.loadingConfirmElement = false
      } catch (e) {
        this.loadingConfirmElement = false
      }
    },

    handleTranslateApprove () {
      this.$refs.dialogTranslateApprove.open(this.echoRow)
    },

    handleCheckElement () {
      this.$refs.dialogCheckElement.open(this.echoRow)
    },

    handleFactorSupplyDoc () {
      this.$refs.dialogFactorSupplyDoc.open(this.echoRow)
    },

    setNormGdsSpcfModelDesc () {
      this.$refs.factorSupply.getSetting(this.formData.gdecdP)
      this.calcSpc()
    },

    setData (gdecd, factorArr, row, gname) {
      if (this.echoRow.chkStatus === '1') {
        this.formData.gdecdP = gdecd
        this.elementList = factorArr
        this.$refs.factorSupply.getSetting(gdecd)
      } else if (this.echoRow.chkStatus === '2') {
        this.$refs.factorSupply.setValues(row.normGdsSpcfModelDesc.split('|'))
      }
      this.formData.gname = gname
      this.calcSpc()
    },

    // 计算规范要素
    calcSpc () {
      if (['1', '2'].includes(this.chkStatus)) {
        this.$nextTick(e => {
          let resList = this.$refs.factorSupply.getValues()
          this.formData.normGdsSpcfModelDesc = resList.join('|')
        })
      }
    },

    echoData (rowData, pageType) {
      this.fetchData(rowData, pageType)
    },

    handBack () {
      this.$emit('back')
    },

    handleToolBtnClick (key) {
      this['hand' + key]()
    },

    handleCurrentChange (row) {
      this.rowData = row
    },

    selectionChange (rows) {
      this.selectionRows = rows
    },

    handChange () {
      this.indexFlag = false
      this.$nextTick(_ => {
        this.declFlag = true
      })
    },
    handleClick (tab, event) {
      console.log(tab, event)
    },
    settingBack (flag) {
      this.visibleSetting = false
      flag && this.$refs.factorSupply.getSetting()
    },
    showGdecdDialog () {
      if (this.formData.gdecdP.length >= 4 && this.formData.gdecdP.length <= 10) {
        this.$refs.dialogGdecd.open(this.echoRow)
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.mb-10px {
  margin-bottom: 10px;
}

.mb-20px {
  margin-bottom: 20px;
}

.selectorGModel::v-deep {
  .el-dialog__body {
    display: flex;
  }
}
</style>
