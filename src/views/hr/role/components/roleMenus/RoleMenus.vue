<template>
  <div class="aside-wrapper">
    <div class="left-aside">
      <div style="margin-bottom:10px;">
        <el-button v-if="orgSelect" @click="saveData" size="mini" type="primary">保存</el-button>
      </div>
        <el-tree
          ref='menuTree'
          :highlight-current="true"
          :expand-on-click-node="false"
          :default-expand-all="true"
          class="tree-list shadow-box"
          node-key="id"
          show-checkbox
          v-loading="treeLoading"

          :data="treeData"
          :props="defaultProps"
          :render-content="renderContent"
          @node-click="handleNodeClick"></el-tree>
      <!--:default-checked-keys="menuCheckItem"-->
    </div>
  </div>
</template>
<script>
import TableCard from '@/components/FormTempalte/table'
import * as api from '@/api/systemControl'
import oriData from './data.js'

export default {
  name: 'RoleMenus',
  components: {
    TableCard,
  },
  props: {
    infoData: {
      type: Object,
      default: () => ({
        orgCode: ''
      })
    },
    selectData: {
      type: Object,
      default: () => ({
        areaList: { type: Array, default: () => ([]) }, // 区域列表
      })
    },
    closeDialog: {
      type: Function,
      default: () => ({})
    }
  },
  watch: {

  },
  computed: {
    queryForm () {
      this.oriData.queryForm.map((item, index) => {
        if (item.name === 'area') {
          item.valueList = this.selectData.areaList
        }
      })
      return this.oriData.queryForm
    },
    orgSelect () {
      return this.infoData.orgCode && this.infoData.orgCode !== ''
    }
  },
  data () {
    return {
      oriData: oriData(this),
      dialog: false,
      handleType: 'add',
      saveLoading: false,
      treeLoading: false,
      menuCheckItem: [],
      roleArr: [], // 每个联盟企业的角色不一致，需要实时获取
      formData: {
        roleName: '',
        roleKey: '',
        roleDesc: '',
      },
      formRules: {
        roleName: [{ required: true, trigger: 'blur', message: '请输入角色名称' }],
        roleKey: [{ required: true, trigger: 'blur', message: '请输入Key' }],
        roleDesc: [{ required: true, trigger: 'blur', message: '请输入描述' }],
      },
      userListSelect: [],
      userId: '',
      defaultProps: {
        children: 'children',
        label: 'title'
      },
      treeData: [],
    }
  },
  methods: {
    getData () {
      this.treeLoading = true
      let params = {
        roleId: this.infoData.id,
        orgCode: this.infoData.orgCode
      }
      // 获取角色菜单树
      api.roleMenuTree(params).then(res => {
        this.treeData = Object.assign([], res.data)
        this.treeLoading = false
      })
    },
    renderContent (h, { node, data, store }) {
      node.checked = data.checked
      return (<span class="custom-tree-node"><span>{node.label }</span> </span>)
    },
    handleNodeClick (node) { // 点击节点触发事件
      this.nodeData = Object.assign({}, node)
    },
    saveData () { // 添加/保存员工
      // let checkedkeys = this.$refs.menuTree.getCheckedKeys()
      let checkedNodes = this.$refs.menuTree.getCheckedNodes(false, true)
      if (checkedNodes.length > 0) {
        let checkedkeys = []
        checkedNodes.map((item, index) => {
          if (item.id !== '0') {
            checkedkeys.push(item.id)
          }
        })
        let params = {
          menuIds: checkedkeys,
          roleId: this.infoData.id
        }
        api.saveRoleMenuTree(params).then(res => {
          this.$message.success(res.message)
        })
      } else {
        this.$message.info('请至少选择一个菜单')
      }
    },
  },
  created () {
    this.$nextTick(() => {
      this.getData()
    })
  }
}
</script>
