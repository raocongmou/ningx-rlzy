<template>
  <el-dialog class="el-dialog--table"
             width="760px"
             title="其他包装信息"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <x-enterindex-group ref="vcXEnterindexGroup" group="dialogOtherPackForm">
      <el-form class="x-form-min">
        <el-table
          ref='sonTable'
          class="x-table-min"
          style="width: 100%"
          border
          stripe
          highlight-current-row
          height="360"
          size="mini"
          :data="listD">
          <el-table-column
            type="index"
            label="序号"
            align="center"
            width="50">
          </el-table-column>
          <el-table-column
            prop="packType"
            label="包装种类"
            header-align="center"
            min-width="96">
            <template slot-scope="{row, $index}">
              <XAutocomplete
                v-model="row.packType"
                size="mini"
                :list="dataSource.packType"
                @select="handleSelect(row, $index+0.1)"
                v-x-enterindex:dialogOtherPackForm="$index+0.1"></XAutocomplete>
            </template>
          </el-table-column>
          <el-table-column
            prop="packQty"
            label="件数"
            header-align="center"
            min-width="150">
            <template slot-scope="{row, $index}">
              <el-input v-model="row.packQty" size="mini"
                        @focus="addNewRow($index)"
                        v-x-enterindex:dialogOtherPackForm="$index+0.2"></el-input>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            header-align="center"
            width="72">
            <template slot-scope="{row, $index}">
              <el-button type="text" @click="delRow(row, $index)" size="mini">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
    </x-enterindex-group>
    <div slot="footer" class="text-center">
      <el-button size="mini" @click="dialogVisible=false" icon="el-icon-close">关闭</el-button>
      <el-button type="primary" size="mini" icon="el-icon-check" @click="handleSave">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import XEnterindex from '@/directives/x-enterindex'
import {
  loadDataSource,
} from '@/api/redis'
import XEnterindexGroup from '@/components/XEnterindexGroup/index'

export default {
  name: 'DialogOtherPack',
  components: { XEnterindexGroup },
  directives: {
    XEnterindex,
  },
  props: {
    title: String,
    visible: Boolean,
    value: Array,
  },
  data () {
    return {
      newItemD: {
        seqNo: '', // 预录入编号
        oid: '', // 主键oid
        packType: '', // 包装种类
        packQty: '', // 件数
      },
      listD: this.value || [],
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
      },
    },
  },
  watch: {
    value (newV) {
      this.listD = (newV || []).map(el => ({ ...el }))
      this.addNewRow()
    },
  },
  methods: {
    addNewRow (index) {
      if (index === undefined || index === this.listD.length - 1) {
        this.listD.push({ ...this.newItemD })
      }
    },
    delRow (row, index) {
      this.listD.splice(index, 1)
      this.listD.length === 0 && this.addNewRow()
    },
    handleBeforeClose (done) {
      done()
      this.handleSave()
    },
    handleSave () {
      const val = this.listD.filter(el => el.packType !== '' || el.packQty !== '')
      this.$emit('input', val)
      this.dialogVisible = false
    },
    handleOpened () {
      if (this.listD.length === 0) {
        this.listD = [{ ...this.newItemD }]
      }
      this.$nextTick(() => {
        this.$refs.vcXEnterindexGroup.toIndex((this.listD.length - 1) + 0.1)
      })
    },
    handleSelect (row, index) {
      const haveList = this.listD.filter(el => el.packType === row.packType)
      if (haveList.length > 1) {
        this.$message.error('已经存在相同的包装种类，请修改！')
        row.packType = ''
        this.$refs.vcXEnterindexGroup.toIndex(index)
      }
    },
  },
  mounted () {
    loadDataSource({ packType: 'codCusPackingtype' }).then(res => {
      this.dataSource = res
    })
  },
}
</script>
