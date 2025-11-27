<template>
  <div>
    <div class="fields-btnbox">
      <div>
        <el-button size="mini" type="default" @click="back">返回</el-button>
        <el-button size="mini" type="primary" @click="save">暂存</el-button>
      </div>
      <div>
        <el-button
          type="success"
          icon="el-icon-plus"
          size="mini"
          circle
          @click="addField"
        ></el-button>
      </div>
    </div>
    <div v-loading="loadingFlag" class="fields-box">
      <div class="fields-item" style="padding-right:30px">
        <el-select v-model="fix1" disabled>
          <el-option label="品牌类型" value="品牌类型"></el-option>
        </el-select>
      </div>
      <div class="fields-item" style="padding-right:30px">
        <el-select v-model="fix2" disabled>
          <el-option label="出口享惠情况" value="出口享惠情况"></el-option>
        </el-select>
      </div>
      <div class="fields-item" v-for="(field, index) in fieldsArr" :key="field">
        <el-select
          v-model="formData[field]"
          :ref="field"
          @change="selectChange"
          placeholder="请选择"
          v-el-select-loadmore:rangeNumber="loadMore(rangeNumber)"
        >
        <el-input
          v-model="search"
          size="small"
          placeholder="请输入搜索内容"
        ></el-input>
          <el-option
            v-for="item in options.slice(0, rangeNumber)"
            :key="item.text"
            :label="item.text"
            :disabled="item.disabled"
            :value="item.text"
          >
          </el-option>
        </el-select>
        <div style="margin-left:3px">
          <el-button
            type="danger"
            size="mini"
            icon="el-icon-delete"
            @click="removeField(field, index)"
            circle
          ></el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Vue from 'vue'
import * as api from '@/api/crrc/preClassify'
import { getDataSource } from '@/api/redis'

Vue.directive('el-select-loadmore', {
  bind (el, binding) {
    const SELECTWRAP_DOM = el.querySelector(
      '.el-select-dropdown .el-select-dropdown__wrap'
    )
    SELECTWRAP_DOM.addEventListener('scroll', function () {
      const condition = this.scrollHeight - this.scrollTop <= this.clientHeight
      if (condition) binding.value()
    })
  }
})
export default {
  props: {
  },
  data () {
    return {
      fix1: '品牌类型',
      fix2: '出口享惠情况',
      fieldsIndex: 0,
      fieldsArr: [],
      formData: {},
      rangeNumber: 10,
      search: '',
      loadingFlag: false,
      options: [],
      stashList: []
    }
  },
  mounted () {
    this.getSetting()
    getDataSource('codMerchElement').then(res => {
      this.options = res.data.codMerchElement || []
      this.stashList = res.data.codMerchElement || []
    })
  },
  watch: {
    search (newVal, oldVal) {
      newVal = newVal.trim()
      if (newVal) {
        this.options = this.stashList
        this.options = this.options.filter(item => {
          if (item.text.includes(newVal)) {
            return item
          }
        })
      } else {
        this.options = this.stashList
      }
    }
  },
  methods: {
    getSetting () {
      api.preClassifyConfigList().then(res => {
        const arr = []
        res.data.forEach(e => {
          if (e.element !== '品牌类型' && e.element !== '出口享惠情况') {
            arr.push(e)
          }
        })
        this.echoData(arr)
      }).catch(_ => {})
    },
    echoData (arr) {
      arr.forEach(e => {
        this.addField()
        this.formData['e' + this.fieldsIndex] = e.element
      })
    },
    addField () {
      this.fieldsIndex = this.fieldsIndex + 1
      this.fieldsArr.push('e' + this.fieldsIndex)
    },
    selectChange (val) {
      this.$forceUpdate()
      // this.filterOptions()
    },
    removeField (fieldName, idx) {
      this.fieldsArr.splice(idx, 1)
      delete this.formData[fieldName]
      // this.filterOptions()
    },
    filterOptions () {
      this.options.forEach(e => {
        let flag = false
        for (let prop in this.formData) {
          this.formData[prop] === e.text && (flag = true)
          continue
        }
        e.disabled = flag
      })
    },
    loadMore (n) {
      return () => (this.rangeNumber += 5)
    },
    back () {
      this.$emit('back')
    },
    save () {
      let newArr = [
        {
          oid: '',
          element: '品牌类型'
        },
        {
          oid: '',
          element: '出口享惠情况'
        }
      ]
      let newStrArr = ['品牌类型', '出口享惠情况']
      for (var prop in this.formData) {
        newStrArr.push(this.formData[prop])
        newArr.push({
          oid: '',
          element: this.formData[prop]
        })
      }
      if (newStrArr.length !== [...new Set(newStrArr)].length) {
        this.$message.error('发现重复的配置项，请检查')
        return
      }
      this.loadingFlag = true
      api.preClassifyConfigSave(newArr).then(res => {
        this.loadingFlag = false
        this.$message.success('成功')
        this.$emit('back', true)
      }).catch(_ => {
        this.loadingFlag = false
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
