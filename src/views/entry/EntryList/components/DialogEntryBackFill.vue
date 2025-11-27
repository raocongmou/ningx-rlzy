<template>
  <el-dialog
    v-bind="$attrs"
    v-on="$listeners"
    title="报关信息回填"
    width="560px"
    :visible.sync="visible"
    @opened="handleOpened"
  >
    <x-dynamic-form
      ref="dynamicForm"
      size="small"
      label-width="110px"
      :fields="fields"
      :col-span="24"
    >
      <template #chkStatus="{formData, valueList}">
        <x-filter-select
          v-model="formData.chkStatus"
          changeOnInit
          :list="valueList"
          @change="(v,t)=>{retChannel=`${v}-${t}`}"
        ></x-filter-select>
      </template>
    </x-dynamic-form>

    <template #footer>
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary" @click="save">确定</el-button>
    </template>
  </el-dialog>
</template>
<script>
import { entryFillBackDecInfo } from '@/api/entry'
import { objectFill } from '@/utils/commonFn'

const defaultFormD = {
  oid: '', //
  realSeqNo: '', // 统一编号
  entryId: '', // 海关编码
  dclTime: '', // 申报日期
  chkStatus: '', // 单据状态
  retChannel: '' // ${chkStatus}-${chkStatusName}
}

export default {
  name: 'DialogEntryBackFill',
  data () {
    return {
      visible: false,
      retChannel: '',
      fields: [
        {
          name: 'oid',
          type: 'hidden',
          value: ''
        },
        {
          name: 'realSeqNo',
          label: '统一编号',
          type: 'text',
          value: ''
        },
        {
          name: 'entryId',
          label: '海关编码',
          type: 'text',
          value: ''
        },
        {
          name: 'dclTime',
          label: '申报日期',
          type: 'date',
          value: ''
        },
        {
          name: 'chkStatus',
          label: '当前单据状态',
          type: 'hidden',
          dictionary: 'CHK_STATUS_P',
          value: ''
        },
        {
          name: 'retChannel',
          label: '单据状态',
          type: 'text',
          disabled: true,
          value: ''
        }
      ]
    }
  },
  methods: {
    open (row) {
      this.visible = true
      this.$nextTick(() => {
        console.log('row:', row)
        this.$refs.dynamicForm.setData(objectFill({ ...defaultFormD }, row))
      })
    },
    back () {
      this.$emit('back')
    },
    async save () {
      try {
        const data = await this.$refs.dynamicForm.submit()
        data.retChannel = this.retChannel
        const res = await entryFillBackDecInfo(data)
        this.$emit('save', res)
        this.visible = false
      } catch (e) {
        this.visible = false
      }
    },
    handleOpened () {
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
