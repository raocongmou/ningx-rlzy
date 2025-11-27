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
      <!-- 表头 -->
      <HeadForm
        ref="headForm"
        v-model="formD"
      />

      <!-- 货物表体 -->
      <GoodsForm
        ref="goodsForm"
        v-model="formD"
      />
    </el-card>
  </the-page>
</template>

<script>
import { getZcAtaAppset, updateZcAtaAppset, addZcAtaAppset } from '@/api/crrc/zcAtaAppset'
import HeadForm from './components/HeadForm'
import GoodsForm from './components/GoodsForm'
import { objectFill } from '@/utils/commonFn'

export default {
  name: 'AtaApplySetting',
  components: {
    HeadForm,
    GoodsForm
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
      getZcAtaAppset().then(res => {
        if (res.data) {
          const formD = Object.assign(
            {},
            this.formD,
            this.$refs.headForm.getFormD(),
            this.$refs.goodsForm.getFormD()
          )
          this.formD = objectFill(formD, res.data)
        }
      })
    },
    async handleSave () {
      try {
        this.loadingSave = true
        const saveFn = this.formD.oid ? updateZcAtaAppset : addZcAtaAppset
        await this.$refs.headForm.validate()
        await this.$refs.goodsForm.validate()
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
    this.$nextTick(() => {
      this.fetchData()
    })
  }
}
</script>
