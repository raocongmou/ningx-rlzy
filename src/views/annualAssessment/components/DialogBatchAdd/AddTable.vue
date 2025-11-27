<template>
  <el-table :data="attList">
    <!-- <el-table-column prop="seqNo" label="业务单据编号" width="160px" :formatter="()=>form.seqNo" />
    <el-table-column prop="blsType" label="单据类型" width="120px" :formatter="blsTypeFormatter" />
    <el-table-column prop="edocCode" label="单证类型" width="180px">
      <template #default="{row}">
        <x-filter-select
          v-model="row.edocCode"
          size="mini"
          :list="optionDataSource.codCusEdoctype"
          @change="v => handleEdocCode(v, row)"
        ></x-filter-select>
      </template>
    </el-table-column> -->
    <el-table-column prop="fileName" label="文件名称"></el-table-column>
    <el-table-column prop="uid" width="126px">
      <template #default="{row}">
        <el-progress
          v-if="['uploading','success'].includes(row.status)"
          type="line"
          :status="row.percentage === 100 ?'success'  : undefined"
          :percentage="parsePercentage(row.percentage)">
        </el-progress>
        <el-button v-else size="mini" icon="el-icon-delete" type="danger" plain
                   @click="handleDeleteRow(row)"></el-button>
      </template>
    </el-table-column>
  </el-table>
</template>
<script>
import { idToText } from '@/utils/dataSourceFn'
import localDataSource from '@/views/crrc/EntBillManager/localDataSource'
import XFilterSelect from '@/components/XFilterSelect'
// import { getDataSource } from '@/api/redis'
import Fuse from 'fuse.js'

export default {
  name: 'AddTable',
  components: { XFilterSelect },
  props: {
    form: {
      type: Object,
      default: () => ({}), // {seqNo: 业务单据编号, blsType: 单据类型 }
    },
    list: {
      type: Array,
      default: () => [],
    },
  },
  data () {
    return {
      attList: [], // { uid: 100, edocCode: 单证类型, fileName: 文件名称  }
      optionDataSource: {
        codCusEdoctype: [],
      },
      codCusEdoctypeSortList: [],
      fuse: undefined,
    }
  },
  methods: {
    // blsTypeFormatter () {
    //   return idToText(localDataSource.blsType, this.form.blsType)
    // },

    initFuse (list) {
      this.fuse = new Fuse(list, {
        keys: [{
          name: 'text',
          weight: 0.7,
        }],
      })
    },

    fileListToAttList (fileList) {
      // console.log('fileList', fileList);
      this.attList = fileList.map(file => {
        // 自动判断单证类型，默认”其他“
        const fileName = file.name.replace(/\.\w+$/, '').replace(/\(\d+\)/g, '').trim()
        const row = this.getRowByUid(file.uid) || {
          // edocCode: '',
          // entryId: '',
          fileName: file.name,
        }

        // 包含查找
        // if (!row.edocCode) {
        //   row.edocCode = (this.codCusEdoctypeSortList.find(item => {
        //     return fileName.includes(item.text) || item.text.includes(fileName)
        //   }) || {}).id
        // }
        // 模糊查找
        // if (!row.edocCode) {
        //   row.edocCode = (this.fuse.search(fileName)[0] || {}).id
        // }
        // 国内报关单
        // if (row.edocCode === '80000011') {
        //   this.handleEdocCode(row.edocCode, row)
        // }
        // if (!row.edocCode && (/^\d{18}/).test(row.fileName)) {
        //   row.edocCode = '80000011'
        //   row.entryId = row.fileName.substring(0, 18)
        // }

        return {
          uid: file.uid,
          name: file.name,
          raw: file.raw,
          percentage: file.percentage,
          status: file.status,
          size: file.size,
          fileUrl: file.url,
          fileName: file.name,
        }
      })
    },
    getRowByUid (uid) {
      return this.attList.find(att => att.uid === uid) || null
    },

    // getEdocCodeByUid (uid) {
    //   return (this.attList.find(att => att.uid === uid) || {}).edocCode
    // },

    handleDeleteRow (row) {
      // console.log('row', row);
      this.$emit('deleteRow', row)
    },

    parsePercentage (val) {
      return parseInt(val, 10)
    },
    // handleEdocCode (val, row) {
    //   // 单证类型为“国内报关单”，上传文件名的前18位应为报关单号
    //   if (val === '80000011') {
    //     const entryId = row.fileName.substring(0, 18)
    //     if ((/^\d{18}/).test(entryId)) {
    //       row.entryId = entryId
    //     } else {
    //       row.edocCode = '00000005'
    //       this.$message.error(`单证类型为“国内报关单”，上传文件名的前18位应为报关单号，“${row.fileName}”不符合文件命名要求，请重新上传！`)
    //     }
    //   }
    // },
  },

  mounted () {
    this.$watch('list', newV => {
      this.fileListToAttList(newV)
    }, { deep: true, immediate: true })

    // getDataSource(Object.keys(this.optionDataSource).join(',')).then(res => {
    //   this.optionDataSource = res.data
    //   this.codCusEdoctypeSortList = this.optionDataSource.codCusEdoctype.concat().sort((a, b) => a.text.length - b.text.length)
    //   this.initFuse(this.codCusEdoctypeSortList)
    // })
  },
}
</script>
