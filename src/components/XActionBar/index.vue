<template>
  <div class="action-bar">
    <el-dropdown
      v-if="btn.isDropDownBtn"
    >
      <el-button
        :size="btnGroupSize"
        :disabled="extraBtnDisabled(btn.disabled, {currentRow, selectedRows, list})"
        :type="btn.type || 'text'"
      > {{ btn.label }} <i class="el-icon-arrow-down el-icon--right"></i>
      </el-button>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item
          v-for="item in btn.dropdownList" :key="item.key"
          @click.native="handleClick(item.key, btn, {currentRow, selectedRows, list})"
        >{{ item.label }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <el-button
      v-else
      :size="btnGroupSize"
      :icon="btn.icon"
      :type="btn.type || 'text'"
      :loading="btnLoading(btn.loading)"
      :disabled="btnDisabled(btn.disabled)"
      @click.native="handleClick(btn.key, btn)"
    >{{ btn.label }}
    </el-button>
  </div>
</template>

<script>
export default {
  name: 'XActionBar',
  props: {
    btns: {
      type: Array,
      default: () => [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'primary' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出EXCEL', type: 'primary' },
        { key: 'Calc', label: '手册成品/料件/单耗计算', type: 'primary' }
      ]
    }
  },
  computed: {
    btnLoading () {
      return (loading) => typeof loading === 'function' ? loading() : loading
    },
    btnDisabled () {
      return (disabled, data) => typeof disabled === 'function' ? disabled(data) : disabled
    }
  },
  methods: {
    setHidden (btnKey, bool = true) {
    },

    setLoading (btnKey, bool = true) {
    },

    setDisabled (btnKey, bool = true) {
    },

    handleClick (btnKey, btn) {
      this.$emit('click', btnKey, btn)
    }
  }
}
</script>
