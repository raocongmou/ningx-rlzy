<template>
  <div class="bill--box">
    <div class="el-form">
      <el-collapse v-model="collapseName">
        <el-collapse-item title="征免税备案" name="1">
          <HeadRecordForm
            ref="headRecordForm"
            v-model="formD"
            :readonly="readonly"
          />
        </el-collapse-item>
        <el-collapse-item title="征免税证明" name="2">
          <HeadProveForm
            ref="headProveForm"
            v-model="formD"
            :readonly="readonly"
          />
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>
<script>
import {
  addZcJmsPrjbahead,
  selectZcJmsPrjbaheadById,
  updateZcJmsPrjbahead,
  review,
} from '@/api/crrc/zcJmsPrjbahead'
import { getZcJmsPrjbaset } from '@/api/crrc/zcJmsPrjbaset'
import HeadRecordForm from './HeadRecordForm'
import HeadProveForm from './HeadProveForm'

export default {
  components: {
    HeadRecordForm,
    HeadProveForm,
  },
  props: {
    readonly: Boolean,
    params: {
      type: Object,
      default: () => ({
        id: '',
        action: 'view',
      }),
    },
  },
  data () {
    return {
      formD: {},
      collapseName: ['1', '2'],
    }
  },
  methods: {
    fetchData () {
      if (this.params.id) {
        selectZcJmsPrjbaheadById(this.params.id).then(res => {
          this.formD = res.data
        })
      } else {
        getZcJmsPrjbaset().then(res => {
          this.formD = Object.assign({}, res.data, {
            createTime: '',
            createName: '',
          })
        })
      }
    },
    async save () {
      try {
        const saveFn = this.params.id ? updateZcJmsPrjbahead : addZcJmsPrjbahead
        await this.$refs.headRecordForm.validate()
        await this.$refs.headProveForm.validate()
        const res = await saveFn(this.formD)
        this.$message.success('暂存成功！')
        this.formD = res.data
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },
    async review () {
      try {
        const res = await review({
          billNo: this.formD.billNo,
          reviewrStatus: '2',
        })
        this.$message.success('暂存成功！')
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    },
  },
  mounted () {
    this.fetchData()
    this.$watch('formD', (v) => {
      this.$emit('updated', v)
    }, { deep: true, immediate: true })
  },
}
</script>
