<template>
  <div class="ie-service-box" v-loading="loading">
    <div class="btn-bar" style="padding: 5px 0">
      <el-button size="mini" @click="handleBack">返回</el-button>
      <el-button type="primary" size="mini"
                 v-if="!isReadonly"
                 @click="isCopy?handleTempSaveForCopy():handleTempSave()">暂存
      </el-button>
      <el-button type="success" size="mini"
                 v-if="!isCopy && !isReadonly"
                 @click="handleSave">保存
      </el-button>
      <el-button type="warning" size="mini"
                 @click="$refs.vcForm.resetFields()"
                 v-if="!isReadonly">清除
      </el-button>
      <el-button type="default" size="mini"
                 @click="handlePrint(formD)"
                 v-if="queryD.seqNo">打印
      </el-button>
    </div>

    <div class="x-card-form" v-if="!isReadonly">
      <div class="x-card-form__header">
        <span class="tit">箱信息检索</span>
      </div>
      <x-enterindex-group>
        <el-form
          ref="vcSearchForm"
          class="x-form-min x-form-min--grid"
          :inline-message="true"
          :model="formD"
          :rules="formR"
          :validate-on-rule-change="true"
          size="mini"
          label-width="120px"
          @validate="handleValidate">
          <el-row>
            <el-col :span="5">
              <el-form-item label="出境关别" prop="iEPort">
                <XAutocomplete
                  v-model="formD.iEPort"
                  :list="dataLocalJson.iePort"
                  @select="searchFormD.location=''"
                  v-x-enterindex="10"></XAutocomplete>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="申报地海关" prop="customMaster">
                <XAutocomplete
                  v-model="formD.customMaster"
                  :list="dataSource.customMaster"
                  v-x-enterindex="20"></XAutocomplete>
              </el-form-item>
            </el-col>
            <el-col :span="4" v-if="!isNASHA">
              <el-form-item label="集装箱号" prop="f001">
                <el-input
                  v-model="searchFormD.container"
                  v-x-enterindex="30"
                  @change="handleSearch"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10" class="pg-btn-box" v-if="!isNASHA">
              <el-form-item label-width="0">
                <el-radio-group
                  class="el-radio-group--shrink"
                  v-model="searchFormD.location"
                  @change="handleSearch">
                  <el-radio v-for="item in dataLocalJson.location"
                            :disabled="locationList(formD.iEPort, item.id)"
                            :key="item.id"
                            :label="item.id">{{item.text}}
                  </el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </x-enterindex-group>
    </div>
    <!--出口服务信息-->
    <x-enterindex-group ref="vcXEnterindexGroup" group="mainForm" class="x-card-form">
      <div class="x-card-form__header">
        <span class="btns x-form-min" v-if="!isReadonly">
          <el-button type="primary" size="mini" icon="el-icon-upload">导入</el-button>
        </span>
        <span class="tit">出口服务信息</span>
      </div>
      <el-form
        class="x-form-min x-form-min--grid"
        :class="{'x-form-min--readonly': isReadonly}"
        ref="vcForm"
        :model="formD"
        :rules="formR"
        :disabled="isReadonly"
        :inline-message="true"
        :validate-on-rule-change="false"
        size="mini"
        label-width="120px"
        @validate="handleValidate">
        <el-row v-if="isReadonly">
          <el-col :span="6">
            <el-form-item label="出境关别" prop="iEPort">
              <XAutocomplete
                v-model="formD.iEPort"
                :list="dataLocalJson.iePort"
                @select="searchFormD.location=''"
                v-x-enterindex:mainForm="1"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报地海关" prop="customMaster">
              <XAutocomplete
                v-model="formD.customMaster"
                :list="dataSource.customMaster"
                v-x-enterindex:mainForm="5"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="统一编号" prop="customMaster">
              <el-input v-model="formD.realSeqNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="预录入编号" prop="customMaster">
              <el-input v-model="formD.seqNo" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="离境口岸" prop="entyPortCode">
              <XAutocomplete
                v-model="formD.entyPortCode"
                :list="dataSource.entyPortCode"
                v-x-enterindex:mainForm="10"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="订舱单号" prop="bookingNo" :rules="!isNASHA ? formR.bookingNo : []">
              <el-input v-model="formD.bookingNo" v-x-enterindex:mainForm="20"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案号" prop="manualNo">
              <el-input v-model="formD.manualNo" v-x-enterindex:mainForm="30"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同协议号" prop="contrNo">
              <el-input v-model="formD.contrNo" v-x-enterindex:mainForm="40"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="境内发货人" prop="tradeCode">
              <el-input v-model="formD.tradeCode"
                        v-x-enterindex:mainForm="{index:50, next: cb=>handleEnterGetEntByCode('tradeCode', [null, 'tradeCodeScc', 'tradeName'], ()=>cb(80))}"
                        placeholder="10位海关编码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label-width="0" prop="tradeCodeScc">
              <el-input v-model="formD.tradeCodeScc"
                        v-x-enterindex:mainForm="{index:60, next: cb=>handleEnterGetEntByCodeScc('tradeCodeScc', ['tradeCode', null, 'tradeName'], ()=>cb(80))}"
                        placeholder="18位社会信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label-width="0" prop="tradeName">
              <el-input v-model="formD.tradeName"
                        v-x-enterindex:mainForm="{index:70, next: cb=>handleEnterGetEntByName('tradeName', ['tradeCode', 'tradeCodeScc', null], ()=>cb(80))}"
                        placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="卸货港" prop="dischargePort" :rules="!isNASHA ? formR.dischargePort : []">
              <XAutocomplete
                v-model="formD.dischargePort"
                :list="dataSource.dischargePort"
                v-x-enterindex:mainForm="80"></XAutocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="生产销售单位" prop="ownerCode">
              <el-input v-model="formD.ownerCode"
                        v-x-enterindex:mainForm="{index:90, next: cb=>handleEnterGetEntByCode('ownerCode', [null, 'ownerCodeScc', 'ownerName'], ()=>cb(120))}"
                        placeholder="10位海关编码"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label-width="0" prop="ownerCodeScc">
              <el-input v-model="formD.ownerCodeScc"
                        v-x-enterindex:mainForm="{index:100, next: cb=>handleEnterGetEntByCodeScc('ownerCodeScc', ['ownerCode', null, 'ownerName'], ()=>cb(120))}"
                        placeholder="18位社会信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label-width="0" prop="ownerName">
              <el-input v-model="formD.ownerName"
                        v-x-enterindex:mainForm="{index:110, next: cb=>handleEnterGetEntByName('ownerName', ['ownerCode', 'ownerCodeScc', null], ()=>cb(120))}"
                        placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="箱主" prop="boxOwner" :rules="!isNASHA ? formR.boxOwner : []">
              <el-input v-model="formD.boxOwner" v-x-enterindex:mainForm="120"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="运输方式" prop="trafMode">
              <XAutocomplete
                v-model="formD.trafMode"
                :list="dataSource.trafMode"
                v-x-enterindex:mainForm="130"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="运输工具" prop="trafName" :rules="!isNASHA ? formR.trafName : []">
              <el-input v-model="formD.trafName" v-x-enterindex:mainForm="140"></el-input>
            </el-form-item>
          </el-col>
          <el-col class="with-btn-box" :span="6">
            <el-form-item label-width="0" prop="shipName" :rules="!isNASHA ? formR.shipName : []">
              <el-input v-model="formD.shipName" v-x-enterindex:mainForm="140"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogTrafName=true"></el-button>
          </el-col>
          <el-col :span="6">
            <el-form-item label="航次号" prop="voyNo" :rules="!isNASHA ? formR.voyNo : []">
              <el-input v-model="formD.voyNo" v-x-enterindex:mainForm="150"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="监管方式" prop="tradeMode">
              <XAutocomplete
                v-model="formD.tradeMode"
                :list="dataSource.tradeMode"
                v-x-enterindex:mainForm="170"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免性质" prop="cutMode">
              <XAutocomplete
                v-model="formD.cutMode"
                :list="dataSource.cutMode"
                v-x-enterindex:mainForm="180"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="许可证号" prop="licenseNo">
              <el-input v-model="formD.licenseNo" v-x-enterindex:mainForm="190"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="码头" prop="wharfCode" :rules="!isNASHA ? formR.wharfCode : []">
              <XAutocomplete
                v-model="formD.wharfCode"
                :list="dataLocalJson.location"
                v-x-enterindex:mainForm="200"></XAutocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="贸易国" prop="tradeAreaCode">
              <XAutocomplete
                v-model="formD.tradeAreaCode"
                :list="dataSource.tradeAreaCode"
                v-x-enterindex:mainForm="210"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="运抵国" prop="tradeCountry">
              <XAutocomplete
                v-model="formD.tradeCountry"
                :list="dataSource.tradeCountry"
                v-x-enterindex:mainForm="220"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="经停/指运港" prop="distinatePort">
              <XAutocomplete
                v-model="formD.distinatePort"
                :list="dataSource.distinatePort"
                v-x-enterindex:mainForm="230"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="转关单号" prop="transferNo">
              <el-input v-model="formD.transferNo" v-x-enterindex:mainForm="240"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="成交方式" prop="transMode">
              <XAutocomplete
                v-model="formD.transMode"
                :list="dataSource.transMode"
                v-x-enterindex:mainForm="250"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="运费" label-width="120px"></el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-col :span="8">
                <el-form-item prop="feeMark" label-width="0">
                  <XAutocomplete
                    v-model="formD.feeMark"
                    :list="dataLocalJson.feeMark"
                    :disabled="feeDisabled"
                    v-x-enterindex:mainForm="260" aria-placeholder="标记"></XAutocomplete>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="feeRate" label-width="0">
                  <el-input
                    v-model="formD.feeRate"
                    :disabled="feeDisabled"
                    v-x-enterindex:mainForm="270"
                    @keyup.native="inputCorrection(formD,'feeRate',formD.feeMark === '1' ? 'number':'integer')"
                    @blur="inputCorrection(formD,'feeRate','float')"
                    placeholder="费／率"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="feeCurr" label-width="0">
                  <XAutocomplete
                    v-model="formD.feeCurr"
                    :list="dataSource.feeCurr"
                    :disabled="feeDisabled||formD.feeMark === '1'"
                    v-x-enterindex:mainForm="280" placeholder="币制"></XAutocomplete>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="保费" label-width="120px"></el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-col :span="8">
                <el-form-item prop="insurMark" label-width="0">
                  <XAutocomplete
                    v-model="formD.insurMark"
                    :list="dataLocalJson.insurMark"
                    :disabled="insurDisabled"
                    v-x-enterindex:mainForm="290" aria-placeholder="标记"></XAutocomplete>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="insurRate" label-width="0">
                  <el-input
                    v-model="formD.insurRate"
                    :disabled="insurDisabled"
                    v-x-enterindex:mainForm="300"
                    @keyup.native="inputCorrection(formD,'insurRate',formD.insurMark === '1' ? 'number':'number')"
                    @blur="inputCorrection(formD,'insurRate','float')"
                    aria-placeholder="费／率"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="insurCurr" label-width="0">
                  <XAutocomplete
                    v-model="formD.insurCurr"
                    :list="dataSource.insurCurr"
                    :disabled="insurDisabled||formD.insurMark==='1'"
                    v-x-enterindex:mainForm="310" placeholder="币制"></XAutocomplete>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="杂费" label-width="120px"></el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-col :span="8">
                <el-form-item prop="otherMark" label-width="0">
                  <XAutocomplete
                    v-model="formD.otherMark"
                    :list="dataLocalJson.otherMark"
                    v-x-enterindex:mainForm="320" aria-placeholder="标记"></XAutocomplete>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="otherRate" label-width="0">
                  <el-input
                    v-model="formD.otherRate"
                    v-x-enterindex:mainForm="330"
                    @keyup.native="inputCorrection(formD,'otherRate',formD.otherMark === '1' ? 'number':'integer')"
                    @blur="inputCorrection(formD,'otherRate','float')"
                    aria-placeholder="费／率"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="otherCurr" label-width="0">
                  <XAutocomplete
                    v-model="formD.otherCurr"
                    :list="dataSource.otherCurr"
                    :disabled="formD.otherMark==='1'"
                    v-x-enterindex:mainForm="340" placeholder="币制"></XAutocomplete>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="件数" prop="packNo">
              <el-input v-model="formD.packNo"
                        @keyup.native="inputCorrection(formD,'packNo','integer')"
                        v-x-enterindex:mainForm="350"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="包装种类" prop="wrapType">
              <XAutocomplete
                v-model="formD.wrapType"
                :list="dataSource.wrapType"
                v-x-enterindex:mainForm="360"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="毛重" prop="grossWet">
              <el-input v-model="formD.grossWet"
                        @keyup.native="inputCorrection(formD,'grossWet','number')"
                        @blur="inputCorrection(formD,'grossWet','float')"
                        v-x-enterindex:mainForm="370"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="净重" prop="netWt">
              <el-input v-model="formD.netWt"
                        @keyup.native="inputCorrection(formD,'netWt','number')"
                        @blur="inputCorrection(formD,'netWt','float')"
                        v-x-enterindex:mainForm="380"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="随附单证" prop="f001">
              <el-input :value="sasLicenseDocusListValue" disabled v-x-enterindex:mainForm="390"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogLicenseDocus=true"></el-button>
          </el-col>
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="特殊事项" prop="promiseItmes">
              <el-input v-model="formD.promiseItmes"
                        readonly
                        @focus="visibleDialogSelectorPromiseItmes=true"
                        v-x-enterindex:mainForm="400"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogSelectorPromiseItmes=true"></el-button>
          </el-col>
          <el-col :span="6">
            <el-form-item label="业务事项" prop="type">
              <el-input v-model="formD.type" v-x-enterindex:mainForm="410"></el-input>
            </el-form-item>
          </el-col>
          <!--
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="业务事项" prop="type">
              <el-input v-model="formD.type"
                        readonly
                        @focus="visibleDialogSelectorType=true"
                        v-x-enterindex:mainForm="410"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogSelectorType=true"></el-button>
          </el-col>
          -->
          <el-col class="with-btn-box" :span="6">
            <el-form-item label="其他包装" prop="f001">
              <el-input :value="sasOtherPackListValue" disabled v-x-enterindex:mainForm="420"></el-input>
            </el-form-item>
            <el-button type="primary" size="mini" icon="el-icon-more" circle
                       @click="visibleDialogOtherPack=true"></el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="发货人地址" prop="consignorAddr">
              <el-input v-model="formD.consignorAddr" v-x-enterindex:mainForm="430"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="发货人" prop="cnorContactType">
                <div class="x-slot-label" slot="label">
                  <span class="txt">发货人</span>
                  <XSelect
                    v-model="formD.cnorContactType"
                    :list="dataLocalJson.contactType"
                    v-x-enterindex:mainForm="440"
                    aria-placeholder="通讯方式"></XSelect>
                </div>
              </el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-form-item prop="cnorNumber" label-width="0">
                <el-input v-model="formD.cnorNumber" v-x-enterindex:mainForm="450" aria-placeholder="发货人号码"></el-input>
              </el-form-item>
            </el-row>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货人国家代码" prop="cneeCountry">
              <XAutocomplete
                v-model="formD.cneeCountry"
                :list="dataSource.cneeCountry"
                v-x-enterindex:mainForm="460"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="收货人" prop="cneeType">
                <div class="x-slot-label" slot="label">
                  <span class="txt">收货人</span>
                  <el-input v-model="formD.cneeType" v-x-enterindex:mainForm="470" aria-placeholder="收货人类型"></el-input>
                </div>
              </el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-form-item prop="cneeCode" label-width="0">
                <el-input v-model="formD.cneeCode" v-x-enterindex:mainForm="480" aria-placeholder="收货人编码"></el-input>
              </el-form-item>
            </el-row>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="收货人名称" prop="cneeName">
              <el-input v-model="formD.cneeName" v-x-enterindex:mainForm="490"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="收货人" prop="cneeContactType">
                <div class="x-slot-label" slot="label">
                  <span class="txt">收货人</span>
                  <XSelect
                    v-model="formD.cneeContactType"
                    :list="dataLocalJson.contactType"
                    v-x-enterindex:mainForm="500"
                    aria-placeholder="通讯方式"></XSelect>
                </div>
              </el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-form-item prop="cneeNumber" label-width="0">
                <el-input v-model="formD.cneeNumber" v-x-enterindex:mainForm="510"></el-input>
              </el-form-item>
            </el-row>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货人地址" prop="cneeAddr">
              <el-input v-model="formD.cneeAddr" v-x-enterindex:mainForm="520"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货人AEO代码" prop="cneeAeo">
              <el-input v-model="formD.cneeAeo" v-x-enterindex:mainForm="530"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="通知人国家代码" prop="notifierCountry">
              <XAutocomplete
                v-model="formD.notifierCountry"
                :list="dataSource.notifierCountry"
                v-x-enterindex:mainForm="540"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="通知人" prop="f001">
                <div class="x-slot-label" slot="label">
                  <span class="txt">通知人</span>
                  <XSelect
                    v-model="formD.f001"
                    :list="dataLocalJson.f001"
                    v-x-enterindex:mainForm="550"></XSelect>
                </div>
              </el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-form-item prop="f001" label-width="0">
                <el-input v-model="formD.f001" v-x-enterindex:mainForm="560"></el-input>
              </el-form-item>
            </el-row>
          </el-col>
          <el-col :span="6">
            <el-form-item label="通知人名称" prop="notifierName">
              <el-input v-model="formD.notifierName" v-x-enterindex:mainForm="570"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-col style="width:120px">
              <el-form-item label="通知人" prop="notifierContactType">
                <div class="x-slot-label" slot="label">
                  <span class="txt">通知人</span>
                  <XSelect
                    v-model="formD.notifierContactType"
                    :list="dataLocalJson.contactType"
                    v-x-enterindex:mainForm="580"
                    aria-placeholder="通讯方式"></XSelect>
                </div>
              </el-form-item>
            </el-col>
            <el-row style="margin-left:120px">
              <el-form-item prop="notifierNumber" label-width="0">
                <el-input v-model="formD.notifierNumber" v-x-enterindex:mainForm="590"></el-input>
              </el-form-item>
            </el-row>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="通知人地址" prop="notifierAddr">
              <el-input v-model="formD.notifierAddr" v-x-enterindex:mainForm="600"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否危险品" prop="undgFlag">
              <XSelect
                v-model="formD.undgFlag"
                :list="dataLocalJson.yesNo"
                v-x-enterindex:mainForm="610"></XSelect>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="危品联系人姓名" prop="undgContactName">
              <el-input v-model="formD.undgContactName" v-x-enterindex:mainForm="620"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="危品联系人电话" prop="undgContactTel">
              <el-input v-model="formD.undgContactTel" v-x-enterindex:mainForm="630"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="危险品编号" prop="undgCode">
              <el-input v-model="formD.undgCode" v-x-enterindex:mainForm="640"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="18">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="formD.remark" v-x-enterindex:mainForm="650"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="发货人AEO编码" prop="cnorAeo">
              <el-input v-model="formD.cnorAeo" v-x-enterindex:mainForm="660"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="货物存放地点" prop="storagePlace">
              <el-input v-model="formD.storagePlace" v-x-enterindex:mainForm="670"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="标记唛码" prop="markNo">
              <el-input v-model="formD.markNo" v-x-enterindex:mainForm="680"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="提运单号" prop="billNo">
              <el-input v-model="formD.billNo" v-x-enterindex:mainForm="685"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="提单类型" prop="billFlag">
              <XAutocomplete
                v-model="formD.billFlag"
                :list="dataSource.billFlag"
                v-x-enterindex:mainForm="687"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否提前申报" prop="advDeclare">
              <XSelect
                v-model="formD.advDeclare"
                :list="dataLocalJson.yesNo"
                v-x-enterindex:mainForm="690"></XSelect>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="报关单类型" prop="entryType">
              <XAutocomplete
                v-model="formD.entryType"
                :list="dataDictionary.entryType"
                v-x-enterindex:mainForm="691"></XAutocomplete>
            </el-form-item>
          </el-col>
          <el-col :span="6">
             <el-form-item label="运输条款" prop="conditionCode">
              <XAutocomplete
                v-model="formD.conditionCode"
                :list="dataSource.conditionCode"
                v-x-enterindex:mainForm="692"></XAutocomplete>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="!isReadonly">
          <el-col :span="24" class="pg-btn-box">
            <el-button type="primary" size="mini" icon="el-icon-d-arrow-right"
                       @click="paneOtherInfo = !paneOtherInfo"></el-button>
          </el-col>
        </el-row>
        <el-row v-if="paneOtherInfo || isReadonly">
          <el-col :span="6">
            <el-form-item label="关联报关单号">
              <el-input v-model="formD.entryId" v-x-enterindex:mainForm="700"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="关联备案号">
              <el-input v-model="formD.relManualNo" v-x-enterindex:mainForm="710"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="监管仓号">
              <el-input v-model="formD.swhNo" v-x-enterindex:mainForm="720"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="货场代码">
              <el-input v-model="formD.yardCode" v-x-enterindex:mainForm="{index: 730, next: 10}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </x-enterindex-group>
    <!--货物信息-->
    <GoodsInfo
      :params="{id: formD.seqNo}"
      :readonly="isReadonly"
      :isCopy="isCopy"
      :default-list-d="copyData.sasGoodsList"></GoodsInfo>
    <div class="x-card-form">
      <el-tabs v-model="tabActive">
        <el-tab-pane label="集装箱信息" name="container">
          <ContainerInfo
            ref="vcContainerInfo"
            :params="{id: formD.seqNo}"
            :readonly="isReadonly"
            :isCopy="isCopy"
            :default-list-d="copyData.sasContainerList"></ContainerInfo>
        </el-tab-pane>
        <el-tab-pane label="随附单证信息" name="doc">
          <DocInfo :readonly="isReadonly"></DocInfo>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!--
    <div class="x-card-form x-form-min">
      <span>代理委托报关协议：</span>
      <el-radio-group v-model="formD.f001" class="el-radio-group&#45;&#45;shrink" size="mini">
        <el-radio :label="1">长期电子委托书</el-radio>
        <el-radio :label="2">逐票电子委托书</el-radio>
      </el-radio-group>
      <span>（文档号：<el-input style="width: 160px" :disabled="formD.f001===2" size="mini" v-model="formD.f001"></el-input>）</span>
    </div>

    <div class="text-center">
      <el-checkbox>保存收发货人信息</el-checkbox>
    </div>
    -->

    <!-- 弹出窗口
    ==================================== -->
    <!--运输工具名称-->
    <DialogTrafName
      :visible.sync="visibleDialogTrafName"
      @save="handleChooseTrafName"></DialogTrafName>
    <!--特殊事项-->
    <DialogSelectorPromiseItmes
      :value="formD.promiseItmes"
      :visible.sync="visibleDialogSelectorPromiseItmes"
      @save="handleChoosePromiseItmes"></DialogSelectorPromiseItmes>
    <!--业务事项-->
    <DialogSelectorType
      :value="formD.type"
      :visible.sync="visibleDialogSelectorType"
      :params="{ieFlag: formD.ieFlag}"
      @save="handleChooseType"></DialogSelectorType>
    <!--其他包装信息-->
    <DialogOtherPack
      v-model="sasOtherPackList"
      :visible.sync="visibleDialogOtherPack"></DialogOtherPack>
    <!--随附单证信息-->
    <DialogLicenseDocus
      v-model="sasLicenseDocusList"
      :visible.sync="visibleDialogLicenseDocus"></DialogLicenseDocus>
  </div>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import validator from '@/utils/validateFn'
