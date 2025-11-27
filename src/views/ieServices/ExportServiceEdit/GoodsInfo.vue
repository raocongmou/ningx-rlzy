<template>
  <div class="x-card-form" style="border-color:#f9d39d;" v-loading="loading">
    <div class="x-card-form__header">
      <span class="btns x-form-min" v-if="!isReadonly">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="addRow">新增</el-button>
        <el-button type="primary" size="mini" icon="x-icon-save" @click="handleSave">保存</el-button>
      </span>
      <span class="tit">货物信息</span>
    </div>
    <el-table
      ref='vcTable'
      class="x-table-min"
      style="width: 100%"
      border
      highlight-current-row
      size="mini"
      height="120"
      row-key="oid"
      :current-row-key="currentRowKey"
      :data="listD"
      @row-click="handleCurrentChange"
      @current-change="handleCurrentChange">
      <el-table-column
        v-if="!isReadonly"
        type="selection"
        align="center"
        width="44">
      </el-table-column>
      <el-table-column
        fixed
        type="index"
        label="序号"
        align="center"
        width="50">
      </el-table-column>
      <el-table-column
        prop="contrItem"
        label="备案序号"
        min-width="72">
      </el-table-column>
      <el-table-column
        prop="codeTS"
        label="商品编码"
        min-width="96">
      </el-table-column>
      <el-table-column
        prop="ciqCode"
        label="检验检疫编码"
        show-overflow-tooltip
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="gName"
        label="商品名称"
        show-overflow-tooltip
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="gModel"
        label="规格型号"
        show-overflow-tooltip
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="gQty"
        label="数量"
        show-overflow-tooltip
        min-width="48">
      </el-table-column>
      <el-table-column
        prop="gUnitName"
        label="单位"
        show-overflow-tooltip
        min-width="72">
      </el-table-column>
      <el-table-column
        prop="declTotal"
        label="总价"
        show-overflow-tooltip
        min-width="72">
      </el-table-column>
      <el-table-column
        prop="tradeCurrName"
        label="币制"
        show-overflow-tooltip
        min-width="72">
      </el-table-column>
      <el-table-column
        prop="dutyModeName"
        label="征免方式"
        show-overflow-tooltip
        min-width="72">
      </el-table-column>
      <el-table-column
        fixed="right"
        align="center"
        label="操作"
        v-if="!isReadonly"
        width="96">
        <template slot-scope="scope">
          <el-button type="danger" icon="x-icon-trash-2" size="normal" title="删除"
                     @click="handleDelete(scope.row)"></el-button>
          <el-button type="primary" icon="x-icon-copy" size="normal" title="复制"
                     @click="handleCopy(scope.row)"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <x-enterindex-group ref="vcXEnterindexGroup" group="goodForm">
      <el-form
        class="x-form-min x-form-min--grid"
        :class="{'x-form-min--readonly': isReadonly}"
        ref="vcForm"
        size="mini"
        label-width="120px"
        :model="formD"
        :rules="formR"
        :disabled="isReadonly"
        :inline-message="true"
        :validate-on-rule-change="false"
        @validate="handleValidate">
        <el-row>
          <el-col :span="6">
            <el-form-item prop="oid" v-show="false"></el-form-item>
            <el-form-item prop="gNo" v-show="false"></el-form-item>
            <el-form-item prop="ciqCode" v-show="false"></el-form-item>
            <el-form-item label="序号" prop="contrItem">
              <el-col :span="6">
                <el-input v-model="formD.gNo" disabled v-x-enterindex:goodForm="10"></el-input>
              </el-col>
              <el-col class="pg-btn-box" :span="8">
                备案号
              </el-col>
              <el-col :span="10">
                <el-input ref="vcFieldFirst" v-model="formD.contrItem" v-x-enterindex:goodForm="20"></el-input>
              </el-col>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="版本号" prop="exgVersion">
              <el-input v-model="formD.exgVersion" v-x-enterindex:goodForm="30"></el-input>
            </el-form-item>
          </el-col>
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="商品编码" prop="codeTS">
              <el-input v-model="formD.codeTS"
                        @focus="visibleDialogSelectorGName = true"
                        v-x-enterindex:goodForm="{index: 40, next: cb=>{visibleDialogSelectorGName = true}}"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogSelectorGName=true"></el-button>
          </el-col>
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="检验检疫编码" prop="ciqName">
              <el-input v-model="formD.ciqName" :disabled="true" v-x-enterindex:goodForm="50"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogSelectorCiqCode=true"></el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="商品名称" prop="gName">
              <el-input v-model="formD.gName" v-x-enterindex:goodForm="60"></el-input>
            </el-form-item>
          </el-col>
          <el-col class="with-btn-box" :span="12">
            <el-form-item label="规格型号" prop="gModel">
              <el-input v-model="formD.gModel" disabled v-x-enterindex:goodForm="70"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogSelectorGModel=true"></el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="成交数量" prop="gQty">
              <el-input v-model="formD.gQty"
                        ref="gQty"
                        @keyup.native="inputCorrection(formD,'gQty','number')"
                        @blur="inputCorrection(formD,'gQty','float')"
                        @change="changeDecl(3)"
                        v-x-enterindex:goodForm="80"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成交单位" prop="gUnit">
              <XAutocomplete
                v-model="formD.gUnit"
                :list="dataSource.gUnit"
                v-x-enterindex:goodForm="90"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成交单价" prop="declPrice">
              <el-input v-model="formD.declPrice"
                        ref="declPrice"
                        @keyup.native="inputCorrection(formD,'declPrice','number')"
                        @blur="inputCorrection(formD,'declPrice','float')"
                        @change="changeDecl(4)"
                        v-x-enterindex:goodForm="100"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成交总价" prop="declTotal">
              <el-input v-model="formD.declTotal"
                        ref="declTotal"
                        @change="changeDeclTotal"
                        @blur="inputCorrection(formD,'declTotal','float')"
                        v-x-enterindex:goodForm="110"></el-input>
            </el-form-item>
          </el-col>
          <el-dialog title="报关单修改单价/总价" :visible.sync="gQtyFlag" :show-close="true"
                     :close-on-press-escape="false" :close-on-click-modal="false" width="320px"
                     @open="codeId='gQtyFlag'">
            <div class="cg-unit" :class="acGQty===1?'active':''" plain @click="changeDecl(1)">修改单价</div>
            <div class="cg-unit" :class="acGQty===2?'active':''" plain @click="gQtyFlag = false">修改总价</div>
          </el-dialog>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="法定数量" prop="firstQty">
              <el-input v-model="formD.firstQty"
                        ref="firstQty"
                        @keyup.native="inputCorrection(formD,'firstQty','number')"
                        @blur="inputCorrection(formD,'firstQty','float')"
                        v-x-enterindex:goodForm="120"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定单位" prop="firstUnit">
              <XAutocomplete
                v-model="formD.firstUnit"
                :list="dataSource.firstUnit"
                v-x-enterindex:goodForm="130"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="第二数量" prop="secondQty">
              <el-input v-model="formD.secondQty"
                        @keyup.native="inputCorrection(formD,'secondQty','number')"
                        @blur="inputCorrection(formD,'secondQty','float')"
                        v-x-enterindex:goodForm="140"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="第二单位" prop="secondUnit">
              <XAutocomplete
                v-model="formD.secondUnit"
                :list="dataSource.secondUnit"
                v-x-enterindex:goodForm="150"></XAutocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="币制" prop="tradeCurr">
              <XAutocomplete
                v-model="formD.tradeCurr"
                :list="dataSource.tradeCurr"
                v-x-enterindex:goodForm="160"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免" prop="dutyMode">
              <XAutocomplete
                v-model="formD.dutyMode"
                :list="dataSource.dutyMode"
                v-x-enterindex:goodForm="170"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="原产国" prop="originCountry">
              <XAutocomplete
                v-model="formD.originCountry"
                :list="dataSource.originCountry"
                v-x-enterindex:goodForm="180"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="最终目的国" prop="destinationCountry">
              <XAutocomplete
                v-model="formD.destinationCountry"
                :list="dataSource.destinationCountry"
                v-x-enterindex:goodForm="190"></XAutocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="境内货源地" prop="districtCode">
              <XAutocomplete
                v-model="formD.districtCode"
                :list="dataSource.districtCode"
                v-x-enterindex:goodForm="200"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="产地代码" prop="origPlaceCode">
              <XAutocomplete
                v-model="formD.origPlaceCode"
                :list="dataSource.origPlaceCode"
                v-x-enterindex:goodForm="210"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="毛重" prop="grossWet">
              <el-input
                v-model="formD.grossWet"
                @keyup.native="inputCorrection(formD,'grossWet','number')"
                @blur="inputCorrection(formD,'grossWet','float')"
                v-x-enterindex:goodForm="220"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="件数" prop="packNo">
              <el-input v-model="formD.packNo"
                        @keyup.native="inputCorrection(formD,'packNo','integer')"
                        v-x-enterindex:goodForm="{index: 230, next: cb=>saveForm(cb)}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </x-enterindex-group>
    <DialogSelectorGName
      title="选择商品"
      :params="{codeTS: formD.codeTS }"
      :visible.sync="visibleDialogSelectorGName"
      @save="handleChooseGood"></DialogSelectorGName>
    <!--检验检疫编码列表-->
    <DialogSelectorCiqCode
      title="检验检疫编码列表"
      :params="{codeTS: formD.codeTS}"
      :visible.sync="visibleDialogSelectorCiqCode"
      @save="handleChooseCiqCode"></DialogSelectorCiqCode>
    <!--商品规格型号属性列表-->
    <DialogSelectorGModel
      title="商品规格型号属性列表"
      :value="formD.gModel"
      :params="{codeTS: formD.codeTS, gName: formD.gName }"
      :visible.sync="visibleDialogSelectorGModel"
      @save="handleChooseGModel"></DialogSelectorGModel>
  </div>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import inputCorrection from '@/utils/inputCorrection'
