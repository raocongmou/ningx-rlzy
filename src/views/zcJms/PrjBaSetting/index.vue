<template>
  <the-page>
    <template #toolbar>
      <!--
            <el-button
              size="mini"
              @click="$router.replace($route.path)"
            >取消设置
            </el-button>
            -->
      <el-button
        type="primary"
        size="mini"
        icon="el-icon-save"
        :loading="loadingSave"
        @click="handleSave"
      >保存设置
      </el-button>
    </template>
    <el-card class="bill--box">
      <!-- 征免税货物备案表头 -->
      <HeadRecordForm
        ref="headRecordForm"
        v-model="formD"
      />

      <!-- 征免税证明表头 -->
      <HeadProveForm
        ref="headProveForm"
        v-model="formD"
      />

      <!-- 征免税货物表体 -->
      <HeadGoodsForm
        ref="headGoodsForm"
        v-model="formD"
      />
    </el-card>
  </the-page>
</template>

<script>
import { getZcJmsPrjbaset, updateZcJmsPrjbaset, addZcJmsPrjbaset } from '@/api/crrc/zcJmsPrjbaset'
import HeadRecordForm from './components/HeadRecordForm'
import HeadProveForm from './components/HeadProveForm'
import HeadGoodsForm from './components/HeadGoodsForm'

export default {
  name: 'PrjBaSetting',
  components: {
    HeadRecordForm,
    HeadProveForm,
    HeadGoodsForm
  },
  data () {
    return {
      formD: {
        oid: ''
      },
      loadingSave: false,
      collapseName: ['1', '2']
    }
  },
  computed: {},
  methods: {
    fetchData () {
      getZcJmsPrjbaset().then(res => {
        if (res.data) {
          this.formD = res.data
        }
      })
    },
    async handleSave () {
      try {
        this.loadingSave = true
        const saveFn = this.formD.oid ? updateZcJmsPrjbaset : addZcJmsPrjbaset
        await this.$refs.headRecordForm.validate()
        await this.$refs.headProveForm.validate()
        await this.$refs.headGoodsForm.validate()
        const res = await saveFn(this.formD)
        this.formD = res.data
        this.$message.success('保存成功！')
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingSave = false
      }
    }
  },
  mounted () {
    this.fetchData()
  }
}
</script>