import inputCorrection from '@/utils/inputCorrection'
import XEnterindex from '@/directives/x-enterindex'
import GoodsInfo from './GoodsInfo'
import ContainerInfo from './ContainerInfo'
import DocInfo from './DocInfo'
import DialogTrafName from './components/DialogTrafName'
import DialogSelectorPromiseItmes from './components/DialogSelectorPromiseItmes'
import DialogOtherPack from './components/DialogOtherPack'
import DialogLicenseDocus from './components/DialogLicenseDocus'
import DialogSelectorType from './components/DialogSelectorType'
import localJson from './localJson'
import { loadDataSource, loadDataDictionary } from '@/api/redis'
import * as apiEntry from '@/api/entry/entry'
import * as api from '@/api/entry/ieServices'
import XEnterindexGroup from '@/components/XEnterindexGroup/index'

export default {
  name: 'ExportServiceEdit',
  components: {
    XEnterindexGroup,
    GoodsInfo,
    ContainerInfo,
    DocInfo,
    DialogTrafName,
    DialogSelectorPromiseItmes,
    DialogOtherPack,
    DialogLicenseDocus,
    DialogSelectorType,
  },
  directives: {
    XEnterindex,
  },
  props: {
    readonly: Boolean,
    isCopy: Boolean,
  },
  data () {
    const ruleRequired = { required: true, message: '必填选项', trigger: 'blur' }
    const ruleRate = (rule, value, callback) => {
      const mark = { 'feeRate': 'feeMark', 'insurRate': 'insurMark', 'otherRate': 'otherMark' }
      let num = parseFloat(value)
      if (parseInt(this.formD[mark[rule.field]]) === 1 && (num < 0.0001 || num > 99)) {
        callback(new Error('录入范围值0.0001到99'))
        // this.formD[rule.field] = ''
      } else {
        callback()
      }
    }
    return {
      loading: false,
      visibleDialogTrafName: false, // 运输工具名称弹出窗口
      visibleDialogSelectorPromiseItmes: false, // 特殊事项弹出窗口
      visibleDialogSelectorType: false, // 业务事项弹出窗口
      visibleDialogLicenseDocus: false, // 随附单证弹出窗口
      visibleDialogOtherPack: false, // 其他包装弹出窗口
      tabActive: 'container',
      paneOtherInfo: false,
      searchFormD: {
        container: '',
        location: '',
      },
      sasOtherPackList: [], // 其他包装列表
      sasLicenseDocusList: [], // 随附单证列表
      formD: {
        f001: '', // 缺省字段名
        oid: '',
        ieFlag: 'E',
        status: '', // 状态： S-暂存 N-保存 P-申报
        iEPort: '', // 出境关别
        customMaster: '', // 申报地海关
        entyPortCode: '', // 离境口岸
        realSeqNo: '', // 统一编号
        seqNo: '', // 预录入编号
        bookingNo: '', // 订舱单号
        manualNo: '', // 备案号
        contrNo: '', // 合同协议号
        tradeCode: '', // 境内发货人海关编码
        tradeName: '', // 境内发货人企业名称
        tradeCodeScc: '', // 境内发货人社会信用代码
        tradeCiqCode: '', // 境内发货人国检编码
        dischargePort: '', // 卸货港
        ownerCode: '', // 生产销售单位海关编码
        ownerName: '', // 生产销售单位企业名称
        ownerCodeScc: '', // 生产销售单位社会信用代码
        ownerCiqCode: '', // 生产销售单位国检编码
        boxOwner: '', // 箱主
        trafMode: '', // 运输方式
        shipName: '', // 运输工具名称
        trafName: '', // IMO号(运输工具名称)
        voyNo: '', // 航次号
        billNo: '', // 提运单号
        tradeMode: '', // 监管方式
        cutMode: '', // 征免性质
        licenseNo: '', // 许可证号
        wharfCode: '', // 码头
        entryType: '', // 报关单类型
        tradeAreaCode: '', // 贸易国
        tradeCountry: '', // 运抵国
        distinatePort: '', // 经停/指运港
        transferNo: '', // 转关单号
        transMode: '', // 成交方式
        feeCurr: '', // 运费币制
        feeMark: '', // 运费标记
        feeRate: '', // 运费／率
        insurCurr: '', // 保费币制
        insurMark: '', // 保费标记
        insurRate: '', // 保费／率
        otherCurr: '', // 杂费币制
        otherMark: '', // 杂费标记
        otherRate: '', // 杂费／率
        packNo: '', // 件数
        wrapType: '', // 包装种类
        grossWet: '', // 毛重
        netWt: '', // 净重
        promiseItmes: '', // 特殊事项确认
        type: '', // 业务事项
        consignorAddr: '', // 发货人地址
        cnorContactType: 'TE', // 发货人通讯方式
        cnorAeo: '', // 发货人AEO编码
        cnorNumber: '', // 发货人号码
        cneeCountry: '', // 收货人国家代码
        cneeContactType: 'TE', // 收货人通讯方式
        cneeNumber: '', // 收货人号码
        cneeName: '', // 收货人名称
        cneeAddr: '', // 收货人地址
        cneeAeo: '', // 收货人AEO代码
        cneeType: '', // 收货人类型
        cneeCode: '', // 收货人编码
        notifierCountry: '', // 通知人国家代码
        notifierName: '', // 通知人名称
        notifierContactType: 'TE', // 通知人通讯方式
        notifierNumber: '', // 通知人号码
        notifierAddr: '', // 通知人地址
        undgFlag: '0', // 是否危险品
        undgContactName: '', // 危品联系人姓名
        undgContactTel: '', // 危品联系人电话
        undgCode: '', // 危险品编号
        remark: '', // 备注
        storagePlace: '', // 货物存放地点
        markNo: '', // 标记唛码
        advDeclare: '0', // 是否提前申报
        entryId: '', // 关联报关单号
        relManualNo: '', // 关联备案号
        swhNo: '', // 监管仓号
        yardCode: '', // 货场代码
        customsRmk: '', // 关务备注
        shipNo: '',
        exportAgent: '',
        carrierId: '',
        loadingDate: '',
        contaOwner: '',
        billFlag: '', // 提单类型
        conditionCode: '' //  运输条款
      },
      formR: {
        // 出境关别
        iEPort: [ruleRequired],
        // 码头
        wharfCode: [ruleRequired],
        // 申报地海关
        customMaster: [ruleRequired],
        // 离境口岸
        entyPortCode: [ruleRequired],
        // 订舱单号
        bookingNo: [ruleRequired],
        // 境内发货人海关编码
        tradeCode: [ruleRequired, { validator: validator('entCode'), trigger: 'blur' }],
        // 境内发货人社会信用代码
        tradeCodeScc: [{ validator: validator('entCodeScc'), trigger: 'blur' }],
        // 卸货港
        dischargePort: [ruleRequired],
        // 生产销售单位海关编码
        ownerCode: [ruleRequired, { validator: validator('entCode'), trigger: 'blur' }],
        // 生产销售单位社会信用代码
        ownerCodeScc: [{ validator: validator('entCodeScc'), trigger: 'blur' }],
        // 箱主
        boxOwner: [ruleRequired],
        // 运输方式
        trafMode: [ruleRequired],
        // 运输工具名称
        shipName: [ruleRequired],
        // IMO号(运输工具名称)
        trafName: [ruleRequired],
        // 航次号
        voyNo: [ruleRequired],
        // 监管方式
        tradeMode: [ruleRequired],
        // 报关单类型
        entryType: [ruleRequired],
        // 贸易国
        tradeAreaCode: [ruleRequired],
        // 运抵国
        tradeCountry: [ruleRequired],
        // 经停/指运港
        distinatePort: [ruleRequired],
        // 成交方式
        transMode: [ruleRequired],
        // 运费／率
        feeRate: [{ validator: ruleRate, trigger: 'blur' }],
        // 保费／率
        insurRate: [{ validator: ruleRate, trigger: 'blur' }],
        // 杂费／率
        otherRate: [{ validator: ruleRate, trigger: 'blur' }],
        // 件数
        packNo: [ruleRequired],
        // 包装种类
        wrapType: [ruleRequired],
        // 毛重
        grossWet: [ruleRequired],
        // 净重
        netWt: [ruleRequired],
        // 发货人地址
        consignorAddr: [ruleRequired],
        // 发货人通讯方式
        cnorContactType: [ruleRequired],
        // 发货人号码
        cnorNumber: [ruleRequired],
        // 收货人国家代码
        cneeCountry: [ruleRequired],
        // 收货人类型
        cneeType: [ruleRequired],
        // 收货人编码
        cneeCode: [ruleRequired],
        // 收货人通讯方式
        cneeContactType: [ruleRequired],
        // 收货人号码
        cneeNumber: [ruleRequired],
        // 收货人名称
        cneeName: [ruleRequired],
        // 收货人地址
        cneeAddr: [ruleRequired],
      },
      dataSourceKeys: {
        customMaster: 'codCusCustomsfec',
        trafMode: 'codCusTransf',
        feeCurr: 'codCusCurrNew',
        insurCurr: 'codCusCurrNew',
        otherCurr: 'codCusCurrNew',
        entyPortCode: 'codCusDomesticPort',
        tradeMode: 'codCusTrade',
        cutMode: 'codCusLevytype',
        tradeAreaCode: 'codCusCountryNew',
        tradeCountry: 'codCusCountryNew',
        cneeCountry: 'codCusEnterprise',
        notifierCountry: 'codCusEnterprise',
        distinatePort: 'codCusPortlinNew',
        transMode: 'codCusTrans',
        wrapType: 'codCusPackingtype',
        dischargePort: 'ytgPortExportCode',
        billFlag: 'codCusBillFlag',
        conditionCode: 'codCusTransit'
      },
      dataDictionaryKeys: {
        entryType: 'ENTRY_TYPE',
      },
      dataSource: {},
      dataDictionary: {},
      dataLocalJson: localJson,
      copyData: {},
    }
  },
  computed: {
    queryD () {
      return {
        seqNo: this.$route.query.seqNo,
      }
    },
    isReadonly () {
      return !this.isCopy && (this.readonly || this.formD.status === 'P')
    },
    feeDisabled () { // 运费禁用标识
      if (this.formD.ieFlag === 'I') {
        return ['1', '2'].includes(this.formD.transMode)
      } else {
        return ['3', '4'].includes(this.formD.transMode)
      }
    },
    insurDisabled () { // 保险费禁用标识
      if (this.formD.ieFlag === 'I') {
        return ['1', '4'].includes(this.formD.transMode)
      } else {
        return ['2', '3'].includes(this.formD.transMode)
      }
    },
    locationList () {
      return (iEPort, id) => {
        const location = {
          '5304': ['SCT', 'CCT', 'MCT', 'MW'],
          '5349': ['MCT'],
          '5348': ['CNDCB'],
          '5316': ['CNYTN'],
        }[iEPort] || []
        return iEPort ? !location.includes(id) : false
      }
    },
    sasLicenseDocusListValue () {
      return this.sasLicenseDocusList.map(el => el.docuCode).join('|')
    },
    sasOtherPackListValue () {
      return this.sasOtherPackList.map(el => el.packType).join('|')
    },
    // 是否南沙新港
    isNASHA () {
      return this.formD.iEPort === '5166' || (this.formD.customsRmk || '').indexOf('发外') !== -1
    },
  },
  methods: {
    inputCorrection,
    fetchData (id) {
      this.loading = true
      api.getSasExpInfoById(id).then(res => {
        console.log(res.data)
        objectFill(this.formD, res.data.sasExpInfo, this.isCopy ? { seqNo: '', oid: '' } : {})
        this.sasOtherPackList = res.data.sasOtherPackList || []
        this.sasLicenseDocusList = res.data.sasLicenseDocusList || []
        this.copyData = res.data
        this.loading = false
      }).catch(e => {
        this.loading = false
      })
    },

    fetchDefaultData () {
      api.getAddBeforeByDefine().then(res => {
        objectFill(this.formD, res.data)
        this.formD.conditionCode = '10'
        this.formD.billFlag = 'F'
      })
    },

    showDialog (dialogName, next) {
      this[dialogName] = true
    },

    handleGetEntInfo (fnName, fieldName, otherFields = [], cb) {
      const fetchFn = {
        byCode: apiEntry.getCusent,
        byCodeScc: apiEntry.getRegCoCgacAndName,
        byName: apiEntry.getEntByName,
      }
      const resFields = ['regCoCgac', 'copGbCode', 'entName'] // 海关编码, 社会信用代码, 机构中文名称
      fetchFn[fnName](this.formD[fieldName]).then(res => {
        otherFields.forEach((el, index) => {
          if (el) {
            this.formD[el] = res.data[resFields[index]]
          }
        })
        cb()
      }).catch(e => {
        otherFields.forEach(el => {
          this.formD[el] = ''
        })
        const msg = {
          byCode: '海关编码不存在',
          byCodeScc: '社会信用代码不存在',
          byName: '机构中文名称不存在',
        }
        this.$message.error(msg[fieldName])
      })
    },
    handleEnterGetEntByCode (...arg) {
      this.handleGetEntInfo('byCode', ...arg)
    },
    handleEnterGetEntByCodeScc (...arg) {
      this.handleGetEntInfo('byCodeScc', ...arg)
    },
    handleEnterGetEntByName (...arg) {
      this.handleGetEntInfo('byName', ...arg)
    },

    // 处理回车事件
    handleEnterNext (fieldName, nextIndex, cb) {
      this['handle' + fieldName](fieldName, nextIndex, cb)
    },

    handleSave () {
      this.$refs.vcForm.validate((bool, obj) => {
        if (bool) {
          this.handleTempSave('N')
        } else {
          this.$message.error('无法保存,表头校验不通过！')
          console.log(obj)
        }
      })
    },
    // 暂存
    handleTempSave (status = 'S') {
      const data = {
        sasExpInfo: { ...this.formD, status },
        sasLicenseDocusList: this.sasLicenseDocusList,
        sasOtherPackList: this.sasOtherPackList,
      }
      const seqNo = this.queryD.seqNo
      const pushFn = seqNo ? api.updateSasExpInfo : api.addSasExpInfo
      if (seqNo) {
        data.sasExpInfo.oid = seqNo
      } else {
        data.sasContainerList = this.$refs.vcContainerInfo.getListD()
      }
      pushFn(data).then(res => {
        if (!seqNo) {
          this.$router.replace({
            path: this.$route.path,
            query: {
              ...this.$route.query,
              seqNo: res.data.oid,
            },
          })
        }
        this.$message.success('表头保存成功！')
        this.$router.push({
          path: '/entry/ExportService',
        }, (route) => {
          route.meta.isUseCache = true
        })
      })
    },
    // 暂存复制
    handleTempSaveForCopy () {
      objectFill(this.copyData.sasExpInfo, this.formD, { status: 'S' })
      this.copyData.sasLicenseDocusList = this.sasLicenseDocusList
      this.copyData.sasOtherPackList = this.sasOtherPackList
      this.copyData.sasContainerList = this.$refs.vcContainerInfo.getListD()
      api.addSasExpInfoAll(this.copyData).then(res => {
        this.$router.replace({
          path: '/entry/ExportServiceEdit',
          query: {
            ...this.$route.query,
            seqNo: res.data.oid,
          },
        })
      })
    },
    // 选择特殊事项
    handleChoosePromiseItmes (data, done) {
      this.formD.promiseItmes = data
      done()
      this.$refs.vcXEnterindexGroup.toIndex(410)
    },
    // 业务事项
    handleChooseType (data, done) {
      this.formD.type = data
      done()
      this.$refs.vcXEnterindexGroup.toIndex(420)
    },
    // 运输工具名称
    handleChooseTrafName (data, done) {
      this.formD.trafName = data.shippingBorderTransportMeans.id
      this.formD.voyNo = data.shippingBorderTransportMeans.exportJourneyID
      this.formD.shipName = data.shippingBorderTransportMeans.shipNameEn
      this.formD.shipNo = data.shippingBorderTransportMeans.id
      this.formD.exportAgent = data.exportAgent
      this.formD.carrierId = data.client
      this.formD.loadingDate = data.loadingDate
      this.formD.contaOwner = data.contaOwner
      done()
      this.$refs.vcXEnterindexGroup.toIndex(150)
    },
    // 查询
    handleSearch () {
      if (this.searchFormD.container && this.searchFormD.location) {
        api.queryBoxInformation(this.searchFormD).then(res => {
          const d = res.data
          let isFill = this.isCopy || !this.queryD.seqNo
          isFill = isFill || (!this.formD.trafName || !this.formD.voyNo)
          isFill = isFill || (d.trafName === this.formD.trafName && d.voyNo === this.formD.voyNo)
          if (isFill) {
            objectFill(this.formD, d)
            this.$refs.vcContainerInfo.addRow({
              containerId: d.container, // 集装箱号
              containerMd: '', // 集装箱规格
              containerSize: d.containerSize, // 集装箱尺寸
              containerWt: '', // 集装箱自重
              goodsContaWt: '', // 箱货重量
              goodsNo: '', // 商品项号
              lclCount: '', // 拼箱票数
              lclFlag: '', // 拼箱标识
            })
          } else {
            this.$message.error('请输入“运输工具名称”与“航次号”相同的集装箱号')
          }
        })
      } else if (this.searchFormD.location) {
        this.$message.error('集装箱号不能为空！')
      }
    },
    handleValidate (field, bool, msg) {
      if (!bool) {
        setTimeout(() => {
          this.$refs.vcForm.clearValidate(field)
          this.$refs.vcSearchForm.clearValidate(field)
        }, 2500)
      }
    },
    handleBack () {
      this.$router.push({
        path: '/entry/ExportService',
      }, (route) => {
        route.meta.isUseCache = true
      })
    },
    handlePrint (row) {
      this.$router.push({
        path: '/entry/ExportServicePrint',
        query: {
          ...this.$route.query,
          seqNo: row.seqNo,
          oid: row.oid,
        },
      })
    },
  },
  created () {
    loadDataSource(this.dataSourceKeys).then(res => {
      this.dataSource = res
      console.log(this.dataSource)
    })
    loadDataDictionary(this.dataDictionaryKeys).then(res => {
      this.dataDictionary = res
    })
  },
  mounted () {
    if (this.queryD.seqNo) {
      this.fetchData(this.queryD.seqNo)
    } else {
      this.fetchDefaultData()
    }
  },
  activated () {
    if (this.queryD.seqNo) {
      this.fetchData(this.queryD.seqNo)
    } else {
      this.fetchDefaultData()
    }
  }
}
</script>

<style lang="scss">
.ie-service-box {
  max-width: 1200px;
  margin: 20px auto;
}
</style>
