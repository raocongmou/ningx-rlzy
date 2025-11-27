<template>
  <el-row type="flex" :gutter="20">
    <el-col
      v-loading="loadingFile"
      style="min-height: 160px"
      :span="12"
      element-loading-text="拼命加载中..."
      element-loading-background="rgba(0,0,0,0.5)"
    >
      <div v-if="src" style="text-align: center">
        <el-image
          v-if="params.fileType === 'img'"
          fit="full"
          :src="src"
        />
        <pdf-viewer
          v-if="params.fileType === 'pdf'"
          style="height: 70vh"
          is-iframe
          :src="src"
        />
      </div>
      <el-alert v-else-if="!loadingFile" type="error" center show-icon :closable="false">
        加载失败！
      </el-alert>
    </el-col>
    <el-col :span="12">
      <el-form ref="form" :model="infoData" label-width="110px" size="mini" disabled>
        <el-row>
          <el-col :span="12">
            <el-form-item label="物资编码" prop="gdsMtno">
              <el-input v-model="infoData.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input v-model="infoData.gdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品名称" prop="gdsNm">
              <el-input v-model="infoData.gdsNm"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规范申报" prop="normGdsSpcfModelDesc">
              <el-input v-model="infoData.normGdsSpcfModelDesc" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <factor-supply
        readonly
        :col-span="12"
        :relation-list="infoData.relationList || []"
      ></factor-supply>
    </el-col>
  </el-row>
</template>

<script>
import { viewPreClassifyUploadById } from '@/api/erp/preClassifyUpload'
import PdfViewer from '@/components/PdfViewer'
import FactorSupply from './factorSupply'

export default {
  name: 'DialogFactorSupplyDocView',
  components: {
    PdfViewer,
    FactorSupply
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        infoData: {
          relationList: []
        },
        oid: '',
        fileType: 'img'
      })
    }
  },
  data () {
    return {
      loadingFile: false,
      src: ''
    }
  },
  computed: {
    infoData () {
      return Object.assign({
        gdsMtno: '',
        gdecd: '',
        gdsNm: '',
        normGdsSpcfModelDesc: '',
        relationList: []
      }, this.params.infoData)
    }
  },
  mounted () {
    this.fetchData()
  },
  methods: {
    fetchData () {
      this.src = ''
      this.loadingFile = true
      viewPreClassifyUploadById(this.params.oid).then(res => {
        this.src = res
      }).finally(() => {
        this.loadingFile = false
      })
    }
  }
}
</script>
