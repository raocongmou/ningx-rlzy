<template>
  <the-page>
    <el-card>
      <div style="margin-bottom: 10px">
        <el-button size="small" icon="el-icon-back" @click="handleBack">返回</el-button>
      </div>
      <el-tabs v-model="activeName" type="card">
        <el-tab-pane label="表头" name="head">
          <x-dynamic-form
            ref="dynamicForm"
            :value="formD"
            :readonly="isView"
            :fields="formFields">
            <div style="text-align: center; width:100%; margin-top: 20px" v-if="!isView">
              <el-button icon="el-icon-save" type="primary" @click="handleSave">保存</el-button>
            </div>
          </x-dynamic-form>
        </el-tab-pane>
        <el-tab-pane label="表体" name="body" :disabled="!formD.oid">
          <keep-alive>
            <detail-table-body
              :isView="isView"
              :params="{seqNo: formD.seqNo, mtpckEndprdMarkcd: formD.mtpckEndprdMarkcd, iEFlag: formD.stockTypecd }"
              v-if="formD.oid && activeName === 'body'"
            />
          </keep-alive>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </the-page>
</template>
<script>
import { createDate, dateFormat } from '@/utils/index'
import * as api from '@/api/sas/sasAeoStock'
import ThePage from '@/components/ThePage'
import DetailTableBody from './DetailTableBody'
import localDictionary from '../../localDictionary.json'

export default {
  name: 'AeoStockDetail',
  components: {
    ThePage,
    DetailTableBody,
  },
  inject: ['pageSetting'],
  props: {
    isView: Boolean,
    pageType: {
      type: String,
      defalut: 'npts', // 手册：npts，账册：ems
    },
    params: {
      type: Object,
      default: () => ({
        oid: ''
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
        {
          name: 'stockTypecd',
          label: '出入库类型',
          type: 'select',
          value: 'E',
          valueList: localDictionary.stockTypecd.slice(1),
          rules: required,
          handChange: (v) => {
            console.log(v)
            this.getFieldSasStockNo(v)
          }
        },
        {
          name: 'mtpckEndprdMarkcd',
          label: '成品/料件',
          type: 'select',
          value: 'E',
          valueList: localDictionary.mtpckEndprdMarkcd.slice(1),
          rules: required,
        },
        {
          name: 'stockDate',
          label: '出入库日期',
          type: 'date',
          value: dateFormat(createDate())
        },
        { name: 'sasStockNo', label: '出入库单号', type: 'text', value: '', rules: required },
        { name: 'storageType', label: '库别', type: 'text', value: '' },
        { name: 'storageKeeper', label: '库管理员', type: 'text', value: '' },
        { name: 'dept', label: '部门', type: 'text', value: '' },
        { name: 'inputerName', label: '录入人员', type: 'text', value: '', disabled: true },
        { name: 'createTime', label: '录入时间', type: 'text', value: '', disabled: true },
        { name: 'rmk', label: '备注', type: 'text', value: '', colSpan: 24 },
      ],
      formD: {
        oid: this.params.oid,
        seqNo: '',
        stockTypecd: 'E',
        sasStockNo: '',
        mtpckEndprdMarkcd: 'E',
      }
    }
  },
  watch: {
    params (newV) {
      this.formD.oid = newV.oid
      this.getData()
    },
  },
  methods: {
    getData () {
      if (this.formD.oid) {
        api.viewById(this.formD.oid).then(res => {
          this.formD = res.data
        })
      }
    },
    getFieldSasStockNo (type) {
      if (!this.formD.oid) {
        api.getMaxSasStockNo(type || this.formD.stockTypecd).then(res => {
          this.$refs.dynamicForm.setValue('sasStockNo', res.data)
        })
      }
    },
    handleSave () {
      this.$refs.dynamicForm.submit().then(data => {
        const submitFn = data.oid ? api.updateList : api.addList
        submitFn(Object.assign({}, data, {
          seqNo: this.formD.seqNo,
          category: this.pageSetting.category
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
    this.getFieldSasStockNo()
  }
}
</script>
