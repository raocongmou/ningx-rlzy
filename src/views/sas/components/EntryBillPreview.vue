<template>
  <div class="bill--box">
    <!-- 报关单表头预览 -->
    <el-form>
      <el-row>
        <el-col :span="6">
          <el-form-item label="预录入编号" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="112px">
          <el-form-item label="报关单统一编号">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="进境关别">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="主管海关">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6" label-width="96px">
          <el-form-item label="海关编号">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="112px">
          <el-form-item label="备案号">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="申报日期">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="进出口日期">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="境内收货人" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.name" placeholder="10位企业代码" disabled></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.name" placeholder="企业名称" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="入境口岸">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6" label-width="96px">
          <el-form-item label="合同协议号">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="境外发货人" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="AEO 代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" label-width="112px">
            <el-input v-model.trim="form.name" placeholder="英文企业名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="运输方式" label-width="96px">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="监管方式" label-width="96px">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="消费使用单位" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="AEO 代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.name" placeholder="10位企业代码" disabled></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.name" placeholder="企业名称" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="运输工具名称" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="航次号" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="申报单位" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.name" placeholder="10位企业代码" disabled></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.name" placeholder="企业名称" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="提运单号" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="征免性质" label-width="96px">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="货物存放地点" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="许可证号" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="成交方式" label-width="96px">
            <el-select v-model.trim="form.name" placeholder=""></el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="启运港" label-width="96px">
            <el-input v-model.trim="form.name" placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="启运国(地区)" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="经停港" label-width="112px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="贸易国(地区)" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="包装种类" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="报关单类型" label-width="112px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备注" label-width="96px">
            <el-input v-model.trim="form.name" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
export default {
  data () {}
}
</script>
<style lang="scss" scoped>

</style>
