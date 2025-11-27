<template>
  <div :loading="loadingFlag">
    <div class="" style="margin-bottom:20px">
      <el-form ref="form" :model="form" label-width="100px" size="mini">
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业原始料号" prop="gdsMtno">
              <el-input :maxlength="20" v-model="form.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input :maxlength="20" v-model="form.gdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称" prop="gdsNm">
              <el-input :maxlength="20" v-model="form.gdsNm"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="品牌" prop="brandName">
              <el-input :maxlength="20" v-model="form.brandName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
              <el-input
                :maxlength="255"
                v-model="form.gdsSpcfModelDesc"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" style="text-align: right">
            <el-button @click="getData" type="primary" size="small"
              >搜索</el-button
            >
            <el-button @click="resetForm" type="defalut" size="small"
              >清除</el-button
            >
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      tight
      size="small"
      :extraParam="extraFormParam"
      :extraBtns="extraGroup"
      :showSelection="true"
      :noAutoLoad="false"
      :paginationParam="paginationParam"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
      @selectionChange="selectionChange"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="80"
      :getList="fetchData"
      :columns="tableColumns"
    >
    </table-card>
  </div>
</template>
<script>
import * as api from '@/api/crrc/preClassify'
export default {
  props: {
    preClassifyStatus: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      form: {
        gdsMtno: '',
        gdecd: '',
        gdsNm: '',
        brandName: '',
        gdsSpcfModelDesc: ''
      },
      extraGroup: [
        { key: 'Back', label: '返回', type: 'default', icon: 'el-icon-back' },
        { key: 'Confirm', label: '确定', type: 'primary', icon: 'el-icon-thumb' },
      ],
      tableColumns: [
        {
          prop: 'isUsefule',
          label: '是否有效',
          width: '100',
          align: 'center',
          formatter: (row, col, val, index) => {
            if (val === 'Y') {
              return '是'
            } else if (val === 'N') {
              return '否'
            }
          }
        },
        { prop: 'gdsMtno', label: '原始料号', width: '100', align: 'center' },
        { prop: 'gdecd', label: '商品编码', width: '120', align: 'center' },
        { prop: 'gdsNm', label: '商品名称', align: 'center' },
        { prop: 'brandName', label: '品牌', align: 'center' },
        { prop: 'gdsSpcfModelDesc', label: '规格型号', align: 'center' },
        { prop: 'normGdsSpcfModelDesc', label: '规范申报', align: 'center' }
      ],
      paginationParam: {
        pageSize: 10,
        pageSizes: [10, 20, 50, 100]
      },
      rowData: {},
      loadingFlag: false
    }
  },
  computed: {
    extraFormParam () {
      let temForm = Object.assign({}, this.form)
      return temForm
    }
  },
  methods: {
    fetchData: api.declList,
    getData () {
      setTimeout(_ => {
        this.$refs.tableCard.query()
      }, 500)
    },
    resetForm () {
      this.$refs.form.resetFields()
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
    handConfirm () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      let modelStr = this.rowData.normGdsSpcfModelDesc.split('|')
      this.loadingFlag = true
      api.codMerchClassifyList({ codeTs: this.rowData.gdecd }).then(res => {
        res.data.forEach((e, idx) => {
          e.elementValue = modelStr[idx]
        })
        this.rowData.relationList = res.data
        this.rowData.chkStatus = this.preClassifyStatus
        this.rowData.normGdsSpcfModelDesc = ''
        this.rowData.oid = ''
        this.rowData.createTime = ''
        this.rowData.updateTime = ''
        return api.preClassifySave(this.rowData)
      }).then(res => {
        this.loadingFlag = false
        this.$message.success(res.message)
        this.$emit('back')
      }).catch(_ => {
        this.loadingFlag = true
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 100%;
  border: 1px solid #ccc;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .btn-group {
    padding-bottom: 10px;
  }
  .info-title {
    padding-bottom: 10px;
  }
  .error-tip {
    background-color: #f56c6c;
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