import XEnterindex from '@/directives/x-enterindex'
import DialogSelectorGName from './components/DialogSelectorGName'
import DialogSelectorCiqCode from './components/DialogSelectorCiqCode'
import DialogSelectorGModel from './components/DialogSelectorGModel'

import { loadDataSource } from '@/api/redis'
import * as api from '@/api/entry/ieServices'

export default {
  name: 'GoodsInfo',
  customOption: {
    documentKeyDownFn: () => '',
  },
  components: {
    DialogSelectorGName,
    DialogSelectorCiqCode,
    DialogSelectorGModel,
  },
  directives: {
    XEnterindex,
  },
  props: {
    params: {
      type: Object,
      default: () => ({ id: '' }),
    },
    readonly: Boolean,
    isCopy: Boolean,
    defaultListD: Array,
  },
  data () {
    const ruleRequired = { required: true, message: '必填选项', trigger: 'blur' }
    return {
      gQtyFlag: false,
      acGQty: 1,
      loading: false,
      visibleDialogSelectorGName: false,
      visibleDialogSelectorCiqCode: false,
      visibleDialogSelectorGModel: false,
      listD: [],
      formD: {
        // seqNo: '', // 预录入编号
        oid: '', // 主键oid
        ciqCode: '', // 检验检疫编码
        ciqName: '', // 检验检疫名称
        codeTS: '', // 商品编号
        contrItem: '', // 备案序号
        declGoodsEname: '', // 商品英文名称
        declPrice: '', // 申报单价
        declTotal: '', // 申报总价
        destCode: '', // 目的地代码
        destinationCountry: '', // 最终目的国(地区)
        districtCode: '', // 境内目的地/境内货源地
        dutyMode: '', // 征减免税方式
        exgNo: '', // 货号
        exgVersion: '', // 版本号
        firstQty: '', // 第一法定数量
        firstUnit: '', // 第一计量单位
        gModel: '', // 商品规格、型号
        gName: '', // 商品名称
        gNo: '', // 商品序号
        gQty: '', // 申报数量
        gUnit: '', // 申报计量单位
        goodsSpec: '', // 检验检疫货物规格
        grossWet: '', // 毛重
        netWt: '', // 净重
        origPlaceCode: '', // 原产地区代码
        originCountry: '', // 原产地
        packNo: '', // 件数
        secondQty: '', // 第二法定数量
        secondUnit: '', // 第二计量单位
        tradeCurr: '', // 成交币制
      },
      formR: {
        codeTS: [
          ruleRequired,
        ],
        gName: [
          ruleRequired,
        ],
        gQty: [
          ruleRequired,
        ],
        gUnit: [
          ruleRequired,
        ],
        declPrice: [
          ruleRequired,
        ],
        declTotal: [
          ruleRequired,
        ],
        firstQty: [
          ruleRequired,
        ],
        firstUnit: [
          ruleRequired,
        ],
        tradeCurr: [
          ruleRequired,
        ],
        dutyMode: [
          ruleRequired,
        ],
        originCountry: [
          ruleRequired,
        ],
        destinationCountry: [
          ruleRequired,
        ],
        districtCode: [
          ruleRequired,
        ],
      },
      dataSourceKeys: {
        gUnit: 'codCusUnit',
        firstUnit: 'codCusUnit',
        secondUnit: 'codCusUnit',
        tradeCurr: 'codCusCurrNew',
        originCountry: 'codCusCountryNew',
        origPlaceCode: 'codCusChinaregionalism',
        dutyMode: 'codCusLevymode',
        districtCode: 'codCusDistrictrel',
        destinationCountry: 'codCusCountryNew',
        destCode: 'codCusChinaregionalism',
      },
      dataSource: {},
      currentRowKey: '',
    }
  },
  computed: {
    isReadonly () {
      return this.readonly
    },
  },
  watch: {
    params (newV, oldV) {
      if (newV.id && newV.id !== oldV.id) {
        this.fetchData(newV.id)
      }
    },
    defaultListD (newV) {
      if (this.isCopy && !this.params.id) {
        this.listD = newV
      }
    },
    // 'formD.gQty' (val) {
    //   if (parseFloat(val) > 0 && parseFloat(this.formD.declPrice) > 0) {
    //     this.formD.declTotal = (parseFloat(val) * parseFloat(this.formD.declPrice)).toFixed(2)
    //   }
    // },
    // 'formD.declPrice' (val) {
    //   if (parseFloat(val) > 0 && parseFloat(this.formD.gQty) > 0) {
    //     this.formD.declTotal = (parseFloat(val) * parseFloat(this.formD.gQty)).toFixed(2)
    //   }
    // },
    // 'formD.declTotal' (val) {
    //   if (parseFloat(val) > 0 && parseFloat(this.formD.gQty) > 0) {
    //     this.formD.declPrice = (parseFloat(val) / parseFloat(this.formD.gQty)).toFixed(4)
    //   }
    // }
  },
  methods: {
    inputCorrection,
    fetchData () {
      this.loading = true
      api.getSasGoodsList({ seqNo: this.params.id }).then(res => {
        this.listD = res.data
        this.loading = false
        if (res.data.length > 0) {
          const row = res.data.find(el => el.oid === this.currentRowKey)
          this.$nextTick(() => {
            this.$refs.vcTable.setCurrentRow(row || this.listD[0])
          })
        }
      }).catch(e => {
        this.loading = false
      })
    },
    addRow () {
      this.$refs.vcForm.resetFields()
      this.$refs.vcFieldFirst.focus()
    },
    saveForm (next) {
      const seqNo = this.params.id
      if (!this.isCopy && seqNo) {
        const data = { seqNo, ...this.formD }
        const oid = this.formD.oid
        const pushFn = oid ? api.updateSasGoods : api.addSasGoods
        this.loading = true
        pushFn(data).then(res => {
          // console.log(res)
          this.$refs.vcForm.resetFields()
          this.fetchData()
          this.$refs.vcXEnterindexGroup.toIndex(20)
          this.loading = false
        }).catch(e => {
          this.loading = false
        })
      } else {
        this.$message.error('请保存表头！')
      }
    },
    handleSave () {
      this.saveForm()
    },
    handleCopy (row) {
      this.addRow()
      objectFill(this.formD, row, { oid: '' })
      this.saveForm()
    },
    handleDelete (row) {
      if (!this.isCopy) {
        this.loading = true
        api.deleteSasGoodsByList(row.oid).then(res => {
          this.addRow()
          this.fetchData()
          this.loading = false
        }).catch(e => {
          this.loading = false
        })
      } else {
        this.$message.error('请保存表头！')
      }
    },
    handleCurrentChange (row) {
      objectFill(this.formD, row)
    },
    // 选择商品编码
    handleChooseGood (data, done) {
      if (!(!this.formD.codeTS && this.formD.gName) && this.formD.contrItem) {
        this.formD.gName = data.gName
      }
      this.formD.codeTS = data.codeTS
      this.formD.firstUnit = data.unit1 // 第一单位
      this.formD.firstUnitName = data.unitName1
      this.formD.secondUnit = data.unit2
      this.formD.secondUnitName = data.unitName2
      this.visibleDialogSelectorCiqCode = true
      done()
    },
    handleChooseCiqCode (data, done) {
      this.formD.ciqCode = data.expandNo
      this.formD.ciqName = data.hsCname
      done()
      this.visibleDialogSelectorGModel = true
    },
    handleChooseGModel (data, done) {
      this.formD.gModel = data
      done()
      this.$refs.vcXEnterindexGroup.toIndex(80)
    },
    handleValidate (field, bool, msg) {
      if (!bool) {
        setTimeout(() => {
          this.$refs.vcForm.clearValidate(field)
        }, 2500)
      }
    },
    changeDeclTotal () {
      this.gQtyFlag = true
    },
    changeDecl (type) {
      if (type === 1) { // 修改单价
        if (this.formD.declTotal && this.formD.gQty) {
          this.formD.declPrice = Math.round(this.formD.declTotal / this.formD.gQty * 10000) / 10000
        }
        this.$refs.declTotal.focus()
      } else if (type === 3) { // 修改总价
        if (this.formD.gQty && this.formD.declPrice) {
          this.formD.declTotal = Math.round(this.formD.gQty * this.formD.declPrice * 100) / 100
          this.$refs.gQty.focus()
        }
      } else if (type === 4) { // 修改总价
        if (this.formD.gQty && this.formD.declPrice) {
          this.formD.declTotal = Math.round(this.formD.gQty * this.formD.declPrice * 100) / 100
          this.$refs.declPrice.focus()
        }
      } else {
        this.$refs.declTotal.focus()
      }
      this.gQtyFlag = false
    },
  },
  created () {
    const _this = this
    this.$options.customOption.documentKeyDownFn = function (event) {
      if (event.keyCode === 13 && _this.gQtyFlag) { // 回车
        _this.changeDecl(_this.acGQty)
      } else if (event.keyCode === 37 && _this.gQtyFlag) { // 左箭头
        _this.acGQty = 1
      } else if (event.keyCode === 39 && _this.gQtyFlag) { // 右箭头
        _this.acGQty = 2
      }
    }
    document.addEventListener('keydown', this.$options.customOption.documentKeyDownFn)
  },
  mounted () {
    if (this.params.id) {
      this.fetchData()
    } else if (this.isCopy) {
      this.listD = this.defaultListD
    }
    loadDataSource(this.dataSourceKeys).then(data => {
      this.dataSource = data
    })
  },
}
</script>
<style lang="scss" scoped>
.cg-unit {
  display: inline-block;
  margin: 0 20px;
  padding: 12px 20px;
  text-align: center;
  line-height: 1;
  font-size: 14px;
  color: #409eff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
  background: #ecf5ff;
  cursor: pointer;
}

.cg-unit.active,
.cg-unit:hover {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}
</style>
