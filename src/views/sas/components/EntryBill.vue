<template>
  <div class="bill--box">
    <el-form :model="form" ref="form" size="mini" :rules="rules">
      <el-row>
        <el-col :span="6">
          <el-form-item label="预录入编号" label-width="112px">
            <el-input v-model.trim="form.preEntryId" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="报关单统一编号" label-width="112px">
            <el-input v-model.trim="form.realSeqNo" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="impexpPortcd" ref="impexpPortcd"  @click.native="handFiledClick($event,'impexpPortcd')" :label="iEFlag === 'I'?'进境关别':'出境关别'" label-width="96px">
            <x-filter-select  v-model.trim="form.impexpPortcd" :list="optionDataSource.codCusCustomsrel"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="主管海关" prop="dclPlcCuscd" ref="dclPlcCuscd"  @click.native="handFiledClick($event,'dclPlcCuscd')" label-width="96px">
            <x-filter-select  v-model.trim="form.dclPlcCuscd" :list="optionDataSource.codCusCustomsfec"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="海关编号" label-width="112px">
            <el-input v-model.trim="form.entryId" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="备案号" prop="putrecNo" ref="putrecNo"  @click.native="handFiledClick($event,'putrecNo')" label-width="112px">
            <el-input v-model.trim="form.putrecNo" placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="申报日期" label-width="96px">
            <el-date-picker
              v-model="form.dDate"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              placeholder="选择日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="进出口日期" label-width="96px">
            <el-date-picker
              v-model="form.iEDate"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              >
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item prop="tradeCodeScc" ref="tradeCodeScc"  @click.native="handFiledClick($event,'tradeCodeScc')" :label="iEFlag === 'I'?'境内收货人':'境内发货人'" label-width="112px">
            <el-input v-model.trim="form.tradeCodeScc"  placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.tradeCode" disabled  placeholder="10位企业代码"></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.tradeName" disabled  placeholder="企业名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="entyPortCode" ref="entyPortCode"  @click.native="handFiledClick($event,'entyPortCode')" :label=" iEFlag === 'I'?'入境口岸':'离境口岸'" label-width="96px">
            <x-filter-select v-model.trim="form.entyPortCode" :list="optionDataSource.codCusDomesticPort"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合同协议号" label-width="96px">
            <el-input v-model.trim="form.contrNo"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item :label="iEFlag === 'I'?'境外发货人':'境外收货人'" label-width="112px">
            <el-input v-model.trim="form.overseasCCode"  placeholder="AEO 代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="">
            <el-input v-model.trim="form.Ename"  placeholder="英文企业名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="运输方式" label-width="96px">
            <x-filter-select v-model="form.trafMode"  :list="optionDataSource.codCusTransf"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="supvModecd" ref="supvModecd" @click.native="handFiledClick($event,'supvModecd')" label="监管方式" label-width="96px">
            <x-filter-select v-model="form.supvModecd"  :list="optionDataSource.codCusTrade"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item prop="ownerCodeScc" ref="ownerCodeScc" @click.native="handFiledClick($event,'ownerCodeScc')" :label="iEFlag === 'I'?'消费使用单位':'生产销售单位'" label-width="112px">
            <el-input v-model.trim="form.ownerCodeScc"  placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.ownerCode" disabled  placeholder="10位企业代码"></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.ownerName" disabled  placeholder="企业名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="运输工具名称" label-width="96px">
            <el-input v-model.trim="form.trafName"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="航次号" label-width="96px">
            <el-input v-model.trim="form.voyageNo"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item prop="agentCodeScc" ref="agentCodeScc" @click.native="handFiledClick($event,'agentCodeScc')" label="申报单位" label-width="112px">
            <el-input v-model.trim="form.agentCodeScc"  placeholder="18位信用代码"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="" style="width: 112px;" class="no-label">
            <el-input v-model.trim="form.agentCode" disabled placeholder="10位企业代码" ></el-input>
          </el-form-item>
          <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
            <el-input v-model.trim="form.agentName" disabled placeholder="企业名称" ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="提运单号" label-width="96px">
            <el-input v-model.trim="form.billNo"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="cutMode" label="征免性质" ref="cutMode" @click.native="handFiledClick($event,'cutMode')" label-width="96px">
            <x-filter-select v-model="form.cutMode"  :list="optionDataSource.codCusLevymode"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="iEFlag === 'I'">
        <el-col :span="12">
          <el-form-item prop="goodsPlace" ref="goodsPlace" @click.native="handFiledClick($event,'goodsPlace')" label="货物存放地点" label-width="112px">
            <el-input v-model.trim="form.goodsPlace" placeholder="" ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="许可证号" label-width="96px">
            <el-input v-model.trim="form.licenseNo" placeholder="" ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="transMode" ref="transMode" @click.native="handFiledClick($event,'transMode')" label="成交方式" label-width="96px">
            <x-filter-select v-model="form.transMode"  :list="optionDataSource.codCusTrans"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="iEFlag === 'E'">
        <el-col :span="6">
          <el-form-item label="包装种类" label-width="112px">
            <x-filter-select v-model="form.wrapType"  :list="optionDataSource.codCusPackingtype"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="其他包装种类" disabled label-width="96px">
            <el-input :disabled="true" v-model.trim="form.wrapTypePackNm" style="width:calc(100% - 44px);float:left;" placeholder="" ></el-input>
            <el-button size="mini" type="primary" icon="el-icon-more"></el-button>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="许可证号" label-width="96px">
            <el-input v-model.trim="form.licenseNo" placeholder="" ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="iEFlag === 'I'">
        <el-col :span="6">
          <el-form-item prop="despPortCode" ref="despPortCode" @click.native="handFiledClick($event,'despPortCode')" label="启运港" label-width="112px">
            <x-filter-select v-model="form.despPortCode"  :list="optionDataSource.codCusPortlinNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="tradeCountry" ref="tradeCountry" @click.native="handFiledClick($event,'tradeCountry')" label="启运国(地区)" label-width="112px">
            <x-filter-select v-model="form.tradeCountry"  :list="optionDataSource.codCusCountryNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="distinatePort" ref="distinatePort" @click.native="handFiledClick($event,'distinatePort')" label="经停港" label-width="96px">
            <x-filter-select v-model="form.distinatePort"  :list="optionDataSource.codCusPortlinNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="tradeAreaCode" ref="tradeAreaCode" @click.native="handFiledClick($event,'tradeAreaCode')" label="贸易国(地区)" label-width="112px">
            <x-filter-select v-model="form.tradeAreaCode"  :list="optionDataSource.codCusCountryNew"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="iEFlag === 'E'">
        <el-col :span="6">
          <el-form-item prop="tradeAreaCode" ref="tradeAreaCode" @click.native="handFiledClick($event,'tradeAreaCode')" label="贸易国(地区)" label-width="112px">
            <x-filter-select v-model="form.tradeAreaCode"  :list="optionDataSource.codCusCountryNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="tradeCountry" ref="tradeCountry" @click.native="handFiledClick($event,'tradeCountry')" label="运抵国" label-width="96px">
            <x-filter-select v-model="form.tradeCountry"  :list="optionDataSource.codCusCountryNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="distinatePort" ref="distinatePort" @click.native="handFiledClick($event,'distinatePort')" label="指运港" label-width="96px">
            <x-filter-select v-model="form.distinatePort"  :list="optionDataSource.codCusPortlinNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="成交方式" label-width="96px">
            <x-filter-select v-model="form.transMode"  :list="optionDataSource.codCusTrans"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="运费" label-width="112px">
            <x-filter-select class="no-label" style="width: 60px;" v-model="form.feeMark"  :list="optionDictionary.MARK"></x-filter-select>
            <el-input class="no-label" style="width:calc(100% - 172px)" v-model.trim="form.feeRate" placeholder=""></el-input>
            <x-filter-select style="width: 112px;" v-model="form.feeCurr" placeholder="币制"  :list="optionDataSource.codCusCurrNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="保险费" label-width="96px">
            <x-filter-select class="no-label" style="width: 60px;" v-model="form.insurMark"  :list="optionDictionary.MARK"></x-filter-select>
            <el-input class="no-label" style="width:calc(100% - 172px)" v-model.trim="form.insurRate" placeholder=""></el-input>
            <x-filter-select style="width: 112px;" v-model="form.insurCurr" placeholder="币制"  :list="optionDataSource.codCusCurrNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="杂费" label-width="96px">
            <x-filter-select class="no-label" style="width: 60px;" v-model="form.otherMark"  :list="optionDictionary.MARK"></x-filter-select>
            <el-input class="no-label" style="width:calc(100% - 172px)" v-model.trim="form.otherRate" placeholder=""></el-input>
            <x-filter-select style="width: 112px;" v-model="form.otherCurr" placeholder="币制"  :list="optionDataSource.codCusCurrNew"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item prop="packNo" ref="packNo" @click.native="handFiledClick($event,'packNo')" label="件数" label-width="112px">
            <el-input v-model.trim="form.packNo"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="grossWt" ref="grossWt" @click.native="handFiledClick($event,'grossWt')" label="毛重(KG)" label-width="112px">
            <el-input v-model.trim="form.grossWt"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="netWt" ref="netWt" @click.native="handFiledClick($event,'netWt')" label="净重(KG)" label-width="96px">
            <el-input v-model.trim="form.netWt"  placeholder=""></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item prop="entryType" ref="entryType" @click.native="handFiledClick($event,'entryType')" label="报关单类型" label-width="96px">
            <el-select v-model="form.entryType"  clearable>
              <el-option label="有纸报关" value="O"></el-option>
              <el-option label="无纸报关" value="W"></el-option>
              <el-option label="有纸带清单报关" value="L"></el-option>
              <el-option label="无纸带清单报关" value="D"></el-option>
              <el-option label="通关无纸华" value="M"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <span class="tr-title">其他确认事项&自报自缴</span>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="特殊关系确认" label-width="112px">
            <x-filter-select v-model="form.specialRConfirm" :list="optionDictionary.PROMISEITMES"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="价格影响确认" label-width="112px">
            <x-filter-select v-model="form.priceIConfirm" :list="optionDictionary.PROMISEITMES"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="支付特许权使用费确认" label-width="160px">
            <x-filter-select v-model="form.paymentRConfirm" :list="optionDictionary.PROMISEITMES"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="自报自缴" label-width="96px">
            <el-select v-model.trim="form.isType" >
              <el-option value="1" label="是"></el-option>
              <el-option value="0" label="否"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
         <el-col v-if="iEFlag === 'I'" :span="6">
          <el-form-item prop="wrapType" ref="wrapType" @click.native="handFiledClick($event,'wrapType')" label="包装种类" label-width="112px">
            <x-filter-select v-model="form.wrapType"  :list="optionDataSource.codCusPackingtype"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col v-if="iEFlag === 'I'" :span="6">
          <el-form-item label="其他包装种类" label-width="112px" style="width:calc(100% - 44px);float:left;">
            <el-input disabled v-model.trim="form.wrapTypePackNm" placeholder="" ></el-input>
          </el-form-item>
          <el-button @click="dialogPackagVisible = true" size="mini" type="primary" icon="el-icon-more"></el-button>
        </el-col>
        <el-col :span="iEFlag === 'I'?12:24">
          <el-form-item label="备注" label-width="96px">
            <el-input v-model.trim="form.noteS" placeholder=""></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="btn-group" style="margin-top: 20px;">
      <el-button type="primary" :disabled="noData" @click="handleSave" size="mini">暂存</el-button>
      <el-button type="primary" :disabled="noData" @click="handleWriteIn" size="mini">写入报关单申报</el-button>
      <el-button type="primary" :disabled="noData" @click="handleExport" size="mini">导出</el-button>
    </div>
    <container-list :formInfo="formInfo" :oid="oid"></container-list>
    <div class="bill-body">
      <el-form :model="infoForm" ref="infoForm" disabled size="mini">
        <el-row>
          <el-col :span="6">
            <el-form-item label="项号" label-width="96px">
              <el-input v-model.trim="infoForm.itemNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案序号" label-width="128px">
              <el-input v-model.trim="infoForm.gNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" label-width="96px">
              <el-input v-model.trim="infoForm.gdecd" placeholder="" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="检验检疫名称" label-width="128px">
              <!-- <x-filter-select  v-model.trim="infoForm.classifyCode" :list="optionDataSource.codCusCode"></x-filter-select> -->
              <x-autocomplete v-model.trim="form.classifyCode" :list="optionDataSource.codCusCode"></x-autocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="商品名称" label-width="96px">
              <el-input v-model.trim="infoForm.gdsNm" placeholder="" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" label-width="128px">
              <el-input v-model.trim="infoForm.gdsSpcfModelDesc" placeholder="" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="币制" label-width="128px">
              <x-filter-select v-model.trim="infoForm.dclCurrcd" :list="optionDataSource.codCusCurrNew"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="成交数量" label-width="96px">
              <el-input v-model.trim="infoForm.qty" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成交计量单位" label-width="128px">
              <x-filter-select v-model.trim="infoForm.dclUnitcd" :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="单价" label-width="96px">
              <el-input v-model.trim="infoForm.declPrice" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="总价" label-width="128px">
              <el-input v-model.trim="infoForm.declTotal" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="法定第一数量" label-width="96px">
              <el-input v-model.trim="infoForm.qty1" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定第一计量单位" label-width="128px">
              <x-filter-select v-model.trim="infoForm.lawfUnitcd" :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="加工成品单耗版本号" label-width="144px">
              <el-input v-model.trim="infoForm.exgVersion" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免性质" label-width="128px">
              <x-filter-select v-model.trim="infoForm.dutyMode" :list="optionDataSource.codCusLevymode"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="法定第二数量" label-width="96px">
              <el-input v-model.trim="infoForm.qty2" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定第二计量单位" label-width="128px">
              <x-filter-select v-model.trim="infoForm.secdLawfUnitcd" :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item  :label="iEFlag === 'I'?'原产国(地区)':'最终目的国'" label-width="96px">
              <x-filter-select v-model.trim="infoForm.originCountry" :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'最终目的国':'原产国(地区)'" label-width="128px">
              <x-filter-select v-model.trim="infoForm.destinationCountry" :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="原产地区" label-width="96px">
              <x-filter-select v-model.trim="infoForm.origPlaceCode" :list="optionDataSource.codCusWorldFirstDistrict"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'境内目的地':'境内货源地'" label-width="128px">
              <x-filter-select v-model.trim="infoForm.districtCode" :list="optionDataSource.codCusDistrictrel"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'目的地代码':'产地代码'" label-width="96px">
              <x-filter-select v-model.trim="infoForm.destCode" :list="optionDataSource.codCusChinaregionalism"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="订单编号" label-width="128px">
              <el-select v-model.trim="infoForm.entPoNo" placeholder=""></el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <table-card
        ref="tableCard"
        v-loading="loading"
        class="x-table-card--normal"
        border
        stripe
        size="small"
        labelWidth="80px"
        v-model="list"
        btnGroup="refresh"
        noAutoLoad
        :extraParam="tableQuery"
        @row-click="handleRowClick"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="oriData.columnsEntryBody"
        height="360"
        :getList="fetchData">
      </table-card>
    </div>
    <el-dialog title="编辑其他包装信息" :visible.sync="dialogPackagVisible" width="600px">
      <packaging-list @setValue="handleSelectPack" :Visible="dialogPackagVisible" :getList="getOtherPack" :wrapType="form.wrapType" :seqNo="formInfo.seqNo" :packValue="form.wrapTypePack" v-model="form.wrapTypePackNm"></packaging-list>
    </el-dialog>
  </div>
