<template>
  <el-dialog
    v-bind="$attrs"
    v-on="$listeners"
    title="新增要素项"
    width="560px"
    :visible.sync="visible"
    @opened="handleOpened"
  >
    <x-filter-select
      v-model="elementName"
      :list="options"
      value-key="text"
    />
    <template #footer>
      <el-button type="default" @click="visible=false">取消</el-button>
      <el-button type="primary" @click="save">添加</el-button>
    </template>
  </el-dialog>
</template>
<script>
import { getDataSource } from '@/api/redis'

export default {
  name: 'DialogAddElementField',
  props: {},
  data () {
    return {
      visible: false,
      elementName: '',
      options: []
    }
  },
  methods: {
    open () {
      this.visible = true
    },
    back () {
      this.$emit('back')
    },
    save () {
      this.$emit('save', this.elementName)
      this.visible = false
    },
    handleOpened () {
      getDataSource('codMerchElement').then(res => {
        this.options = (res.data.codMerchElement || [])
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.fields-btnbox {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.fields-box {
  display: flex;
  flex-wrap: wrap;

  .fields-item {
    display: flex;
    flex: 0 0 240px;
    align-items: center;
    margin-right: 10px;
    margin-bottom: 10px;
  }
}
</style>
