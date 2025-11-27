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
      @validate="handleValidate"
    >
      <el-form-item prop="oid" v-show="false"></el-form-item>
      <el-row>
        <el-col :span="8">
          <el-form-item label="出货日期" prop="shipmentdate">
            <el-date-picker
              style="width: 100%"
              v-model="formD.shipmentdate"
              v-x-enterindex="10"
              value-format="yyyy-MM-dd"
              :disabled="editable">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="编号" prop="boxsn">
            <el-input v-model.trim="formD.boxsn" v-x-enterindex="20" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="船务员" prop="createman">
            <el-input v-model.trim="formD.createman" v-x-enterindex="30" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="柜号" prop="boxno">
            <el-input v-model.trim="formD.boxno" v-x-enterindex="40" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="柜型" prop="boxtype">
            <el-input v-model.trim="formD.boxtype" v-x-enterindex="50" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="销售单号" prop="docno">
            <el-input v-model.trim="formD.docno" v-x-enterindex="60" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="交货条款" prop="deliverymode">
            <XFilterSelect
              v-model="formD.deliverymode"
              v-x-enterindex="70"
              :list="localDataSource.deliverymode"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单耗版本" prop="exgVersion">
            <el-input v-model.trim="formD.exgVersion" v-x-enterindex="80" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备案序号" prop="exgNo">
            <el-input v-model.trim="formD.exgNo" v-x-enterindex="90" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="货名" prop="productname">
            <el-input v-model.trim="formD.productname" v-x-enterindex="100" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="型号" prop="productmodel">
            <el-input v-model.trim="formD.productmodel" v-x-enterindex="110" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户型号" prop="cusmodel">
            <el-input v-model.trim="formD.cusmodel" v-x-enterindex="120" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="功率" prop="powers">
            <el-input v-model.trim="formD.powers" v-x-enterindex="130" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="实际数量" prop="outqtyactual">
            <el-input
              v-model.trim="formD.outqtyactual"
              v-x-enterindex="140"
              :disabled="editable"
              @keyup.native="inputCorrection(formD,'outqtyactual', 'integer')"
              @blur="inputCorrection(formD,'outqtyactual','float')"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单价" prop="price">
            <el-input
              v-model.trim="formD.price"
              v-x-enterindex="150"
              :disabled="editable"
              @keyup.native="inputCorrection(formD,'price', 'number')"
              @blur="inputCorrection(formD,'price','float'); formD.price = (+formD.price).toFixed(4)"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="币制" prop="currency">
            <XFilterSelect
              v-model="formD.currency"
              v-x-enterindex="160"
              :list="localDataSource.currency"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="箱数" prop="boxqtyactual">
            <el-input v-model.trim="formD.boxqtyactual" v-x-enterindex="170" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="运输公司" prop="transportcomp">
            <XFilterSelect
              v-model.trim="formD.transportcomp"
              v-x-enterindex="180"
              :list="localDataSource.transportcomp"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="启运口岸" prop="placereceived">
            <XFilterSelect
              v-model.trim="formD.placereceived"
              v-x-enterindex="190"
              :list="localDataSource.placereceived"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报关方式" prop="declaremode">
            <XFilterSelect
              v-model.trim="formD.declaremode"
              v-x-enterindex="200"
              :list="localDataSource.declaremode"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="船务备注" prop="shippingnote">
            <el-input v-model.trim="formD.shippingnote" v-x-enterindex="210" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="品牌" prop="brandname">
            <el-input v-model.trim="formD.brandname" v-x-enterindex="220" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="目的地" prop="salecountry">
            <el-input v-model.trim="formD.salecountry" v-x-enterindex="230" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结关时间" prop="heavyboxdate">
            <el-date-picker
              style="width: 100%"
              v-model="formD.heavyboxdate"
              v-x-enterindex="240"
              value-format="yyyy-MM-dd"
              type="date" :disabled="editable"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="毛重kg" prop="grossweight">
            <el-input
              v-model.trim="formD.grossweight"
              v-x-enterindex="250"
              :disabled="editable"
              @keyup.native="inputCorrection(formD,'grossweight', 'number')"
              @blur="inputCorrection(formD,'grossweight','float')"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="净重kg" prop="netweight">
            <el-input
              v-model.trim="formD.netweight"
              v-x-enterindex="260"
              :disabled="editable"
              @keyup.native="inputCorrection(formD,'netweight', 'number')"
              @blur="inputCorrection(formD,'netweight','float')"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="SO号码" prop="socode">
            <el-input v-model.trim="formD.socode" v-x-enterindex="270" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="船名航次" prop="vesselname">
            <el-input v-model.trim="formD.vesselname" v-x-enterindex="280" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商检" prop="commodityInspection">
            <el-input v-model.trim="formD.commodityInspection" v-x-enterindex="290" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="车牌号" prop="trucknumber">
            <el-input v-model.trim="formD.trucknumber" v-x-enterindex="300" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="outEntryNo">
            <div style="line-height: 0.95" slot="label">外送报关行海关编号</div>
            <el-input v-model.trim="formD.outEntryNo" v-x-enterindex="310" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="关务备注" prop="customsRmk">
            <XFilterSelect
              v-model.trim="formD.customsRmk"
              v-x-enterindex="320"
              :list="localDataSource.customsRmk"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总价" prop="outqtytotal">
            <el-input :value="(+formD.outqtytotal).toFixed(2)" v-x-enterindex="330" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="总净重" prop="nwtotal">
            <el-input v-model.trim="formD.nwtotal" v-x-enterindex="340" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总毛重" prop="gwtotal">
            <el-input v-model.trim="formD.gwtotal" v-x-enterindex="350" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="每箱件数" prop="boxnumper">
            <el-input v-model.trim="formD.boxnumper" v-x-enterindex="360" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="贸易方式" prop="clauseactual">
            <XFilterSelect
              v-model.trim="formD.clauseactual"
              v-x-enterindex="370"
              :list="localDataSource.clauseactual"
              hiddenId
              placeholder="请选择"
              :disabled="editable"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="运输方式" prop="transmethod">
            <el-input v-model.trim="formD.transmethod" v-x-enterindex="380" :disabled="editable"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户名称" prop="cusname">
            <el-input v-model.trim="formD.cusname" v-x-enterindex="390" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="企业单据时间" prop="receiveTime">
            <el-input v-model.trim="formD.receiveTime" v-x-enterindex="400" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出货单子行" prop="planitemcode">
            <el-input v-model.trim="formD.planitemcode" v-x-enterindex="410" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据状态" prop="chkStatus">
            <el-select v-model.trim="formD.chkStatus" v-x-enterindex="420"
                       :disabled="formD.chkStatus === '2' && !isChanged"
                       clearable>
              <el-option label="可用" value="1"></el-option>
              <el-option label="已分单" disabled value="2"></el-option>
              <el-option label="已删除" value="3"></el-option>
              <el-option label="已冻结" value="4"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import * as api from '@/api/sas/sasDeclShipmentInfo'
