<template>
  <el-form  ref="form" :model="queryForm[0]" :inline="true">
    <el-row>
      <el-col :span="18" style="min-height:1px">
        <el-row :gutter="10">
          <el-col :span="8">
            <el-form-item label="用户名:">
              <el-input v-model="queryForm[0].name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="用户名2:">
              <el-input v-model="queryForm[0].label"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item  label="最近登录2:">
              <el-date-picker
                v-model="queryForm[0].value"
                value-format="yyyy-MM-dd"
                type="daterange"
                unlink-panels
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-col>
      <el-col  class="st-more" :span="1" style="min-height:1px;">
        <span @click="show=!show">
          <i class="el-icon-arrow-down"></i>
        </span>
      </el-col>
      <el-col :span="5">
        <div style="text-align:right;">
          <el-button size="small" type="primary">查询</el-button>
          <el-button size="small" type="primary">导出</el-button>
        </div>
      </el-col>
      <div class="st-more-box" v-if="show">
        <el-row>
          <el-col :span="18">
            <el-row :gutter="10">
              <el-col :span="8">
                <el-form-item label="用户名:">
                  <el-input v-model="queryForm[0].name"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="用户名2:">
                  <el-input v-model="queryForm[0].label"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item  label="最近登录2:">
                  <el-date-picker
                    v-model="queryForm[0].value"
                    value-format="yyyy-MM-dd"
                    type="daterange"
                    unlink-panels
                    range-separator="-"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="用户名:">
                  <el-input v-model="queryForm[0].name"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="用户名2:">
                  <el-input v-model="queryForm[0].label"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item  label="最近登录2:">
                  <el-date-picker
                    v-model="queryForm[0].value"
                    value-format="yyyy-MM-dd"
                    type="daterange"
                    unlink-panels
                    range-separator="-"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <div class="st-line"></div>
      </div>
    </el-row>
  </el-form>
</template>

<script>
export default {
  data () {
    return {
      queryForm: [
        {
          name: 'cbName',
          label: '',
          type: 'text',
          value: '',
          placeholder: '报关行名称'
        }
      ],
      show: false
    }
  }
}
</script>
