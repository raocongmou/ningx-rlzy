<template>
  <el-dialog
    width="860px"
    :close-on-click-modal="false"
    :title="title || '生成出口资料'"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
    @opened="handleOpened"
  >
    <el-form
      ref="vcForm"
      size="small"
      label-width="168px"
      :model="formD"
      :rules="rulesD"
      @validate="handleValidate"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="初始值模板(表头)" prop="template">
            <x-filter-select
              style="display: block"
              v-model="formD.template"
              size="mini"
              :hiddenId="true"
              :list="templateOption"/>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="资料编号(表头)" prop="decDocNo">
            <el-input v-model.trim="formD.decDocNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="原产国(内部通知)" prop="originCountry">
            <x-filter-select v-model="formD.originCountry"
                             :list="dataSource.originCountry"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最终目的国(内部通知)" prop="destinationCountry">
            <x-filter-select v-model="formD.destinationCountry"
                             :list="dataSource.destinationCountry"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="征免方式(内部通知)" prop="lvyrlfModecd">
            <x-filter-select v-model="formD.lvyrlfModecd"
                             :list="dataSource.lvyrlfModecd"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="监管方式(内部通知)" prop="supvModecd">
            <x-filter-select v-model="formD.supvModecd"
                             :list="dataSource.supvModecd"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer">
      <el-button @click="dialogVisible=false">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { loadDataSource } from '@/api/redis'
import { getTemplatePullDown } from '@/api/sas/docHead'

export default {
  name: 'DialogCreateDoc',
  inject: ['pageSetting'],
  props: {
    title: String,
    visible: Boolean,
    params: {
      type: Object,
      default: () => ({
        stockTypecd: 'I'
      })
    }
  },
  data () {
    const required = [{ required: true, message: '必填字段不能为空！' }]
    return {
      formD: {
        template: '', // 初始值模板(表头)
        decDocNo: '', // 资料编号(表头)
        originCountry: '', // 原产国(内部通知)
        destinationCountry: '', // 最终目的国(内部通知)
        lvyrlfModecd: '', // 征免方式(内部通知)
        supvModecd: '', // 监管方式(内部通知)
      },
      rulesD: {
        template: required,
        decDocNo: required,
        originCountry: required,
        destinationCountry: required,
        lvyrlfModecd: required,
        supvModecd: required,
      },
      templateOption: [],

      dataSourceKeys: {
        originCountry: 'codCusCountry',
        destinationCountry: 'codCusCountry',
        lvyrlfModecd: 'codCusLevymode',
        supvModecd: 'codCusTrade',
      },
      dataSource: {},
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
  methods: {
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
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
          this.$emit('save', this.formD, this.done)
        }
      })
    },
    handleOpened () {
      getTemplatePullDown({
        iEType: this.params.stockTypecd,
        docTypecd: { 'ems': '1', 'npts': '2' }[this.pageSetting.category] || '1', // 账册/手册（ems|npts）
      }).then(res => {
        this.templateOption = res.data
      })
      loadDataSource(this.dataSourceKeys).then(data => {
        this.dataSource = data
      })
    }
  },
}
</script>
