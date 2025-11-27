<template>
  <div class="bill--box">
    <el-form
      class="info-box"
      ref="vcForm"
      :model="formD"
      :rules="rulesD"
      label-width="100px"
      size="mini"
      v-bind="$attrs"
      v-on="$listeners"
      :disabled="readonly"
      @validate="handleValidate"
    >
      <el-form-item prop="oid" v-show="false"></el-form-item>
      <el-row>
        <el-col :span="8">
          <el-form-item label="序号" prop="gdsSeqno">
            <el-input v-model.trim="formD.gdsSeqno" v-x-enterindex="10" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业料号" prop="gdsMtno">
            <el-input v-model.trim="formD.gdsMtno" v-x-enterindex="20"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="料号说明" prop="gdsMtnoName">
            <el-input v-model.trim="formD.gdsMtnoName" v-x-enterindex="30"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="出入库数量" prop="stockQty">
            <el-input
              v-model.trim="formD.stockQty"
              v-x-enterindex="40"
              type="number"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出入库重量" prop="stockWt">
            <el-input
              v-model.trim="formD.stockWt"
              v-x-enterindex="50"
              type="number"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报数量" prop="dclQty">
            <el-input
              v-model.trim="formD.dclQty"
              v-x-enterindex="60"
              type="number"
              @blur="handleFieldChange(formD.dclQty,'dclQty')"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="单价" prop="dclUprcAmt">
            <el-input
              type="number"
              v-x-enterindex="70"
              v-model.trim="formD.dclUprcAmt"
              @blur="inputCorrection(formD,'dclUprcAmt','float');handleFieldChange(formD.dclUprcAmt,'dclUprcAmt')"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="金额" prop="dclTotalAmt">
            <el-input
              type="number"
              v-x-enterindex="80"
              v-model.trim="formD.dclTotalAmt"
              @blur="inputCorrection(formD,'dclTotalAmt','float');handleFieldChange(formD.dclTotalAmt,'dclTotalAmt')"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="币制" prop="dclCurrcd">
            <XFilterSelect
              v-model.trim="formD.dclCurrcd"
              v-x-enterindex="90"
              :list="dataSource.dclCurrcd"
              placeholder="请选择"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="销售订单" prop="entPoNo">
            <el-input v-model.trim="formD.entPoNo" v-x-enterindex="100"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工单" prop="workOrderNo">
            <el-input v-model.trim="formD.workOrderNo" v-x-enterindex="110"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业单位" prop="dclUnitcd">
            <el-input v-model.trim="formD.dclUnitcd" v-x-enterindex="120"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="内部归并序号" prop="putrecSeqno">
            <el-input disabled v-model="formD.putrecSeqno" v-x-enterindex="130"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品编码" prop="gdecd">
            <el-input v-model.trim="formD.gdecd" v-x-enterindex="140" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品名称" prop="gdsNm">
            <el-input v-model.trim="formD.gdsNm" v-x-enterindex="150" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
            <el-input v-model.trim="formD.gdsSpcfModelDesc" v-x-enterindex="160"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户/供应商" prop="customer">
            <el-input v-model.trim="formD.customer" v-x-enterindex="170"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="手册(账册)编号" prop="putrecNo">
            <XFilterSelect
              v-model="formD.putrecNo"
              v-x-enterindex="180"
              :list="optionList.putrecNo"
              @change="v=>handleFieldChange(v,'putrecNo')"
              placeholder="请选择"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="BOM版本号" prop="ucnsVerno">
            <XFilterSelect
              v-model="formD.ucnsVerno"
              v-x-enterindex="190"
              :list="optionList.ucnsVerno"
              :disabled="!(formD.putrecNo && formD.putrecSeqno)"
              placeholder="请选择"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="核注清单" prop="bondInvtNo">
            <XFilterSelect
              v-model="formD.bondInvtNo"
              v-x-enterindex="200"
              :list="optionList.bondInvtNo"
              :disabled="!formD.putrecNo"
              @change="v=>handleFieldChange(v,'bondInvtNo')"
              placeholder="请选择"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="核注清单序号" prop="invtNo">
            <XFilterSelect
              v-model="formD.invtNo"
              v-x-enterindex="210"
              hidden-id
              :list="optionList.invtNo"
              :disabled="!formD.bondInvtNo"
              placeholder="请选择"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="录入人员" prop="inputerName">
            <el-input v-model.trim="formD.inputerName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入时间" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import * as api from '@/api/sas/sasAeoStockDetail'
