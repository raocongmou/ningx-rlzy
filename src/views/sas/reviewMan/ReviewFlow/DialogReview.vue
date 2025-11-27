<template>
  <el-dialog
    width="560px"
    custom-class="el-dialog--mini"
    :close-on-click-modal="false"
    :title="title || '复核'"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
    @open="dialogOpen()"
  >
    <el-form
      ref="vcForm"
      size="small"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <el-form-item label="待复核人员" v-if="type==='1' && !isShow" prop="reviewrId">
        <el-select v-model="formD.reviewrId" placeholder="请选择">
          <el-option v-for="item in reviewPersonList" :key="item.reviewrId" :label="item.reviewrName" :value="item.reviewrId"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item :label="title" prop="reviewrNote">
        <el-input
          type="textarea"
          style="display: block"
          :autosize="{minRows: 8, maxRows: 12}"
          v-model="formD.reviewrNote"
          size="mini"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" style="text-align: center">
      <el-button @click="done()">取消</el-button>
      <el-button type="primary" @click="handleSave" :loading="btnLoading">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { getReviewSettingNode } from '@/api/sas/reviewSettingNode'

export default {
  name: 'DialogReview',
  props: {
    title: String,
    visible: Boolean,
    type: String,
    reviewrType: String,
    parentoid: String,
    reviewrLevel: Number
  },
  data () {
    const required = [{ required: true, message: '复核信息不能为空！' }]
    return {
      btnLoading: false,
      isShow: false,
      reviewrTypeValue: '',
      reviewPersonList: [],
      formD: {
        reviewrNote: '已复核 价格、归类、原产地/目的国、数量、品名、规格、境外收发货人、包装种类等信息。',
        reviewrId: '',
        parentoid: '',
        reviewrLevel: this.reviewrLevel
      },
      rulesD: {
        reviewrNote: required,
        reviewrId: required
      },
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      }
    },
  },
  watch: {
    type (v) {
      if (v === '1') {
        if (['5', '6'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 价格、归类、原产地/目的国、数量、品名、规格、境外收发货人、包装种类等信息。'
        } else if (['10', '11'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 监管方式、贸易条款、价格、原产国、数量、品名、规格等信息。'
        } else if (['9'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 商品编码、规范申报要素等信息。'
        } else if (['2', '4'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 价格、归类、原产地/目的国、总价、品名、规格、包装种类、成交方式等信息。'
        } else if (['22'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 定价方式、企业信息、合同编号、税率、适用时间、费用代码、费用类型和名称等信息。'
        } else if (['12'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 业务单据编号、价格单编号、报关单号、费用代码、费用类型和名称等信息。'
        } else if (['13'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 征免税备案信息、征免税证明信息、货物信息等信息。'
        } else if (['14'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 单据编号、申报地海关、联系人信息、异动使用原因、机构信息、政策项目信息、货物信息等信息。'
        } else if (['15'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 单据编号、申报地海关、联系人信息、征免税证明编号、解除监管理由、政策项目信息、货物信息等信息。'
        } else {
          this.formD.reviewrNote = ''
        }
      } else {
        this.formD.reviewrNote = ''
      }
    },
    reviewrType (v) {
      if (this.type === '1') {
        if (['5', '6'].includes(v)) {
          this.formD.reviewrNote = '已复核 价格、归类、原产地/目的国、数量、品名、规格、境外收发货人、包装种类等信息。'
        } else if (['10', '11'].includes(v)) {
          this.formD.reviewrNote = '已复核 监管方式、贸易条款、价格、原产国、数量、品名、规格等信息。'
        } else if (['9'].includes(v)) {
          this.formD.reviewrNote = '已复核 商品编码、规范申报要素等信息。'
        } else if (['2', '4'].includes(v)) {
          this.formD.reviewrNote = '已复核 价格、归类、原产地/目的国、总价、品名、规格、包装种类、成交方式等信息。'
        } else if (['22'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 定价方式、企业信息、合同编号、税率、适用时间、费用代码、费用类型和名称等信息。'
        } else if (['12'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 业务单据编号、价格单编号、报关单号、费用代码、费用类型和名称等信息。'
        } else if (['13'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 征免税备案信息、征免税证明信息、货物信息等信息。'
        } else if (['14'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 单据编号、申报地海关、联系人信息、异动使用原因、机构信息、政策项目信息、货物信息等信息。'
        } else if (['15'].includes(this.reviewrType)) {
          this.formD.reviewrNote = '已复核 单据编号、申报地海关、联系人信息、征免税证明编号、解除监管理由、政策项目信息、货物信息等信息。'
        } else {
          this.formD.reviewrNote = ''
        }
      } else {
        this.formD.reviewrNote = ''
      }
    }
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    done (dialogVisible = false) {
      this.handleBeforeClose(() => {
        this.dialogVisible = dialogVisible
        this.btnLoading = false
      })
    },
    clear () {
      this.$refs.vcForm.resetFields()
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.vcForm.clearValidate()
        }, 3000)
      }
    },
    // 保存
    handleSave () {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          this.btnLoading = true
          this.$emit('save', this.formD, this.done)
        }
      })
    },
    dialogOpen () {
      this.formD.reviewrLevel = this.reviewrLevel
      this.formD.reviewrId = ''
      this.formD.parentoid = ''
      let params = {
        parentoid: this.parentoid,
        reviewrLevel: this.reviewrLevel
      }
      getReviewSettingNode(params).then(res => {
        if (res.data && res.data.length > 0) {
          this.isShow = false
          this.formD.parentoid = res.data[0].oid
          this.reviewPersonList = res.data[0].personList
        } else {
          this.isShow = true
        }
      })
    }
  },
  mounted () {
  },
  created () {

  }
}
</script>