import { objectFill } from '@/utils/commonFn'
import calculator from '@/utils/calculator'
import inputCorrection from '@/utils/inputCorrection'
import XFilterSelect from '@/components/XFilterSelect'
import XEnterindex from '@/directives/x-enterindex'
import localDataSource from './localDataSource.js'

export default {
  name: 'EditForm',
  components: {
    XFilterSelect
  },
  directives: {
    XEnterindex,
  },
  data () {
    const required = [{ required: true, message: '不能为空', trigger: 'blur' }]
    return {
      formD: {
        oid: '',
        shipmentdate: '', // 出货日期
        boxsn: '', // 编号
        createman: '', // 船务员
        boxno: '', // 柜号
        boxtype: '', // 柜型
        docno: '', // 销售单号
        deliverymode: '', // 交货条款
        exgVersion: '', // 单耗版本
        exgNo: '', // 备案序号
        productname: '', // 货名
        productmodel: '', // 型号
        cusmodel: '', // 客户型号
        powers: '', // 功率
        outqtyactual: '', // 实际数量
        price: '', // 单价
        currency: '', // 币制
        boxqtyactual: '', // 箱数
        transportcomp: '', // 运输公司
        placereceived: '', // 启运口岸
        declaremode: '', // 报关方式
        shippingnote: '', // 船务备注
        brandname: '', // 品牌
        salecountry: '', // 目的地
        heavyboxdate: '', // 结关时间
        grossweight: '', // 毛重kg
        netweight: '', // 净重kg
        socode: '', // SO号码
        vesselname: '', // 船名航次
        commodityInspection: '', // 商检
        trucknumber: '', // 车牌号
        outEntryNo: '', // 外送报关行海关编号
        customsRmk: '', // 关务备注
        outqtytotal: '', // 总价
        nwtotal: '', // 总净重
        gwtotal: '', // 总毛重
        boxnumper: '', // 每箱件数
        clauseactual: '', // 贸易方式
        transmethod: '', // 运输方式
        cusname: '', // 客户名称
        receiveTime: '',
        planitemcode: '', // 出货单子行
        chkStatus: '' // 单据状态
      },
      rulesD: {
        netweight: [
          ...required,
          {
            validator: (rule, value, cb) => {
              if (value > this.formD.grossweight) {
                cb(new Error('净重不能大于毛重'))
              } else {
                cb()
              }
            },
            trigger: 'blur'
          }
        ],
        boxsn: required,
        boxno: required,
        deliverymode: required,
        outqtyactual: required,
        price: required,
        currency: required,
        boxqtyactual: required,
        placereceived: required,
        salecountry: required,
        grossweight: required,
        clauseactual: required,
        customsRmk: required,
      },
      cacheFormD: '',
      localDataSource,
    }
  },
  computed: {
    editable () {
      return !(this.formD.chkStatus === '1' || (this.formD.chkStatus || '') === '')
    },
    isChanged () {
      return JSON.stringify(this.formD) !== this.cacheFormD
    }
  },
  watch: {
    'formD.price': function (v) {
      this.formD.outqtytotal = +calculator(v).mul(this.formD.outqtyactual)
    },
    'formD.outqtyactual': function (v) {
      this.formD.outqtytotal = +calculator(v).mul(this.formD.price)
    }
  },
  methods: {
    inputCorrection,
    reset () {
      this.$refs.vcForm.resetFields()
      this.formD.outqtytotal = +calculator(this.formD.outqtyactual).mul(this.formD.price)
      this.cacheFormD = JSON.stringify(this.formD)
    },
    setValues (obj) {
      objectFill(this.formD, obj, { outqtytotal: +calculator(obj.outqtyactual).mul(obj.price) })
      this.cacheFormD = JSON.stringify(this.formD)
    },
    setValue (field, value) {
      if (this.formD[field] !== undefined) {
        this.formD[field] = value
      }
    },
    hasChanged () {
      return this.isChanged
    },
    save () {
      return new Promise((resolve, reject) => {
        console.log(this.formD)
        this.$refs.vcForm.validate((valid) => {
          if (valid) {
            const saveFn = this.formD.oid ? api.updateSasDeclShipmentInfo : api.addSasDeclShipmentInfo
            saveFn(this.formD).then(res => {
              this.$message.success('保存成功')
              resolve(res)
              this.$emit('save', res)
            }).catch(e => {
              reject(e)
            })
          }
        })
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.vcForm.clearValidate()
        }, 3000)
      })
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.vcForm.clearValidate()
        }, 3000)
      }
    }
  },
  created () {
    this.cacheFormD = JSON.stringify(this.formD)
  },
  mounted () {
  }
}
</script>
