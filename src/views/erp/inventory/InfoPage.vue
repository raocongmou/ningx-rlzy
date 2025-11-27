<template>
  <the-page>
    <div class="info-title">库存管理-{{infoTitle}}</div>
    <div class="info-box">
      <div class="btns-div">
        <el-button icon="el-icon-back" @click="goBack" size="mini">返回</el-button>
        <el-button v-if="saveBtnVisible" @click="handleSave" type="success" size="mini">保存</el-button>
      </div>
      <el-tabs type="border-card" v-model="activeTabName" @tab-click="handleTabClick">
        <el-tab-pane name="head" label="表头">
          <el-form ref="headForm" :disabled="docType === 'view'" :model="headForm" :rules="rules" size="small" label-width="120px">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item :label="(isNpts?'手册':'账册')+'编号'" prop="putrecNo">
                  <x-filter-select v-model="headForm.putrecNo" :list="emlList" :disabled="pageType !== 'add'"></x-filter-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="盘点日期" prop="inventoryTime">
                  <el-date-picker
                    v-model.trim="headForm.inventoryTime"
                    :editable="true"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    type="date"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="备注" prop="rmk">
                  <el-input v-model="headForm.rmk"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-tab-pane>
        <el-tab-pane name="preExg" v-if="headForm.oid" label="企业原始成品">
          <pre-exg-tab v-if="activeTabName === 'preExg'" :parentType="pageType" :parentOid="headForm.oid"></pre-exg-tab>
        </el-tab-pane>
        <el-tab-pane name="preImg" v-if="headForm.oid" label="企业原始料件">
          <pre-img-tab v-if="activeTabName === 'preImg'" :putrecNo="headForm.putrecNo" :parentType="pageType" :parentOid="headForm.oid"></pre-img-tab>
        </el-tab-pane>
        <el-tab-pane name="img" v-if="headForm.oid" label="备案料件">
          <img-tab v-if="activeTabName === 'img'" :putrecNo="headForm.putrecNo" :parentType="pageType" :parentOid="headForm.oid"></img-tab>
        </el-tab-pane>
      </el-tabs>
    </div>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/inventory'
import { getEmlNoList } from '@/api/common'
import Cookies from 'js-cookie'
import ImgTab from './components/ImgTab'
import PreImgTab from './components/PreImgTab'
import PreExgTab from './components/PreExgTab'
export default {
  components: {
    ImgTab,
    PreImgTab,
    PreExgTab
  },
  props: {
    oid: String,
    pageType: {
      type: String,
      default: 'add'
    }
  },
  data () {
    const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
    return {
      activeTabName: 'head',
      docType: 'add',
      emlList: [],
      headForm: {
        oid: '',
        putrecNo: '',
        inventoryTime: '',
        rmk: ''
      },
      rules: {
        putrecNo: [noEmpty],
        inventoryTime: [noEmpty]
      }
    }
  },
  computed: {
    isNpts: function () {
      return Cookies.get('menuKey') === 'BLS-NPTS'
    },
    saveBtnVisible: function () {
      return (this.activeTabName === 'head' && this.docType !== 'view')
    },
    infoTitle: function () {
      let obj = {
        'add': '新增',
        'view': '查阅',
        'edit': '修改'
      }
      return obj[this.docType]
    },
  },
  methods: {
    getInfo (id) {
      if (id) {
        api.getInventoryInfo(id).then(res => {
          if (res.data) {
            for (let key in this.headForm) {
              this.headForm[key] = res.data[key]
            }
          }
        })
      }
    },
    handleSave () {
      this.$refs.headForm.validate((valid, errorFiled) => {
        if (valid) {
          if (!this.headForm.oid) { // 新增保存
            api.addInventoryItem(this.headForm).then(res => {
              if (res.data) {
                for (let key in this.headForm) {
                  this.headForm[key] = res.data[key]
                }
                this.docType = 'edit'
                this.$message.success('保存成功')
              }
            })
          } else { // 修改保存
            api.updateInventoryItem(this.headForm).then(res => {
              this.$message.success('保存成功')
            })
          }
        }
      })
    },
    goBack () {
      this.$emit('back', true)
    },
    handleTabClick (key) {}
  },
  created () {
    this.docType = this.pageType
    this.headForm.oid = this.oid || ''
    // 获取账册下拉数据
    getEmlNoList(this.isNpts ? '2' : '1').then(res => {
      if (res.data) {
        this.emlList = res.data
      }
    })
  },
  mounted () {
    this.$nextTick(function () {
      if (this.oid && this.pageType !== 'add') {
        this.getInfo(this.oid)
      }
    })
  }
}
</script>
<style lang="scss" scoped>
.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 400px;
  border: 1px solid #ccc;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .btn-group {
    padding-bottom: 10px;
  }
  .info-title {
    padding-bottom: 10px;
  }
  .error-tip {
    background-color: #F56C6C;
    color: #fff;
    font-size: 12px;
    line-height: 22px;
    padding: 5px 10px;
    min-width: 12px;
    max-width: 100px;
    position: absolute;
    top: 30px;
  }
}
.btns-div {
  padding-bottom: 10px;
}
.info-title {
  background-color: #fff;
  padding: 12px 15px;
  font-size: 15px;
  border: 1px solid #ccc;
  border-bottom: none;
}
</style>
