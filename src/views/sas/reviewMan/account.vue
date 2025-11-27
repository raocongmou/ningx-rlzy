<template>
  <the-page v-loading="pageLoad" style="position: relative;">
    <table-card
      ref="tableCard"
      v-loading="loading"
      border
      stripe
      showSelection
      size="small"
      @selection-change="selectTable"
      :form="searchForm"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.columns"
      :getList="fetchData">
      <span slot="header">进出口复核人设置</span>
    </table-card>
    <el-dialog v-loading="dialogLoading" width="65%" :visible.sync="dialogFromVisible">
      <el-form
        ref="addForm"
        :model="addForm"
        style="overflow:hidden;"
        :rules="rules"
        label-width="100px">
        <el-col :span="8">
          <el-form-item prop="reviewrLevel" label="复核级次">
            <el-input
              disabled
              oninput="value=value.replace(/[^\d]/g,'')"
              v-model="addForm.reviewrLevel"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="reviewrType" label="复核者类型">
            <el-select v-model="addForm.reviewrType">
              <el-option
                v-for="item in typeArr"
                :value="item.id"
                :label="item.text"
                :key="item.id">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="reviewrId" label="复核者名称">
            <el-select v-model="addForm.reviewrId">
              <el-option
                v-for="item in nameArr"
                :value="item.id"
                :label="item.text"
                :key="item.id">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFromVisible=false">取消</el-button>
        <el-button @click="submitForm" type="primary">确定</el-button>
      </div>
    </el-dialog>
  </the-page>
</template>
<script>
import oriData from './data'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import * as api from '@/api/sas/reviews'
export default {
  name: 'reviewBook',
  components: {
    ThePage,
    TableCard
  },
  watch: {
    'addForm.reviewrId' (val) {
      this.addForm.reviewrName = this.getText(val, this.nameArr)
    },
  },
  data () {
    return {
      loading: false,
      dialogFromVisible: false,
      dialogLoading: false,
      pageLoad: false,
      oriData,
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: '' },
        { key: 'Delete', label: '删除', type: 'danger', icon: '' },
      ],
      // searchForm: [
      //   {
      //     name: 'docTypecd',
      //     value: 1
      //   }
      // ],
      docTypecd: 1,
      nameArr: [
        // {
        //   id: 0,
        //   text: 'aaa'
        // },
        // {
        //   id: 1,
        //   text: 'bbb'
        // },
        // {
        //   id: 2,
        //   text: 'ccc'
        // }
      ],
      typeArr: [
        {
          text: '进口资料复核',
          id: 'I'
        },
        {
          text: '出口资料复核',
          id: 'E'
        },
      ],
      rules: {
        reviewrLevel: [
          { required: true, message: '请输入复核级次', trigger: 'blur' }
        ],
        reviewrType: [
          { required: true, message: '请选择复核者类型', trigger: 'change' }
        ],
        reviewrId: [
          { required: true, message: '请选择复核者名称', trigger: 'change' }
        ]
      },
      addForm: {
        reviewrLevel: '1',
        reviewrType: '',
        reviewrName: '',
        reviewrId: ''
      },
      seletArr: []
    }
  },
  created () {
    // api.sasReviewrSetting(1)
    this.docTypecd = this.$route.path.indexOf('reviewAccount') > -1 ? 1 : 2
    api.getPushDownReviewr().then(res => {
      // console.log('111', res)
      this.nameArr = res.data
    })
  },
  computed: {
    searchForm () {
      return [
        {
          name: 'docTypecd',
          value: this.docTypecd
        }
      ]
    }
  },
  methods: {
    fetchData: api.sasReviewrSettingSearch,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    getText (id, arr) {
      for (let i = 0; i < arr.length; i++) {
        if (id === arr[i].id) {
          return arr[i].text
        }
      }
    },
    handleAdd (val) {
      // console.log(val)
      console.log(this.$refs.tableCard.currentRow)
      this.dialogFromVisible = true
      this.$refs.addForm && this.$refs.addForm.resetFields()
      // this.addForm = {
      //   reviewrLevel: '',
      //   reviewrType: '',
      //   reviewrName: '',
      //   reviewrId: ''
      // }
    },
    handleDelete () {
      if (this.seletArr.length === 0) {
        this.$message({
          message: `请选择需要删除的选项`,
          type: 'warning'
        })
        return
      }
      this.$confirm('确认要删除所选记录？').then(() => {
        let arr = []
        for (let i = 0; i < this.seletArr.length; i++) {
          arr.push(this.seletArr[i]['oid'])
        }
        let _this = this
        _this.pageLoad = true
        api.sasReviewrSettingDelete({ idList: arr.join(',') }).then(res => {
          _this.pageLoad = false
          this.$message({
            message: `删除成功`,
            type: 'success'
          })
          _this.$refs.tableCard.searchForm()
        })
      }).catch(() => {
      })
    },
    submitForm () {
      this.$refs['addForm'].validate((valid) => {
        if (valid) {
          // alert('可以提交')
          this.dialogLoading = true
          let obj = Object.assign({ docTypecd: this.docTypecd }, this.addForm)
          api.sasReviewrSettingAdd(obj).then(res => {
            this.dialogLoading = false
            this.$message({
              message: `保存成功`,
              type: 'success'
            })
            this.dialogFromVisible = false
            this.$refs.tableCard.searchForm()
          }).catch(() => {
            this.dialogLoading = false
          })
        } else {
          return false
        }
      })
    },
    selectTable (arr) {
      // console.log(arr)
      this.seletArr = [].concat(arr)
    }
  }
}
</script>