</template>
<script>
import * as api from '@/api/sas/docEntryList'
import * as hApi from '@/api/sas/docEntryHead'
import { getDataSource, getDictionary, getEntInfo } from '@/api/common'
import { downloadFile } from '@/utils/download'
import TableCard from '@/components/TableCard'
import XFilterSelect from '@/components/XFilterSelect'
import XAutocomplete from '@/components/XAutocomplete'
import PackagingList from './PackagingList'
import ContainerList from './ContainerList'
import oriData from './data.js'
export default {
  components: {
    TableCard,
    XFilterSelect,
    XAutocomplete,
    PackagingList,
    ContainerList
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    },
    oid: {
      type: String,
      default: ''
    },
    formInfo: {
      type: Object
    }
  },
  computed: {
    noData: function () {
      return this.formInfo.oid === '' || this.formInfo.oid === null
    }
  },
  watch: {
    'formInfo.oid': function (v) {
      if (v) {
        this.tableQuery.parentOid = this.formInfo.oid
        this.initHeadInfo(this.formInfo)
        this.getData()
      }
    },
    list: function (v) {
      if (v.length > 0) {
        this.getInfo(v[0].oid)
      } else {
        for (let key in this.infoForm) {
          this.infoForm[key] = ''
        }
      }
    },
    'form.tradeCodeScc': function (v) {
      if (v !== null && v !== '') {
        if (v.length === 18) {
          this.handleCodeChange(v, 'ownerCodeScc')
        }
      }
    },
    'form.ownerCodeScc': function (v) {
      if (v !== null && v !== '') {
        if (v.length === 18) {
          this.handleCodeChange(v, 'ownerCodeScc')
        }
      }
    },
    'form.agentCodeScc': function (v) {
      if (v !== null && v !== '') {
        if (v.length === 18) {
          this.handleCodeChange(v, 'ownerCodeScc')
        }
      }
    },
  },
  data () {
    return {
      tableQuery: {
        parentOid: ''
      },
      list: [],
      form: {
        preEntryId: '',
        realSeqNo: '',
        impexpPortcd: '',
        dclPlcCuscd: '',
        entryId: '',
        oid: '',
        seqNo: '',
        putrecNo: '',
        dDate: '',
        iEDate: '',
        tradeCodeScc: '',
        tradeCode: '',
        tradeName: '',
        entyPortCode: '',
        contrNo: '',
        overseasCCode: '',
        Ename: '',
        trafMode: '',
        supvModecd: '',
        ownerCodeScc: '',
        ownerCode: '',
        ownerName: '',
        trafName: '',
        voyageNo: '',
        agentCodeScc: '',
        agentCode: '',
        agentName: '',
        billNo: '',
        cutMode: '',
        goodsPlace: '',
        licenseNo: '',
        transMode: '',
        wrapType: '',
        wrapTypePack: '',
        wrapTypePackNm: '',
        despPortCode: '',
        tradeCountry: '',
        distinatePort: '',
        tradeAreaCode: '',
        feeRate: '',
        feeCurr: '',
        insurRate: '',
        insurCurr: '',
        otherRate: '',
        otherCurr: '',
        packNo: '',
        grossWt: '',
        netWt: '',
        entryType: '',
        specialRConfirm: '',
        priceIConfirm: '',
        paymentRConfirm: '',
        isType: '',
        noteS: '',
        feeMark: '',
        insurMark: '',
        otherMark: '',
      },
      infoForm: {
        itemNo: '',
        gNo: '',
        gdecd: '',
        classifyCode: '',
        gdsNm: '',
        gdsSpcfModelDesc: '',
        dclCurrcd: '',
        qty: '',
        dclUnitcd: '',
        declPrice: '',
        declTotal: '',
        qty1: '',
        lawfUnitcd: '',
        exgVersion: '',
        dutyMode: '',
        qty2: '',
        secdLawfUnitcd: '',
        originCountry: '',
        destinationCountry: '',
        origPlaceCode: '',
        districtCode: '',
        destCode: '',
        entPoNo: ''
      },
      iEFlag: '',
      oriData,
      loading: false,
      dialogPackagVisible: false,
      tableNames: 'codCusChinaregionalism,codCusWorldFirstDistrict,codCusDomesticPort,codCusCustomsrel,codCusCustomsfec,codCusTransf,codCusTrade,codCusLevymode,codCusTrans,codCusPackingtype,codCusPortlinNew,codCusCountryNew,codCusCurrNew,codCusCode,codCusUnit,codCusDistrictrel',
      dictionaryValue: 'MARK,PROMISEITMES',
      optionDataSource: {},
      optionDictionary: {},
      rules: {
        impexpPortcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        dclPlcCuscd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        putrecNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        tradeCodeScc: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entyPortCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        supvModecd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        ownerCodeScc: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        agentCodeScc: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        cutMode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        goodsPlace: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        transMode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        despPortCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        tradeCountry: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        distinatePort: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        tradeAreaCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        packNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        grossWt: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        netWt: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entryType: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        wrapType: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ]
      }
    }
  },
  created () {
    this.tableQuery.parentOid = this.formInfo.oid
    this.iEFlag = this.$route.meta.iEFlag
    this.initDropDown()
    if (this.formInfo.oid) {
      this.initHeadInfo(this.formInfo)
    }
  },
  mounted: function () {
    this.$nextTick(function () {
      this.$refs.tableCard.query()
    })
  },
  methods: {
    fetchData: api.getSasDocDecEntryList,
    getOtherPack: hApi.getPackingList,
    initDropDown () {
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    getInfo (id) {
      if (id) {
        api.getSasDocDecEntrInfo(id).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key]
            }
          }
        })
      }
    },
    initHeadInfo (obj) {
      for (let key in this.form) {
        this.form[key] = obj[key]
      }
    },
    handleSave () {
      this.$refs.form.validate((valid) => {
        if (valid) {
          hApi.updateSasDocDecHead(this.form).then(res => {
            this.$message({
              message: '暂存成功',
              type: 'success'
            })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    handleWriteIn () {
      let data = {
        oid: this.formInfo.oid,
        seqNo: this.formInfo.seqNo,
        rltDecSeqNo: this.formInfo.rltDecSeqNo
      }
      hApi.checkDecDeclare(data).then(res => {
        if (res.code === 1) {
          this.$message({
            type: 'success',
            message: '写入成功!'
          })
        } else if (res.code === 1030) {
          this.$confirm(res.message, {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            hApi.generatorDecDoc(data).then(res => {
              this.$message({
                type: 'success',
                message: '写入成功!'
              })
            })
          })
        } else if (res.code === 1010 || res.code === 1020) {
          this.$message({
            type: 'warning',
            message: res.message
          })
        }
      }).catch(e => {})
    },
    handleExport () {
      if (this.formInfo.oid) {
        let options = {
          url: '/api/sas/sasDocDecInvList/moreInvExport',
          params: {
            oid: this.formInfo.oid
          }
        }
        downloadFile(options)
      }
    },
    handFiledClick (e, str) {
      let aim = e.srcElement || e.target
      if (aim.className === 'el-form-item__error') {
        this.$refs[str].clearValidate()
        this.$refs[str].$el.querySelector('input').focus()
      }
    },
    handleSelectPack (v) {
      this.form.wrapTypePack = v
      this.dialogPackagVisible = false
    },
    handleView () {
      this.infoVisible = true
    },
    handleRowClick (row, event, column) {
      this.getInfo(row.oid)
    },
    handleCodeChange (code, fname) {
      let params = {
        copGbCode: code
      }
      getEntInfo(params).then(res => {
        if (res.data) {
          const info = res.data
          if (fname === 'tradeCodeScc') {
            this.form.tradeCode = info.tradeCode
            this.form.tradeName = info.entName
          } else if (fname === 'ownerCodeScc') {
            this.form.ownerCode = info.tradeCode
            this.form.ownerName = info.entName
          } else if (fname === 'agentCodeScc') {
            this.form.agentCode = info.tradeCode
            this.form.agentName = info.entName
          }
        }
      })
    }
  },
}
</script>
<style lang="scss" scoped>
  .tr-title {
    line-height: 28px;
    padding-left: 20px;
    display: block;
    font-size: 14px;
    background-color: #ecf5ff;
    border-right: 1px solid #c0c4cc;
    border-left: 1px solid #c0c4cc;
  }
  .bill-body {
    padding-top: 20px;
    .btn-group {
      padding-bottom: 15px;
    }
  }
</style>
