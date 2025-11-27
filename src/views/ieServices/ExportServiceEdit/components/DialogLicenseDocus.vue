<template>
  <el-dialog class="el-dialog--table"
             width="760px"
             title="随附单证信息"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <x-enterindex-group ref="vcXEnterindexGroup" group="dialogLicenseDocusForm">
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
            prop="docuCode"
            label="随附单证类型"
            header-align="center"
            min-width="96">
            <template slot-scope="{row, $index}">
              <XAutocomplete
                v-model="row.docuCode"
                size="mini"
                :list="dataSource.docuCode"
                @select="handleSelect(row, $index+0.1)"
                v-x-enterindex:dialogLicenseDocusForm="$index+0.1"></XAutocomplete>
            </template>
          </el-table-column>
          <el-table-column
            prop="certCode"
            label="随附单证号码"
            header-align="center"
            min-width="150">
            <template slot-scope="{row, $index}">
              <el-input v-model="row.certCode" size="mini"
                        @focus="addNewRow($index)"
                        v-x-enterindex:dialogLicenseDocusForm="$index+0.2"></el-input>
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
      <el-button type="primary" size="mini" icon="el-icon-check" @click="handleSave">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import XEnterindex from '@/directives/x-enterindex'
import {
  loadDataSource,
} from '@/api/redis'

export default {
  name: 'DialogLicenseDocus',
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
        // seqNo: '', // 预录入编号
        // oid: '', // 主键oid
        docuCode: '', // 随附单证类型
        certCode: '', // 随附单证号码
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
      const val = this.listD.filter(el => el.docuCode !== '' || el.certCode !== '')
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
      const haveList = this.listD.filter(el => el.docuCode === row.docuCode)
      if (haveList.length > 1) {
        this.$message.error('已经存在相同的随附单证类型，请修改！')
        row.docuCode = ''
        this.$refs.vcXEnterindexGroup.toIndex(index)
      }
    },
  },
  mounted () {
    loadDataSource({ docuCode: 'codCusLicensedocu' }).then(res => {
      this.dataSource = res
    })
  },
}
</script>
