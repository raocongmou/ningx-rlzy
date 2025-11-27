<template>
  <div>
    <el-form ref="form" :model="formData" :rules="rules" label-width="110px" size="mini" :disabled="readOnly">
      <el-row>
        <el-col :span="6">
          <el-form-item label="业务单据编号" prop="realSeqNo">
            <el-input :maxlength="20" v-model="formData.realSeqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目名称" prop="proName">
            <el-input type="textarea" rows="1" :maxlength="20" v-model="formData.proName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="物资编码" prop="gdsMtno">
            <el-input :maxlength="20" ref="gdsMtno" v-model="formData.gdsMtno" :disabled="inputDis1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="商品编码" prop="gdecd">
            <el-input :maxlength="20" v-model="formData.gdecd" :disabled="inputDis2"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="商品名称" prop="gdsNm">
            <el-input :maxlength="255" v-model="formData.gdsNm"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
            <el-input :maxlength="255" v-model="formData.gdsSpcfModelDesc"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="品牌" prop="brandName">
            <el-input :maxlength="255" v-model="formData.brandName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item label="规范申报" prop="normGdsSpcfModelDesc">
            <el-input type="textarea" rows="1" :maxlength="255" v-model="formData.normGdsSpcfModelDesc" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="企业计量单位" prop="entUnitcd">
            <el-input v-model="formData.entUnitcd"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item label="申报计量单位" prop="dclUnitcd">
            <x-filter-select
              v-model="formData.dclUnitcd"
              :list="optionDataSource.codCusUnit"
            />
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item label="企业单位比例因子" prop="entSfVal" label-width="140px">
            <el-input v-model.trim="formData.entSfVal" type="number"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item label="重量比例因子" prop="wtSfVal">
            <el-input v-model.trim="formData.wtSfVal" type="number"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="进出口标志" prop="ieflag">
            <el-select v-model="formData.ieflag" filterable placeholder="请选择">
              <el-option label="进口" value="I"></el-option>
              <el-option label="出口" value="E"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="料件/成品标志" prop="mtpckEndproMarkcd">
            <x-filter-select
              v-model="formData.mtpckEndproMarkcd"
              :list="optionDictionary.MTPCK_TYPECD"
            ></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单据编号" prop="seqNo">
            <el-input v-model="formData.seqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单据状态" prop="chkStatus">
            <x-filter-select v-model="formData.chkStatus" disabled :list="dataDictionary.chkStatus"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="要素补充状态" prop="chkStatus">
            <x-filter-select v-model="formData.chkStatus" disabled :list="dataDictionary.chkStatus"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="技术人员名称" prop="technicalName">
            <el-input v-model="formData.technicalName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="校对状态" prop="approveStatus">
            <x-filter-select v-model="formData.approveStatus" disabled
                             :list="dataDictionary.approveStatus"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="校对企业名称" prop="approveEtpsName">
            <el-input v-model="formData.approveEtpsName" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="校对人名称" prop="approveName">
            <el-input v-model="formData.approveName" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item label="备注" prop="note">
            <el-input :maxlength="255" v-model="formData.note"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import dataDictionary from '../dataDictionary'
import { loadDataSource, getDictionary } from '@/api/redis'