import { loadDataSource } from '@/api/redis'
import { objectFill } from '@/utils/commonFn'
import inputCorrection from '@/utils/inputCorrection'
import XFilterSelect from '@/components/XFilterSelect'
import XEnterindex from '@/directives/x-enterindex'

export default {
  name: 'EditForm',
  components: {
    XFilterSelect
  },
  directives: {
    XEnterindex,
  },
  inject: ['pageSetting'],
  props: {
    value: { type: Object, default: () => ({}) },
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        iEFlag: 'E',
        mtpckEndprdMarkcd: 'E',
      })
    },
    readonly: Boolean,
  },
  data () {
    const required = [{ required: true, message: '必填字段不能为空！' }]
    return {
      formD: {
        oid: '',
        gdsSeqno: '', // 序号
        gdsMtno: '', // 企业料号
        gdsMtnoName: '', // 料号说明
        stockQty: '', // 出入库数量
        stockWt: '', // 出入库重量
        dclQty: '', // 申报数量
        entPoNo: '', // 销售订单
        workOrderNo: '', // 工单
        dclUnitcd: '', // 企业单位
        dclUprcAmt: '', // 单价
        dclTotalAmt: '', // 金额
        gdsSpcfModelDesc: '', // 规格型号
        putrecSeqno: '', // 内部归并序号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        bondInvtNo: '', // 核注清单
        invtNo: '', // 核注清单序号
        customer: '', // 客户/供应商
        putrecNo: '', // 手册(账册)编号
        ucnsVerno: '', // BOM版本号
        dclCurrcd: '', // 币制
        inputerName: '', // 录入人员
        createTime: '', // 录入时间
      },
      rulesD: {
        gdsSeqno: required,
        gdsMtno: [
          ...required,
          {
            validator: (rule, value, cb) => {
              if (value) {
                api.getDataByGdsMtno({
                  mtpckEndprdMarkcd: this.params.mtpckEndprdMarkcd,
                  gdsMtno: value,
                  docType: this.pageSetting.category === 'npts' ? 'A1401' : null,
                }).then(res => {
                  this.formD.gdsMtnoName = res.data.gdsNm
                  this.formD.gdsSpcfModelDesc = res.data.gdecd
                  this.formD.dclUnitcd = res.data.entUnitcd
                  // 内部归并序号
                  this.formD.putrecSeqno = res.data.gNo
                  this.handleFieldChange(this.formD.putrecSeqno, 'putrecSeqno')
                  cb()
                }).catch(e => {
                  cb(new Error('企业料号不存在！'))
                })
              } else {
                cb()
              }
            },
            trigger: 'blur'
          }
        ],
      },
      dataSourceKeys: {
        dclCurrcd: 'codCusCurr',
      },
      dataSource: {},
      optionList: {
        putrecSeqno: [],
        putrecNo: [],
        ucnsVerno: [],
        bondInvtNo: [],
        invtNo: [],
      },
      cacheFormD: '',
    }
  },
  watch: {
    value (v) {
      this.setValues(v)
      this.loadFieldGdsMtno()
      this.loadOptionList()
    },
    params (v) {
      this.loadFieldGdsMtno()
      this.loadOptionList()
    }
  },
  methods: {
    inputCorrection,
    reset () {
      this.$refs.vcForm.resetFields()
      this.cacheFormD = JSON.stringify(this.formD)
    },
    setValues (obj) {
      objectFill(this.formD, obj)
      this.cacheFormD = JSON.stringify(this.formD)
    },
    hasChanged () {
      return JSON.stringify(this.formD) !== this.cacheFormD
    },
    submit () {
      return new Promise((resolve, reject) => {
        this.$refs.vcForm.validate((valid) => {
          // const validateGdsMtno = () => {
          //   const isGdsMtno = this.formD.invtNo === '' || (this.optionList.invtNo || []).some(el => el.gdsMtno === this.formD.gdsMtno)
          //   !isGdsMtno && this.$message.error('“核注清单序号”对应的料号跟“企业料号”不一致!')
          //   return isGdsMtno
          // }
          // if (valid && validateGdsMtno()) {
          if (valid) {
            const data = Object.assign({}, this.formD, { category: this.pageSetting.category })
            resolve(data)
            this.$emit('save', data)
          }
        })
        this.clearValidate()
      })
    },
    clearValidate () {
      clearTimeout(this.__stoId)
      this.__stoId = setTimeout(() => {
        this.$refs.vcForm.clearValidate()
      }, 3000)
    },

    handleValidate (field, valid, err) {
      if (!valid) {
        this.clearValidate()
      }
    },

    // 获取序号
    loadFieldGdsMtno () {
      if (this.formD.oid === '' && this.params.seqNo) {
        api.getMaxGdsSeqno(this.params.seqNo).then(res => {
          this.setValues({ gdsSeqno: res.data })
        })
      }
    },

    // 获取字段下拉列表数据
    loadOptionList () {
      // 手册(账册)编号
      api.getPutrecNo(this.pageSetting.category).then(res => {
        this.optionList.putrecNo = res.data
      })
      // 手册(账册)编号->核注清单
      if (this.formD.putrecNo) {
        this.handleFieldChange(this.formD.putrecNo, 'putrecNo')
      }
      // 核注清单->核注清单序号
      if (this.formD.bondInvtNo) {
        this.handleFieldChange(this.formD.bondInvtNo, 'bondInvtNo')
      }
      // 内部归并序号,手册(账册)编号->BOM版本号
      if (this.formD.putrecSeqno && this.formD.putrecNo) {
        this.handleFieldChange(this.formD.putrecSeqno, 'putrecSeqno')
      }
    },

    // 表单字段联动处理
    handleFieldChange (value, fieldName) {
      // 内部归并序号->商品编号，商品名称
      if (fieldName === 'putrecSeqno') {
        api.selectByGMarkAndGdsSeqno(value, this.params.mtpckEndprdMarkcd).then(res => {
          this.formD.gdsNm = res.data.gdsNm
          this.formD.gdecd = res.data.gdecd
        })
      }

      // 内部归并序号&&手册(账册)编号->BOM版本号
      if (fieldName === 'putrecSeqno' || fieldName === 'putrecNo') {
        if (this.formD.putrecSeqno && this.formD.putrecNo) {
          api.getUcnsVerno({
            endprdSeqno: this.formD.putrecSeqno,
            emsNo: this.formD.putrecNo,
          }).then(res => {
            this.optionList.ucnsVerno = res.data
            if (res.data.length === 0) {
              this.formD.ucnsVerno = ''
            }
          })
        } else {
          this.formD.ucnsVerno = ''
        }
      }
      // 手册(账册)编号->核注清单
      if (fieldName === 'putrecNo') {
        if (value) {
          api.getBondInvtNo({
            iEFlag: this.params.iEFlag,
            docType: this.pageSetting.docType,
            putrecNo: this.formD.putrecNo,
            mtpckEndprdMarkcd: this.params.mtpckEndprdMarkcd,
          }).then(res => {
            this.optionList.bondInvtNo = res.data
            if (res.data.length === 0) {
              this.formD.bondInvtNo = ''
              this.formD.invtNo = ''
            }
          })
        } else {
          this.formD.bondInvtNo = ''
          this.formD.invtNo = ''
        }
      }
      // 核注清单->核注清单序号
      if (fieldName === 'bondInvtNo') {
        if (value) {
          api.getInvtNo(this.params.iEFlag, value).then(res => {
            this.optionList.invtNo = res.data
            if (res.data.length === 0) {
              this.formD.invtNo = ''
            }
          })
        } else {
          this.formD.invtNo = ''
        }
      }

      // 单价->金额 | 金额->单价 | 申报数量->[单价|金额]
      if (['dclQty', 'dclUprcAmt', 'dclTotalAmt'].includes(fieldName)) {
        this.formD.dclQty = this.formD.dclQty || 1
        switch (fieldName) {
          case 'dclQty':
          case 'dclUprcAmt':
            this.formD.dclUprcAmt = +(+this.formD.dclUprcAmt).toFixed(5)
            this.formD.dclTotalAmt = +(this.formD.dclUprcAmt * this.formD.dclQty).toFixed(5)
            break
          case 'dclTotalAmt':
            this.formD.dclTotalAmt = +(+this.formD.dclTotalAmt).toFixed(5)
            this.formD.dclUprcAmt = +(this.formD.dclTotalAmt / this.formD.dclQty).toFixed(5)
            break
        }
      }
    }
  },
  created () {
    loadDataSource(this.dataSourceKeys).then(res => {
      this.dataSource = res
    })
    this.cacheFormD = JSON.stringify(this.formD)
  },
  destroyed () {
    this['__stoId'] && clearTimeout(this.__stoId)
  }
}
</script>
