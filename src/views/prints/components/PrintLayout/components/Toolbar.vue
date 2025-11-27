<template>
  <div class="print-toolbar">
    <el-form :model="form" label-position="top" class="print-toolbar-form">
      <el-form-item label="打印类型" style="width: 342px;" v-if="+form.type!==0">
        <el-radio-group v-model="form.type" @change="handleChange">
          <el-radio :label="k" v-for="(v, k) in formOptions.type" :key="k">{{ v }}</el-radio>
        </el-radio-group>
      </el-form-item>
      <!--
      <el-form-item label="打印格式" style="width: 193px;">
        <el-radio-group v-model="form.format" @change="handleChange">
          <el-radio :label="k" v-for="(v, k) in formOptions.format" :key="k">{{ v }}</el-radio>
        </el-radio-group>
      </el-form-item>
      -->
      <el-form-item label="打印选项">
        <el-checkbox-group v-model="form.option" @change="handleChange">
          <el-checkbox :label="k" v-for="(v, k) in formOptions.option" :key="k">{{ v }}</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label=" " style="width: 270px;" class="pt-2">
        <ToolbarPagination
          :total="form.pageTotal"
          :current.sync="form.currentPage"
          @change="handlePaginationChange"></ToolbarPagination>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import ToolbarPagination from './ToolbarPagination'

export default {
  name: 'toobar',
  components: {
    ToolbarPagination,
  },
  props: {
    defaultForm: {
      type: Object,
      required: true,
    },
  },
  data () {
    return {
      form: {
        type: this.defaultForm.type,
        format: this.defaultForm.format,
        option: this.defaultForm.option,
        currentPage: this.defaultForm.currentPage || 1,
        pageTotal: this.defaultForm.pageTotal || 1,
      },
      formOptions: {
        type: {
          '1': '海关作业联',
          '2': '企业留存联',
          '3': '海关核销联',
        },
        format: {
          '1': '套打',
          '2': '非套打',
        },
        option: {
          '1': '集装箱',
          '2': '规范申报清单',
          '3': '商品附加页',
          '4': '检查人',
          '5': '备注',
        },
      },
    }
  },
  watch: {
    defaultForm (val) {
      console.log('打印类型', val)
      this.form = { ...this.form, ...val }
    },
  },
  methods: {
    handleChange () {
      this.$emit('change', { ...this.form })
    },
    handlePaginationChange () {
      this.$emit('sizeChange', { ...this.form })
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep.print-toolbar {
  padding-top: 20px;

  .print-toolbar-form {
    display: table;
    table-layout: fixed;
    width: 100%;

    .el-form-item {
      display: table-cell;
      margin: 0;
      line-height: 1;
      height: 76px;
    }

    .el-form-item + .el-form-item {
      padding-left: 30px;
      border-left: 1px solid #E5E5E5;
    }

    .el-form-item__label {
      padding-bottom: 1px;
      font-weight: bold;
      line-height: 1;
      min-height: auto;
    }

    .el-form-item__content {
      line-height: 1;
    }

    .el-radio, .el-checkbox {
      margin: 14px 20px 0 0;
    }

    .el-radio__label {
      padding-left: 6px;
    }
  }
}
</style>
