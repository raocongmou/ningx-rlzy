<template>
  <div>
    <div class="action-bar mb-10px">
      <el-button type="primary" size="small" icon="el-icon-back" @click="handBack">返回</el-button>

      <el-button
        type="primary"
        size="small"
        :loading="loadingSave"
        @click="handSubmit"
      >暂存
      </el-button>

      <el-button
        type="primary"
        size="small"
        @click="handleAddElement"
      >补充要素
      </el-button>
    </div>

    <x-collapse-card class="mb-20px" title="预归类操作">
      <el-form
        ref="form"
        label-width="110px"
        size="mini"
        :model="formData"
      >
        <el-row>
          <el-col :span="6">
            <el-form-item label="参考商品编码" prop="gdecdP">
              <el-input
                v-model="formData.gdecdP"
                :maxlength="20"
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
                @keyup.enter.native="showGdecdDialog">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <!--要素项补充-->
      <el-row type="flex" style="background-color:#e6f7ff;">
        <el-col :span="24">
          <factor-supply
            ref="factorSupply"
            :auth="auth"
            chkStatus="1"
            :readonly="!['1','2'].includes('1')"
            :col-span="6"
            @calcSpc="calcSpc"
          ></factor-supply>
        </el-col>
      </el-row>
    </x-collapse-card>

    <!--商品预归类设置-->
    <el-dialog title="商品预归类设置" width="800px" :visible.sync="visibleSetting">
      <setting
        v-if="visibleSetting"
        @back="settingBack"
      ></setting>
    </el-dialog>

    <!-- 补充要素  -->
    <dialog-add-element ref="dialogAddElement" @beforeSave="handSubmit" @saved="handBack" />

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

  </div>
</template>
<script>
import * as api from '@/api/crrc/preClassify'
import factorSupply from './component/factorSupply'
import DialogAddElement from './component/DialogAddElement'
import DialogGdecd from './component/DialogGdecd'
import setting from './setting'

export default {
  components: {
    factorSupply,
    DialogAddElement,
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
        gdecdP: '', // 参考商品编码
        gname: '', // 参考商品名称
      },
      echoRow: {},
      echoRows: [],
      watchFlag: false,
      elementList: [], // 要素列表
    }
  },
  methods: {

    async handSubmit () {
      try {
        this.loadingSave = true
        const relationList = await this.$refs.factorSupply.save()
        console.log('relationList', relationList)
        const oidList = this.echoRows.map(row => row.oid).join(',')
        console.log('oidList', oidList)
        if (!oidList) return
        await api.preClassifyBatchTempSave({
          oidList,
          relationList,
          ...this.formData,
        })
        this.$message.success('暂存成功！')
        this.loadingSave = false
        return Promise.resolve(true)
      } catch (e) {
        console.error(e)
        this.loadingSave = false
        return Promise.resolve(false)
      }
    },

    handleAddElement () {
      const oidList = this.echoRows.map(row => row.oid).join(',')
      this.$refs.dialogAddElement.open({ oidList }, 'batch')
    },

    setNormGdsSpcfModelDesc () {
      this.$refs.factorSupply.getSetting(this.formData.gdecdP)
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

    echoData (rows) {
      this.echoRows = rows
      this.$nextTick(() => {
        if (rows[0].relationList && rows[0].relationList.length > 0) {
          this.$refs.factorSupply.echoData(rows[0].relationList)
        } else {
          this.$refs.factorSupply.getSetting()
        }
      })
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
        this.$refs.dialogGdecd.open()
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
