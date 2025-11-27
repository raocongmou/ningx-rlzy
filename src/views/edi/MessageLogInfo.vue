<template>
  <div class="messageInfo">
    <el-form ref="form" disabled>
      <el-row>
        <el-col :span="24">
          <el-form-item>
            <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 16}" v-model="bigDataStr" ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { viewEdiMessageData } from '@/api/edi/messageLog'
export default {
  name: 'MessageLogInfo',
  components: {},
  props: {
    messageUid: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      bigDataStr: ''
    }
  },
  created () {
    viewEdiMessageData(this.messageUid).then(res => {
      if (res.data.bigDataStr) {
        this.bigDataStr = res.data.bigDataStr
      }
    })
  }
}
</script>