export default {
  props: {
    pageStatus: {
      type: String,
      default: 'add'
    },
    preClassifyStatus: {
      type: String,
      default: '1'
    },
    readOnly: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      dataDictionary,
      optionDataSource: {
        codCusUnit: []
      },
      optionDictionary: {
        MTPCK_TYPECD: []
      },
      formData: {
        oid: '',
        realSeqNo: '', // 业务单据编号
        proName: '', // 项目名称
        gdsMtno: '', // 企业原始料号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        gdsSpcfModelDesc: '', // 规格型号
        normGdsSpcfModelDesc: '', // 规范申报要素
        brandName: '', // 品牌
        entUnitcd: '', // 企业计量单位
        dclUnitcd: '', // 申报计量单位
        entSfVal: '', // 企业单位比例因子
        wtSfVal: '', // 重量比例因子
        ieflag: '', // 进出口标志
        mtpckEndproMarkcd: '', // 料件成品标志
        seqNo: '', // 单据编号
        chkStatus: '', // 单据状态
        technicalName: '', // 技术人员名称
        approveStatus: '', // 货代校对状态
        approveEtpsName: '', // 货代企业名称
        approveName: '', // 货代操作员名称
        note: '' // 备注

        // gdecdP: '', // 参考商品编码
        // reviewrStatus: '', // 复核状态
        // bizopEtpsno: '', // 经营企业编号
        // originCountry: '', // 原产地
        // dictPer: '', // 当前操作人
        // chkStatusNm: '', // 单据状态名称
        // element: '', // 要素项名称
        // elementValue: '', // 要素项内容
        // technicalNo: '', // 技术人员账号
        // classifyEndTime: '', // 要素补充完成时间
        // classifyBeginTime: '', // 要素补充开始时间
        // approveTime: '', // 校对时间
        // approvePer: '', // 货代人员账号
        // approveEtpsNo: '', // 货代企业代码
        // approveNote: '', // 货代退单原因

        // createBy: '', // 创建人代码
        // createTime: '', // 创建时间
        // updateBy: '', // 修改人代码
        // updateTime: '', // 修改时间
      },
      rules: {
        proName: [{ required: true, message: '项目名称不能为空' }],
        gdsMtno: [{ required: true, message: '物资编码不能为空' }],
        gdsNm: [{ required: true, message: '商品名称不能为空' }],
        // gdsSpcfModelDesc: [{ required: true, message: '规格型号不能为空' }],
        // brandName: [{ required: true, message: '品牌不能为空' }],
        ieflag: [{ required: true, message: '进出口标志不能为空' }]
      },
      rowData: {}
    }
  },
  watch: {
    formData () {
      this.$forceUpdate()
    }
  },
  computed: {
    inputDis1 () {
      if (this.preClassifyStatus === '1') {
        return false
      } else if ((this.rowData.reviewrStatus === '1' || !this.rowData.reviewrStatus) && this.rowData.chkStatus === '1') {
        return false
      } else {
        return true
      }
    },
    inputDis2 () {
      if (this.rowData.reviewrStatus === '1' && (this.rowData.chkStatus === '2' || this.rowData.chkStatus === '3')) {
        return false
      } else {
        return true
      }
    },
    inputDis3 () {
      if (this.rowData.reviewrStatus === '' && (this.rowData.chkStatus === '1' || this.rowData.chkStatus === '2')) {
        return false
      } else {
        return true
      }
    },
    inputDis4 () {
      if ((this.rowData.reviewrStatus === '1' || this.rowData.reviewrStatus === '') && (this.rowData.chkStatus === '1' || this.rowData.chkStatus === '2')) {
        return false
      } else {
        return true
      }
    }
  },
  mounted () {
    getDictionary(Object.keys(this.optionDictionary).join(',')).then(res => {
      this.optionDictionary = res.data
    })
    loadDataSource({ codCusUnit: 'codCusUnit' }).then(res => {
      this.optionDataSource = res
    })
  },
  methods: {
    initAdd () {
      this.rowData = {}
      this.$refs.form.resetFields()
      this.formData.chkStatus = '1'
      this.formData.oid = ''
      this.$refs.gdsMtno.focus()
    },
    echoData (rowData) {
      this.$refs.form.resetFields()
      this.rowData = rowData
      for (let prop in this.formData) {
        if (rowData[prop]) {
          this.formData[prop] = rowData[prop]
        }
      }
    },
    validate () {
      return new Promise((resolve, reject) => {
        this.$refs.form.validate().then(data => {
          resolve(data)
        }).catch(_ => {
          reject(new Error())
        })
      })
    },
    handleSave () {
      return this.validate().then(data => {
        return Object.assign({}, this.formData)
      })
    }
  }
}
</script>
