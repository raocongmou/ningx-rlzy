<template>
  <the-page>
    <el-card>
      <div style="margin-bottom: 10px" v-if="$listeners.backList">
        <el-button size="small" icon="el-icon-back" @click="handleBack">返回</el-button>
      </div>
      <el-tabs v-model="activeName" type="card">
        <el-tab-pane label="申请单表头" name="head">
          <x-dynamic-form
              ref="dynamicForm"
              labelWidth="160px"
              :value="formD"
              :readonly="isView"
              :fields="formFields">
            <div style="text-align: center; width:100%; margin-top: 20px" v-if="!isView">
              <el-button icon="el-icon-save" type="primary" @click="handleSave">保存</el-button>
            </div>
          </x-dynamic-form>
        </el-tab-pane>
        <el-tab-pane label="申请单明细" name="body" :disabled="!formD.oid">
          <keep-alive>
            <detail-table-body
                :isView="isView"
                :params="{seqNo: formD.seqNo }"
                v-if="formD.oid && activeName === 'body'"
            />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="单证管理" name="docSet" :disabled="!formD.oid">
          <detail-doc
              :isView="isView"
              :params="{seqNo: formD.seqNo }"
              v-if="formD.oid && activeName === 'docSet'"
          />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </the-page>
</template>
<script>
import { createDate, dateFormat } from '@/utils/index'
import api from '@/api/crrc/copDecDclBsc'
import ThePage from '@/components/ThePage'
import DetailTableBody from './DetailTableBody'
import DetailDoc from './DetailDoc'
import localDictionary from '../localDictionary.json'

export default {
  name: 'PurchaseRequisitionsDetail',
  components: {
    ThePage,
    DetailTableBody,
    DetailDoc,
  },
  props: {
    isView: Boolean,
    pageType: {
      type: String,
      defalut: 'npts', // 手册：npts，账册：ems
    },
    params: {
      type: Object,
      default: () => ({
        oid: '',
        ieflag: 'E',
      })
    }
  },
  data () {
    const required = [{ required: true, message: '必填字段不能为空！' }]
    return {
      activeName: 'head',
      loading: false,
      formFields: [
        { name: 'oid', type: 'hidden', value: '' },
        { type: 'text', value: '', name: 'seqNo', label: '业务单据号', rules: required },
        // { type: 'text', value: '', name: 'proNo', label: '项目号' },
        // { type: 'text', value: '', name: 'proName', label: '项目名称' },
        // { type: 'text', value: '', name: 'conNo', label: '合同号' },
        { type: 'text', value: '', name: 'overseasCCode', label: '境外收发货人编码' },
        { type: 'text', value: '', name: 'overseasCEname', label: '境外收发货人名称', rules: required },
        { type: 'text', value: '', name: 'overseasCTel', label: '境外收发货人电话' },
        { type: 'text', value: '', name: 'overseasCDir', label: '境外收发货人地址', rules: required },
        {
          type: 'filterSelect',
          value: '',
          name: 'supvModecd',
          label: '监管方式',
          dataSource: 'codCusTrade',
          rules: required,
        },
        { type: 'text', value: '', name: 'tradeScpe', label: '贸易条款' },
        { type: 'text', value: '', name: 'decCode', label: '清关代理' },
        { type: 'text', value: '', name: 'cargoName', label: '运输代理' },
        {
          type: 'date',
          name: 'takeDate',
          label: '发货日期',
          value: dateFormat(createDate(), 'yyyy-MM-dd HH:mm:ss')
        },
        {
          type: 'select',
          value: 'N',
          name: 'isSendDec',
          label: '是否已推送报关',
          valueList: localDictionary.is,
          disabled: true,
        },
        { type: 'text', value: '', name: 'isSendDecDate', label: '推送报关日期', disabled: true },
        {
          type: 'select',
          value: 'N',
          name: 'isMerge',
          label: '是否拼单',
          valueList: localDictionary.is,
          disabled: true,
        },
        { type: 'text', value: '', name: 'note', label: '备注', colSpan: 16 },
      ],
      formD: {
        oid: this.params.oid,
        ieflag: this.params.ieflag,
        seqNo: '',
      }
    }
  },
  watch: {
    params (newV) {
      this.formD.oid = newV.oid
      this.formD.ieflag = newV.ieflag
      this.getData()
    },
  },
  methods: {
    getData () {
      if (this.formD.oid) {
        api.queryById(this.formD.oid).then(res => {
          this.formD = res.data || this.formD
        })
      }
    },
    handleSave () {
      this.$refs.dynamicForm.submit().then(data => {
        const submitFn = data.oid ? api.update : api.insert
        console.log(this.formD)
        console.log(this.params)
        debugger
        submitFn(Object.assign({}, data, {
          seqNo: this.formD.seqNo || data.seqNo,
          ieflag: this.formD.ieflag || data.ieflag,
        })).then(res => {
          this.formD = res.data
          this.$message.success('保存成功')
        })
      })
    },
    handleBack () {
      this.$emit('backList')
    }
  },
  mounted () {
    this.getData()
  }
}
</script>
