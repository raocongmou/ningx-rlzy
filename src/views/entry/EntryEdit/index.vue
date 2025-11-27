<template>
  <div class="entryBox" v-loading="elmLoading">
    <el-container style="background:white">
      <el-main style="padding-top: 5px">
        <div v-if="!hideAside" class="btn">
          <el-button @click="cancel" size="mini" plain>返回</el-button>
          <el-button @click="saveTable" type="primary" size="mini" :disabled="isReadonly">暂存</el-button>
          <action-buttons style="margin-left: 0.5em"
                          :seq-no="fromData.seqNo"
                          :ie-flag="fromData.ieFlag"
                          :oid="oid"
                          :entCode="fromData.tradeCode"
                          :chkStatus="fromData.chkStatus"
                          v-on="$listeners"
                          @setAiCheckFields="setAiCheckFields"
                          @ocrAutoFill="ocrAutoFill"
                          :isReadonly="isReadonly"
                          :isApprove="isApprove"></action-buttons>
          <el-button class="mx-2" type="" size="mini" plain
                     @click="certFlag=true" :disabled="eDocState">随附单据
          </el-button>
          <el-button type="" size="mini" plain
                     v-if="fromData.ieFlag === 'E'"
                     :loading="loadingGenerateEdocRealation"
                     @click="handleGenerateEdocRealation" :disabled="eDocState || sonData.length === 0">一键生成随附单据
          </el-button>
          <el-button type="" size="mini" plain
                     @click="toPackingList">箱单
          </el-button>
        </div>
        <div class="cont">
          <div class="main-table" v-loading="loading">
            <el-form class="x-form--grid no-border" :model="fromData" :rules="mainRules" ref="fromData"
                     :disabled="isReadonly"
                     size="xmin">
              <el-row>
                <el-col :span="8">
                  <el-form-item inline-message label="申报地海关" label-width="120px" prop="customMaster">
                    <el-autocomplete
                      class="no-mouse"
                      ref="customMaster"
                      @focus="onfocus(-1000, 'customMaster')" :mindex="-1000"
                      @blur="onblur('customMaster', fromData.customMaster)"
                      name="customMaster" v-model="fromData.customMaster"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="报关状态" label-width="120px" prop="chkStatus">
                    <el-input name="chkStatus" v-model="fromData.chkStatus" :disabled="true"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="统一编号" label-width="120px">
                    <el-input name="realSeqNo" v-model="fromData.realSeqNo" :disabled="true"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="预录入统一编号" label-width="120px">
                    <el-input name="seqNo" v-model="fromData.seqNo" :disabled="true"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="海关编号" label-width="120px">
                    <el-input name="entryId" v-model.trim="fromData.entryId" :disabled="true"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" :label="fromData.ieFlag==='E'?'出境关别':'进境关别'" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-990, 'iePort')" :mindex="-990"
                      @blur="onblur('iePort', fromData.iePort)"
                      name="iePort" v-model="fromData.iePort"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="备案号" label-width="120px" ref="manualNo" prop="manualNo">
                    <el-input @focus="onfocus(-980, 'manualNo')" :mindex="-980"
                              clearable
                              @blur="clearRes('manualNo')"
                              :disabled="(fromData.tradeMode.length>0 && '0110,2600,3010,3339'.indexOf(catchId('tradeMode')) !== -1)"
                              name="manualNo" v-model="fromData.manualNo" maxlength="12"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="合同协议号" label-width="120px">
                    <el-input
                      clearable
                      @focus="onfocus(-970, 'contrNo')" :mindex="-970"
                      name="contrNo" v-model="fromData.contrNo" maxlength="20"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    class="error-toleft"
                    :label="fromData.ieFlag==='E'?'出口日期':'进口日期'"
                    label-width="120px"
                    ref="ieDate">
                    <el-date-picker
                      :editable="false"
                      value-format="yyyy-MM-dd"
                      @focus="onfocus(-960, 'ieDate')"
                      :mindex="-960"
                      @change="changeDate('tradeCodeSccInput')"
                      name="ieDate" v-model="fromData.ieDate"
                      type="date"
                      placeholder="选择日期">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="申报日期" label-width="120px">
                    <!-- <el-input v-model="fromData.dclTime" :disabled="true"></el-input> -->
                    <el-date-picker
                      value-format="yyyy-MM-dd"
                      name="dclTime" v-model="fromData.dclTime"
                      type="date"
                      placeholder="选择日期">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <!-- add -->
                <el-col :span="8">
                  <el-form-item label="境内收发货人" label-width="120px" prop="tradeCodeScc" ref="tradeCodeScc">
                    <el-input
                      ref="tradeCodeSccInput"
                      @focus="onfocus(-950, 'tradeCodeScc')"
                      @blur="clearRes('tradeCodeScc')"
                      :mindex="-950"
                      name="tradeCodeScc" v-model.trim="fromData.tradeCodeScc"
                      placeholder="18位社会信用代码"
                      class="no-mouse"
                      maxlength="18"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="tradeCode" prop="tradeCode">
                    <el-input
                      clearable
                      maxlength="10"
                      name="tradeCode" v-model.trim="fromData.tradeCode"
                      placeholder="企业海关代码" class="no-mouse"
                      @blur="clearRes('tradeCode')"
                      @focus="onfocus(-948, 'tradeCode')" :mindex="-948"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="inInspCode" prop="inInspCode">
                    <el-input
                      clearable
                      maxlength="10"
                      name="inInspCode" v-model.trim="fromData.inInspCode"
                      placeholder="10位检验检疫编码" class="no-mouse"
                      @blur="clearRes('inInspCode')"
                      @focus="onfocus(-947, 'inInspCode')" :mindex="-947"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item>
                    <el-input
                      @focus="onfocus(-946, 'tradeName')"
                      :mindex="-946"
                      name="tradeName" v-model="fromData.tradeName"
                      placeholder="企业名称(中文)"
                      class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <!-- 出口 -->
                  <el-form-item label="境外收发货人" label-width="120px" v-if="fromData.ieFlag==='E'">
                    <el-input
                      name="overseasConsigneeCode" v-model="fromData.overseasConsigneeCode"
                      @focus="onfocus(-944, 'overseasConsigneeCode')"
                      :mindex="-944"
                      placeholder="境外收发货人代码"
                      class="no-mouse"></el-input>
                  </el-form-item>
                  <!-- 进口 -->
                  <el-form-item label="境外收发货人" label-width="120px" v-else>
                    <el-input
                      name="overseasConsignorCode" v-model="fromData.overseasConsignorCode"
                      @focus="onfocus(-944, 'overseasConsignorCode')"
                      :mindex="-944"
                      placeholder="境外收发货人代码"
                      class="no-mouse"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item v-if="fromData.ieFlag==='E'">
                    <el-input name="overseasConsigneeEname" v-model="fromData.overseasConsigneeEname"
                              @focus="onfocus(-942, 'overseasConsigneeEname')"
                              :mindex="-942"
                              placeholder="企业名称(外文)"
                              class="no-mouse">
                    </el-input>
                  </el-form-item>
                  <el-form-item v-else>
                    <el-input name="overseasConsignorEname" v-model="fromData.overseasConsignorEname"
                              @focus="onfocus(-942, 'overseasConsignorEname')"
                              :mindex="-942"
                              placeholder="企业名称(外文)"
                              class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    :label="fromData.ieFlag==='E'?'生产销售单位':'消费使用单位'"
                    label-width="120px"
                    prop="ownerCodeScc"
                    ref="ownerCodeScc">
                    <el-input
                      @focus="onfocus(-940, 'ownerCodeScc')"
                      @blur="clearRes('ownerCodeScc')"
                      :mindex="-940"
                      name="ownerCodeScc" v-model.trim="fromData.ownerCodeScc"
                      maxlength="18"
                      placeholder="18位社会信用代码"
                      class="no-mouse"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="ownerCode" prop="ownerCode">
                    <el-input name="ownerCode" v-model.trim="fromData.ownerCode"
                              clearable
                              maxlength="10"
                              @focus="onfocus(-938, 'ownerCode')" :mindex="-938"
                              @blur="clearRes('ownerCode')"
                              placeholder="企业海关代码" class="no-mouse"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="outInspCode" prop="outInspCode">
                    <el-input
                      clearable
                      maxlength="10"
                      name="outInspCode" v-model.trim="fromData.outInspCode"
                      placeholder="10位检验检疫编码" class="no-mouse"
                      @blur="clearRes('outInspCode')"
                      @focus="onfocus(-937, 'outInspCode')" :mindex="-937"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item>
                    <el-input
                      @focus="onfocus(-936, 'ownerName')"
                      :mindex="-936"
                      name="ownerName" v-model="fromData.ownerName"
                      placeholder="企业名称(中文)"
                      class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="申报单位" label-width="120px" prop="agentCodeScc" ref="agentCodeScc">
                    <el-input
                      @focus="onfocus(-930, 'agentCodeScc')"
                      @blur="clearRes('agentCodeScc')"
                      :mindex="-930"
                      name="agentCodeScc" v-model.trim="fromData.agentCodeScc"
                      placeholder="18位社会信用代码"
                      maxlength="18"
                      class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="agentCode" prop="agentCode">
                    <el-input
                      name="agentCode" v-model.trim="fromData.agentCode"
                      clearable
                      maxlength="10"
                      @focus="onfocus(-926, 'agentCode')"
                      :mindex="-926"
                      @blur="clearRes('agentCode')"
                      placeholder="企业海关代码"
                      class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item ref="unitInspCode" prop="unitInspCode">
                    <el-input
                      clearable
                      maxlength="10"
                      name="unitInspCode" v-model.trim="fromData.unitInspCode"
                      placeholder="10位检验检疫编码" class="no-mouse"
                      @blur="clearRes('unitInspCode')"
                      @focus="onfocus(-924, 'unitInspCode')" :mindex="-924"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item>
                    <el-input
                      @focus="onfocus(-922, 'agentName')"
                      :mindex="-922"
                      name="agentName" v-model="fromData.agentName"
                      placeholder="企业名称(中文)"
                      class="no-mouse">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="运输方式" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-920, 'trafMode')" :mindex="-920"
                      @blur="onblur('trafMode', fromData.trafMode)"
                      name="trafMode" v-model="fromData.trafMode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="运输工具名称" label-width="120px">
                    <el-input
                      clearable
                      :disabled="hasDisabled('trafName')"
                      @focus="onfocus(-910, 'trafName')" :mindex="-910"
                      name="trafName" v-model="fromData.trafName"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="航次号" label-width="120px">
                    <el-input
                      clearable
                      @focus="onfocus(-900, 'voyNo')" :mindex="-900"
                      v-model="fromData.entryFreeTxt.voyNo"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="提运单号" label-width="120px">
                    <el-input
                      clearable
                      @focus="onfocus(-890, 'billNo')" :mindex="-890"
                      name="billNo" v-model="fromData.billNo"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="监管方式" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-880, 'tradeMode')" :mindex="-880"
                      @blur="onblur('tradeMode', fromData.tradeMode)"
                      name="tradeMode" v-model="fromData.tradeMode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="征免性质" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-870, 'cutMode')" :mindex="-870"
                      @blur="onblur('cutMode', fromData.cutMode)"
                      name="cutMode" v-model="fromData.cutMode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="许可证号" ref="licenseNo" prop="licenseNo" label-width="120px">
                    <el-input name="licenseNo" v-model="fromData.licenseNo"
                              :title="fromData.licenseNo"
                              clearable
                              maxlength="20"
                              @focus="onfocus(-850, 'licenseNo')" :mindex="-850"
                              @blur="clearRes('licenseNo')"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" :label="fromData.ieFlag==='E'?'运抵国（地区）':'启运国（地区）'" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-840, 'tradeCountry')" :mindex="-840"
                      @blur="onblur('tradeCountry', fromData.tradeCountry)"
                      name="tradeCountry" v-model="fromData.tradeCountry"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">
                          <span class="float-right" style="color: #999">{{ item.num }}</span>
                          <span style="display: block; margin-right: 3em">{{ item.id }}-{{ item.value }}</span>
                        </div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" :label="fromData.ieFlag==='E'?'指运港':'经停港'" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-830, 'distinatePort')" :mindex="-830"
                      @blur="onblur('distinatePort', fromData.distinatePort)"
                      name="distinatePort" v-model="fromData.distinatePort"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="成交方式" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-810, 'transMode')" :mindex="-810"
                      @blur="onblur('transMode', fromData.transMode)"
                      name="transMode" v-model="fromData.transMode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-col style="width:120px">
                    <el-form-item label="运费" label-width="120px">
                    </el-form-item>
                  </el-col>
                  <el-row style="margin-left:120px">
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-800, 'feeMark')" :mindex="-800"
                          @blur="onblur('feeMark', fromData.feeMark)"
                          name="feeMark" v-model="fromData.feeMark"
                          :disabled="feeDisabled"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item class="no-mouse" ref="feeRate" prop="feeRate">
                        <el-input
                          name="feeRate" v-model="fromData.feeRate"
                          @focus="onfocus(-790, 'feeRate')" :mindex="-790"
                          @blur="resetValue(fromData,'feeRate',/[^\d^\.]+/g,'');clearRes('feeRate')"
                          @keyup.native="resetValue(fromData,'feeRate',/[^\d^\.]+/g,'')"
                          :disabled="feeDisabled"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-780, 'feeCurr')" :mindex="-780"
                          @blur="onblur('feeCurr', fromData.feeCurr)"
                          name="feeCurr" v-model="fromData.feeCurr"
                          :disabled="feeDisabled || feeMon == 1 ? true:  false"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
                <el-col :span="8">
                  <el-col style="width:120px">
                    <el-form-item label="保险费" label-width="120px"></el-form-item>
                  </el-col>
                  <el-row style="margin-left:120px">
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-770, 'insurMark')" :mindex="-770"
                          @blur="onblur('insurMark', fromData.insurMark)"
                          name="insurMark" v-model="fromData.insurMark"
                          :disabled="insurDisabled"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item class="no-mouse" ref="insurRate" prop="insurRate">
                        <el-input
                          name="insurRate" v-model="fromData.insurRate"
                          @focus="onfocus(-760, 'insurRate')" :mindex="-760"
                          @blur="resetValue(fromData,'insurRate',/[^\d^\.]+/g,'');clearRes('insurRate')"
                          @keyup.native="resetValue(fromData,'insurRate',/[^\d^\.]+/g,'')"
                          :disabled="insurDisabled"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-750, 'insurCurr')" :mindex="-750"
                          @blur="onblur('insurCurr', fromData.insurCurr)"
                          name="insurCurr" v-model="fromData.insurCurr"
                          :disabled="insurDisabled || proMon == 1 ? true:  false"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
                <el-col :span="8">
                  <el-col style="width:120px">
                    <el-form-item label="杂费" label-width="120px"></el-form-item>
                  </el-col>
                  <el-row style="margin-left:120px">
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-740, 'otherMark')" :mindex="-740"
                          @blur="onblur('otherMark', fromData.otherMark)"
                          name="otherMark" v-model="fromData.otherMark"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item class="no-mouse" ref="otherRate" prop="otherRate">
                        <el-input
                          name="otherRate" v-model="fromData.otherRate"
                          @focus="onfocus(-730, 'otherRate')" :mindex="-730"
                          @blur="resetValue(fromData,'otherRate',/[^\d^\.]+/g);clearRes('otherRate')"
                          @keyup.native="resetValue(fromData,'otherRate',/[^\d^\.]+/g)"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item>
                        <el-autocomplete
                          class="no-mouse"
                          @focus="onfocus(-720, 'otherCurr')" :mindex="-720"
                          @blur="onblur('otherCurr', fromData.otherCurr)"
                          name="otherCurr" v-model="fromData.otherCurr"
                          :disabled="otherMon == 1 ? true:  false"
                          @select="handleSelect"
                          highlight-first-item
                          :fetch-suggestions="querySearch"
                        >
                          <template slot-scope="{ item }">
                            <div class="name">{{ item.id }}-{{ item.value }}</div>
                          </template>
                        </el-autocomplete>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="件数" label-width="120px">
                    <el-input
                      clearable
                      @focus="onfocus(-700, 'packNo')" :mindex="-700"
                      @blur="resetValue(fromData,'packNo')"
                      @keyup.native="resetValue(fromData,'packNo')"
                      maxlength="9"
                      name="packNo" v-model="fromData.packNo">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="包装种类" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-690, 'wrapType')" :mindex="-690"
                      @blur="onblur('wrapType', fromData.wrapType)"
                      name="wrapType" v-model="fromData.wrapType"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                      style="width:100%"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8" class="pg-button-box with-r-border">
                  <el-button class="btn-block" type="primary" @click="packOpenFlag=true">其他包装</el-button>
                </el-col>
                <el-dialog title="编辑其他包装信息" width="720px" :visible.sync="packOpenFlag" @open="openDialog('otherPacks')">
                  <el-table
                    size="mini"
                    ref="otherpacks"
                    :data="otherPackingType"
                    height="400px"
                    highlight-current-row
                    @selection-change="selOtherPacking"
                    border>
                    <el-table-column
                      type="selection"
                      width="55">
                    </el-table-column>
                    <el-table-column
                      type=index
                      label="序号"
                      :index="1"
                      width="50">
                    </el-table-column>
                    <el-table-column
                      prop="id"
                      label="包装材料种类代码"
                      width="160">
                    </el-table-column>
                    <el-table-column
                      prop="text"
                      label="包装材料种类名称"
                      show-overflow-tooltip>
                    </el-table-column>
                  </el-table>
                  <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveOtherPacking">保存</el-button>
                </span>
                </el-dialog>
                <el-col :span="8">
                  <el-form-item label="毛重（KG）" label-width="120px" ref="grossWet" prop="grossWet">
                    <el-input
                      @focus="onfocus(-680, 'grossWet')" :mindex="-680"
                      @blur="resetValue(fromData,'grossWet',/[^\d^\.]+/g); clearRes('grossWet')"
                      @keyup.native="resetValue(fromData,'grossWet',/[^\d^\.]+/g)"
                      name="grossWet" v-model="fromData.grossWet">
                      <el-tooltip v-if="AiCheckMsg.grossWet" slot="suffix" effect="light" placement="top">
                        <div class="check-tooltip" slot="content">{{ AiCheckMsg.grossWet }}</div>
                        <i class="el-icon-question check-tip"></i>
                      </el-tooltip>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="净重（KG）" label-width="120px" ref="netWt" prop="netWt">
                    <el-input
                      @focus="onfocus(-670, 'netWt')" :mindex="-670"
                      @blur="resetValue(fromData,'netWt',/[^\d^\.]+/g);clearRes('netWt')"
                      @keyup.native="resetValue(fromData,'netWt',/[^\d^\.]+/g)"
                      name="netWt" v-model="fromData.netWt">
                      <el-tooltip v-if="AiCheckMsg.netWt" slot="suffix" effect="light" placement="top">
                        <div slot="content">{{ AiCheckMsg.netWt }}</div>
                        <i class="el-icon-question check-tip"></i>
                      </el-tooltip>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item class="no-mouse" label="贸易国别（地区）" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-660, 'tradeAreaCode')" :mindex="-660"
                      @blur="onblur('tradeAreaCode', fromData.tradeAreaCode)"
                      name="tradeAreaCode" v-model="fromData.tradeAreaCode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">
                          <span class="float-right" style="color: #999">{{ item.num }}</span>
                          <span style="display: block; margin-right: 3em">{{ item.id }}-{{ item.value }}</span>
                        </div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="集装箱数" label-width="120px">
                    <el-input name="containerNo" v-model="fromData.containerNo" :disabled="true" placeholder=""
                              class="no-mouse"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="随附单证" label-width="120px">
                    <el-input name="acmpForm" v-model="fromData.acmpForm" :disabled="true" placeholder=""
                              class="no-mouse"></el-input>
                  </el-form-item>
                </el-col>
                <!--  <el-col :span="8">
                   <el-form-item label="料件成品标志" label-width="120px">
                     <el-input name="mtpckEndprdMarkcd" v-model="fromData.mtpckEndprdMarkcd" :disabled="true" placeholder="" class="no-mouse" ></el-input>
                   </el-form-item>

                 </el-col> -->
                <el-col :span="8">
                  <el-form-item :label="fromData.ieFlag==='E'?'离境口岸':'入境口岸'" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-620, 'entyPortCode')" :mindex="-620"
                      @blur="onblur('entyPortCode', fromData.entyPortCode)"
                      name="entyPortCode" v-model="fromData.entyPortCode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="货物存放点" label-width="120px">
                    <el-input
                      clearable
                      @focus="onfocus(-610, 'goodsPlace')" :mindex="-610"
                      name="goodsPlace" v-model="fromData.goodsPlace"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item :label="fromData.ieFlag === 'E'?'':'启运港'" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-600, 'despPortCode')" :mindex="-600"
                      @blur="onblur('despPortCode', fromData.despPortCode )"
                      name="despPortCode" v-model="fromData.despPortCode"
                      @select="handleSelect"
                      :disabled="fromData.ieFlag === 'E'"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch"
                    >
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-dialog
                  width="660px"
                  title="其他事项确认"
                  @open="focusInputInOpen('pItimes1')"
                  :visible.sync="otherMatterFlag">
                  <div class="altBox">
                    <el-row class="altMain">
                      <el-col :span="24">
                        <el-form-item label="特殊关系确认" label-width="245px">
                          <el-autocomplete
                            ref="pItimes1"
                            style="width:100%"
                            id="pItimes1"
                            @focus="onfocus(-598, 'pItimes1')" :mindex="-598"
                            @blur="onblur('pItimes1', fromData.pItimes1)"
                            name="pItimes1" v-model="fromData.pItimes1"
                            @select="handleSelect"
                            clearable
                            highlight-first-item
                            :fetch-suggestions="querySearch">
                            <template slot-scope="{ item }">
                              <div class="name">{{ item.id }}-{{ item.value }}</div>
                            </template>
                          </el-autocomplete>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item label="价格影响确认" label-width="245px">
                          <el-autocomplete
                            style="width:100%"
                            @focus="onfocus(-596, 'pItimes2')" :mindex="-596"
                            @blur="onblur('pItimes2', fromData.pItimes2)"
                            name="pItimes2" v-model="fromData.pItimes2"
                            @select="handleSelect"
                            :disabled="ecThing == 0 && fromData.pItimes1.length>0 ?true:false"
                            clearable
                            highlight-first-item
                            :fetch-suggestions="querySearch"
                          >
                            <template slot-scope="{ item }">
                              <div class="name">{{ item.id }}-{{ item.value }}</div>
                            </template>
                          </el-autocomplete>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item label="与货物有关的特许权使用费支付确认" label-width="245px">
                          <el-autocomplete
                            style="width:100%"
                            @focus="onfocus(-594, 'pItimes3')" :mindex="-594"
                            @blur="onblur('pItimes3', fromData.pItimes3)"
                            name="pItimes3" v-model="fromData.pItimes3"
                            @select="handleSelect"
                            clearable
                            highlight-first-item
                            :fetch-suggestions="querySearch">
                            <template slot-scope="{ item }">
                              <div class="name">{{ item.id }}-{{ item.value }}</div>
                            </template>
                          </el-autocomplete>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row style="text-align:right">
                      <el-button type="primary"
                                 style="margin-top:20px;"
                                 @click="otherMatterFlag = false; saveTable()">确认
                      </el-button>
                    </el-row>
                  </div>
                </el-dialog>
                <el-col :span="8">
                  <el-form-item label="报关单类型" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-590, 'entryType')" :mindex="-590"
                      @blur="onblur('entryType', fromData.entryType)"
                      name="entryType" v-model="fromData.entryType"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="备案清单类型" label-width="120px">
                    <el-autocomplete
                      class="no-mouse"
                      @focus="onfocus(-586, 'billType')" :mindex="-586"
                      @blur="onblur('billType', fromData.billType)"
                      name="billType" v-model="fromData.billType"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <div class="pg-button-box">
                    <el-button class="btn-block" type="primary" @click="otherMatterFlag=true">其他事项确定</el-button>
                  </div>
                </el-col>
                <el-col :span="8" class="with-btn-box">
                  <el-form-item label="备注" label-width="120px">
                    <el-input @focus="onfocus(-580, 'noteS')" name="noteS" v-model="fromData.noteS"
                              :mindex="-580"></el-input>
                  </el-form-item>
                  <el-button type="primary" icon="el-icon-more" circle @click="openNoteS"></el-button>
                </el-col>
                <el-dialog title="备注" :visible.sync="noteSFlag" width="500px">
                  <el-form-item>
                    <el-input
                      type="textarea"
                      :rows="6"
                      placeholder="请输入内容"
                      v-model="noteTextArea">
                    </el-input>
                  </el-form-item>
                  <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveNoteS">保存</el-button>
                </span>
                </el-dialog>
                <el-col :span="8" class="with-btn-box with-2-btn-box">
                  <el-form-item label="标记唛码" label-width="120px">
                    <el-input
                      name="markNo" v-model="fromData.markNo"
                      @focus="onfocus(-570, 'markNo')" :mindex="-570"
                    ></el-input>
                  </el-form-item>
                  <el-button type="primary" icon="el-icon-more" circle @click="openMarkNo"
                             style="right:22px"></el-button>
                  <el-button type="primary" icon="el-icon-upload2" circle @click="openMarkNoUpdate"></el-button>
                </el-col>
                <el-dialog title="标记唛码" :visible.sync="markNoFlag" width="500px">
                  <el-form-item>
                    <el-input
                      type="textarea"
                      :rows="6"
                      placeholder="请输入内容"
                      v-model="markNoTextArea">
                    </el-input>
                  </el-form-item>
                  <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveMarkNo">保存</el-button>
                </span>
                </el-dialog>
                <el-dialog title="编辑标记及号码附件信息" :visible.sync="markNoUpdateFlag" width="500px">
                  <el-row class="pg-form-box">
                    <el-form-item label="附件名称" label-width="120px">
                      <el-input :value="markNoFile.attachName"></el-input>
                    </el-form-item>
                  </el-row>
                  <el-alert
                    title="只可上传后缀名为JPG、GIF、PNG、BMP的文件,且大小不能超过1M"
                    style="margin:10px 0"
                    :closable="false"
                    type="error">
                  </el-alert>
                  <div class="btn">
                    <el-button type="" plain @click="viewMarkNoAtt" icon="el-icon-view">预览</el-button>
                    <el-upload
                      :action="uploadAction"
                      :headers="upLoadHeaders"
                      :data="{saveDir: 'markLob'}"
                      style="display:inline-block"
                      :show-file-list="false"
                      :on-remove="markNoSuccessRemove"
                      :on-success="markNoSuccessUpload"
                      :before-upload="beMarkNoUpload"
                      accept="image/gif,image/jpeg,image/png,image/bmp">
                      <el-button type="" plain icon="el-icon-upload2">上传</el-button>
                    </el-upload>
                    <el-button type="" plain icon="el-icon-download">
                      <a v-if="downMarkNo">下载</a>
                      <a :href="filesApi + '/' + markNoFile.attachment" download="img" v-else>下载</a>
                    </el-button>
                    <el-button type="" plain @click="deleteMarkNoAtt" icon="el-icon-delete">删除</el-button>
                  </div>
                  <el-dialog title="查看图片" :visible.sync="viewImgFlag" append-to-body width="800px">
                    <img v-if="!downMarkNo" class="markno-img" :src="filesApi + '/' + markNoFile.attachment">
                  </el-dialog>
                </el-dialog>
                <el-col :span="8">
                  <div class="pg-button-box">
                    <el-button class="btn-block" type="primary" @click="bussniessMatterFlag=true">业务事项</el-button>
                  </div>
                </el-col>
                <el-dialog title="业务事项" :visible.sync="bussniessMatterFlag" @open="openDialog('bussniessMatter')">
                  <div>
                    <el-checkbox-group v-model="bussniessMatter">
                      <el-checkbox label="SW">税单无纸化</el-checkbox>
                      <el-checkbox label="ZB">自主报税</el-checkbox>
                      <el-checkbox v-if="fromData.ieFlag==='E'" label="SZ">水运中转</el-checkbox>
                      <el-checkbox label="Z" :disabled="catchId('entryType') !== 'M'">自报自缴</el-checkbox>
                      <el-checkbox label="YS" :disabled="catchId('entryType') !== 'M'">担保验放</el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveBussniessMatter">保存</el-button>
                </span>
                </el-dialog>
                <!-- 审阅 -->
                <el-col :span="8">
                  <el-form-item label="审阅状态" label-width="120px" prop="approveType">
                    <x-filter-select name="approveType" v-model="fromData.approveType" disabled
                                     :list="optionDictionary.DOC_HEAD_CHECK_TYPE"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="审阅人" label-width="120px" prop="approvePer">
                    <el-input name="approvePer" v-model.trim="fromData.approvePer" maxlength="25" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="审阅时间" label-width="120px">
                    <el-date-picker name="approveTime" v-model="fromData.approveTime"
                                    value-format="yyyy-MM-dd HH:mm:ss" type="datetime" disabled>
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="审阅原因" label-width="120px" prop="approveNote">
                    <el-input name="approveNote" v-model.trim="fromData.approveNote" maxlength="500" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24" class="pg-button-box with-r-border">
                  <!-- <el-button type="primary" icon="el-icon-d-arrow-right" :disabled="false" @click="toggleIns"></el-button>-->
                  <label class="el-button el-button--primary el-button--medium" @click="toggleIns">
                    <i class="el-icon-d-arrow-right"></i>
                  </label>
                </el-col>
                <!-- 报检面板 -->
                <template v-if="showIns">
                  <el-col :span="8">
                    <el-form-item inline-message label="检验检疫受理机关" label-width="140px">
                      <el-autocomplete
                        @focus="onfocus(-560, 'orgCode')" :mindex="-560"
                        @blur="onblur('orgCode', fromData.orgCode)"
                        name="orgCode" v-model="fromData.orgCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item inline-message label="企业资质" label-width="140px">
                      <el-row>
                        <el-col :span="8">
                          <el-form-item>
                            <el-input
                              :disabled="true"
                              :value="companyEnterprise"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item>
                            <el-input
                              :disabled="true"
                              :value="companyCategory"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <div class="pg-button-box with-btn-fullbox">
                            <el-button type="primary" icon="el-icon-arrow-left" size="medium" circle
                                       @click="toggleEntryCount(1)"></el-button>
                            <el-button type="primary" icon="el-icon-arrow-right" size="medium" circle
                                       @click="toggleEntryCount(0)"></el-button>
                            <el-button type="primary" icon="el-icon-more" size="medium" circle
                                       @click="companyEntryFlag=true"
                                       style="right:22px"></el-button>
                          </div>
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-dialog
                    title="编辑企业资质信息"
                    :visible.sync="companyEntryFlag"
                    @open="focusInputInOpen('entQualifTypeCode')">
                    <div v-loading="loading5">
                      <el-row class="pg-form-box">
                        <el-col :span="12">
                          <el-form-item inline-message label="企业资质类别" label-width="140px">
                            <el-autocomplete
                              ref="entQualifTypeCode"
                              @focus="onfocus(-559, 'entQualifTypeCode')" :mindex="-559"
                              @blur="onblur('entQualifTypeCode', fromData.entQualifTypeCode)"
                              name="entQualifTypeCode" v-model="fromData.entQualifTypeCode"
                              @select="handleSelect"
                              width="700px"
                              clearable
                              highlight-first-item
                              :fetch-suggestions="querySearch">
                              <template slot-scope="{ item }">
                                <div class="name">{{ item.id }}-{{ item.value }}</div>
                              </template>
                            </el-autocomplete>
                          </el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item inline-message label="企业资质编号" label-width="140px">
                            <el-input
                              ref="entQualifNo"
                              @focus="onfocus(-557, 'entQualifNo')" :mindex="-557"
                              name="entQualifNo" v-model="fromData.entQualifNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <div class="contr-btn">
                        <el-button @click="addEntryCopList" type="primary" plain>新增</el-button>
                        <el-button @click="saveEntryCopList" type="primary" plain>保存</el-button>
                        <el-button @click="deleteEntryCopList" type="primary" plain>删除</el-button>
                      </div>
                      <el-table
                        border
                        size="mini"
                        height="400px"
                        ref="entryCopTable"
                        highlight-current-row
                        :data="entryCopList"
                        :row-class-name="tableRowClassName"
                        @row-click="selectEntryCopRow"
                        @selection-change="val => selectEntryCopList=val">
                        <el-table-column
                          type="selection"
                          width="55">
                        </el-table-column>
                        <el-table-column
                          type=index
                          label="序号"
                          :index="1"
                          width="50">
                        </el-table-column>
                        <el-table-column
                          prop="entQualifTypeCode"
                          label="企业资质类别代码"
                          width="150">
                        </el-table-column>
                        <el-table-column
                          prop="entQualifTypeName"
                          label="企业资质类别名称"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="entQualifNo"
                          label="企业资质编号"
                          width="150"
                          show-overflow-tooltip>
                        </el-table-column>
                      </el-table>
                    </div>
                  </el-dialog>
                  <el-col :span="8">
                    <el-form-item inline-message label="领证机关" label-width="140px">
                      <el-autocomplete
                        @focus="onfocus(-550, 'vsaOrgCode')" :mindex="-550"
                        @blur="onblur('vsaOrgCode', fromData.vsaOrgCode)"
                        name="vsaOrgCode" v-model="fromData.vsaOrgCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item inline-message label="口岸检验检疫机关" label-width="140px">
                      <el-autocomplete
                        style="width:100%"
                        @focus="onfocus(-540, 'inspOrgCode')" :mindex="-540"
                        @blur="onblur('inspOrgCode', fromData.inspOrgCode)"
                        name="inspOrgCode" v-model="fromData.inspOrgCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item inline-message label="启运日期" label-width="140px">
                      <el-date-picker
                        :editable="false"
                        value-format="yyyyMMdd"
                        @focus="onfocus(-530, 'despDate')" :mindex="-530"
                        @change="changeDate('bLNo')"
                        name="despDate" v-model="fromData.despDate"
                        type="date"
                        placeholder="选择日期">
                      </el-date-picker>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item inline-message label="B/L号" label-width="140px">
                      <el-input
                        clearable
                        ref="bLNo"
                        name="bLNo" v-model="fromData.bLNo"
                        @focus="onfocus(-520, 'bLNo')" :mindex="-520"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item inline-message label="目的地检验检疫机关" label-width="140px">
                      <el-autocomplete
                        style="width:100%"
                        @focus="onfocus(-510, 'purpOrgCode')" :mindex="-510"
                        @blur="onblur('purpOrgCode', fromData.purpOrgCode)"
                        name="purpOrgCode" v-model="fromData.purpOrgCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item inline-message label="关联号码及理由" label-width="140px">
                      <el-row>
                        <el-col :span="8">
                          <el-input
                            clearable
                            name="correlationNo" v-model="fromData.correlationNo"
                            @focus="onfocus(-500, 'correlationNo')" :mindex="-500"
                          ></el-input>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item>
                            <el-autocomplete
                              style="width:100%"
                              @focus="onfocus(-490, 'correlationReasonFlag')" :mindex="-490"
                              @blur="onblur('correlationReasonFlag', fromData.correlationReasonFlag)"
                              name="correlationReasonFlag" v-model="fromData.correlationReasonFlag"
                              @select="handleSelect"
                              clearable
                              highlight-first-item
                              :fetch-suggestions="querySearch"
                            >
                              <template slot-scope="{ item }">
                                <div class="name">{{ item.id }}-{{ item.value }}</div>
                              </template>
                            </el-autocomplete>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <div class="pg-button-box with-r-border">
                            <el-button class="btn-block" type="primary" size="medium" @click="userFlag=true">使用人
                            </el-button>
                          </div>
                        </el-col>
                        <el-dialog title="使用人" :visible.sync="userFlag" @open="focusInputInOpen('contacts')">
                          <div v-loading="loading6">
                            <el-row class="pg-form-box">
                              <el-col :span="12">
                                <el-form-item inline-message label="使用单位联系人" label-width="160px">
                                  <el-input
                                    ref="contacts"
                                    @focus="onfocus(-488, 'contacts')" :mindex="-488"
                                    v-model="contacts">
                                  </el-input>
                                </el-form-item>
                              </el-col>
                              <el-col :span="12">
                                <el-form-item inline-message label="使用单位联系电话" label-width="160px">
                                  <el-input
                                    ref="contactsPhone"
                                    @focus="onfocus(-486, 'contactsPhone')" :mindex="-486"
                                    v-model="contactsPhone">
                                  </el-input>
                                </el-form-item>
                              </el-col>
                            </el-row>
                            <div class="contr-btn" style="margin: 5px 0">
                              <el-button @click="addContacts" type="primary" size="medium" plain>新增</el-button>
                              <el-button @click="saveContacts" type="primary" size="medium" plain>保存</el-button>
                              <el-button @click="deleteContacts" type="primary" size="medium" plain>删除</el-button>
                            </div>
                            <el-table
                              size="mini"
                              ref="contactTable"
                              height="400px"
                              highlight-current-row
                              :data="contactsList"
                              :row-class-name="tableRowClassName"
                              @row-click="selectContactRow"
                              @selection-change="val => selectContactsArr = val"
                              border>
                              <el-table-column
                                type="selection"
                                width="55">
                              </el-table-column>
                              <el-table-column
                                type=index
                                label="序号"
                                :index="1"
                                width="50">
                              </el-table-column>
                              <el-table-column
                                prop="useOrgPersonCode"
                                label="使用单位联系人"
                                width="200">
                              </el-table-column>
                              <el-table-column
                                prop="useOrgPersonTel"
                                label="使用单位联系电话"
                                show-overflow-tooltip>
                              </el-table-column>
                            </el-table>
                          </div>
                        </el-dialog>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item inline-message label="原箱运输" label-width="140px">
                      <el-autocomplete
                        @focus="onfocus(-480, 'origBoxFlag')" :mindex="-480"
                        @blur="onblur('origBoxFlag', fromData.origBoxFlag)"
                        name="origBoxFlag" v-model="fromData.origBoxFlag"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="with-btn-box">
                    <el-form-item inline-message label="特殊业务标识" label-width="140px">
                      <el-input :disabled="true" v-model="specDeclFlagText">
                      </el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle @click="specilBussniessFlag=true"></el-button>
                  </el-col>
                  <el-dialog
                    :visible.sync="specilBussniessFlag"
                    title="特殊业务标识"
                    @open="openDialog('specilBussniess')">
                    <div>
                      <el-checkbox-group v-model="specilBussniess">
                        <template v-for="item in backData.specialbussData">
                          <el-checkbox :label="item.id" :key="item.id">{{ item.text }}</el-checkbox>
                        </template>
                      </el-checkbox-group>
                    </div>
                    <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveSpecilBussniess">保存</el-button>
                </span>
                  </el-dialog>
                  <el-col :span="8">
                    <el-form-item inline-message label="所需单证" label-width="140px">
                      <el-input :disabled="true" name="declareKeyText" v-model="fromData.declareKeyText">
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <div class="pg-button-box">
                      <el-button class="btn-block" type="primary" @click="declareKeyFlag=true">检验检疫签证申报要素</el-button>
                    </div>
                  </el-col>
                  <el-dialog title="检验检疫签证申报要素" width="600px" :visible.sync="declareKeyFlag" @open="getAppEntry()">
                    <el-table
                      size="small"
                      ref="certBillTable"
                      :data="certBillName"
                      height="300px"
                      row-class-name="appColumn-class"
                      @select="selectAppEntryList"
                      @select-all="selectAppEntryList"
                      highlight-current-row
                      border>
                      <el-table-column
                        type="selection"
                        width="55">
                      </el-table-column>
                      <el-table-column
                        type=index
                        label="序号"
                        :index="1"
                        width="50">
                      </el-table-column>
                      <el-table-column
                        prop="id"
                        label="证书代码"
                        width="80">
                      </el-table-column>
                      <el-table-column
                        prop="text"
                        label="证书名称"
                        show-overflow-tooltip>
                      </el-table-column>
                      <el-table-column
                        label="正本数量"
                        width="80"
                        show-overflow-tooltip>
                        <template slot-scope="scope">
                          <el-input
                            size="small"
                            @keyup.native="resetValue(scope.row,'applOri',/\D|^0/g)"
                            @blur="resetValue(scope.row,'applOri',/\D|^0/g)"
                            v-model="scope.row.applOri"
                          ></el-input>
                        </template>
                      </el-table-column>
                      <el-table-column
                        label="副本数量"
                        width="80"
                        show-overflow-tooltip>
                        <template slot-scope="scope">
                          <el-input
                            size="small"
                            @keyup.native="resetValue(scope.row, 'applCopyQuan',/\D|^0/g)"
                            @blur="resetValue(scope.row, 'applCopyQuan',/\D|^0/g)"
                            v-model="scope.row.applCopyQuan">
                          </el-input>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-row class="pg-form-box">
                      <el-col :span="24">
                        <el-form-item inline-message label="境内收发货人名称（外文）" label-width="200px">
                          <el-input
                            @focus="onfocus(-460, 'domesticConsigneeEname')" :mindex="-460"
                            name="domesticConsigneeEname" v-model="fromData.domesticConsigneeEname"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="境外收发货人名称（中文）" label-width="200px">
                          <el-input
                            @focus="onfocus(-450, 'overseasConsignorCname')" :mindex="-450"
                            name="overseasConsignorCname" v-model="fromData.overseasConsignorCname"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <template v-if="fromData.ieFlag !=='E'">
                        <el-col :span="24">
                          <el-form-item inline-message label="境外发货人地址" label-width="200px">
                            <el-input
                              @focus="onfocus(-440, 'overseasConsignorAddr')" :mindex="-440">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="24">
                          <el-form-item inline-message label="卸毕日期" label-width="200px">
                            <el-date-picker
                              :editable="false"
                              value-format="yyyyMMdd"
                              @change="changeDate('cmplDschrgDt')"
                              @focus="onfocus(-430, 'cmplDschrgDt')" :mindex="-430"
                              name="cmplDschrgDt" v-model="fromData.cmplDschrgDt"
                              type="date"
                              placeholder="选择日期">
                            </el-date-picker>
                          </el-form-item>
                        </el-col>
                      </template>
                      <el-col :span="24" class="with-btn-box">
                        <el-form-item inline-message label="商品英文名称" label-width="200px">
                          <el-input
                            name="declGoodsEname" v-model="fromData.declGoodsEname"
                            :disabled="true">
                          </el-input>
                        </el-form-item>
                        <el-button type="primary" icon="el-icon-more" circle @click="goodsEnFlag=true"></el-button>
                      </el-col>
                      <el-dialog title="编辑商品英文名称" width="700px" :visible.sync="goodsEnFlag" append-to-body>
                        <el-table
                          size="small"
                          :data="sonData"
                          height="400px"
                          @select="selectEnameList"
                          @select-all="selectEnameList"
                          highlight-current-row
                          border>
                          <el-table-column
                            type="selection"
                            width="55">
                          </el-table-column>
                          <el-table-column
                            type=index
                            label="序号"
                            :index="1"
                            width="50">
                          </el-table-column>
                          <el-table-column
                            prop="codeTS"
                            label="商品编号"
                            width="96">
                          </el-table-column>
                          <el-table-column
                            prop="gName"
                            label="商品名称"
                            show-overflow-tooltip>
                          </el-table-column>
                          <el-table-column
                            label="商品英文名称"
                            width="180"
                            show-overflow-tooltip>
                            <template slot-scope="scope">
                              <el-input size="small" v-model="scope.row.gEname"></el-input>
                            </template>
                          </el-table-column>
                        </el-table>
                        <span slot="footer" class="dialog-footer">
                      <el-button type="primary" @click="savegoodsEnName">保存</el-button>
                    </span>
                      </el-dialog>
                    </el-row>
                    <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveAppEntry">保存</el-button>
                </span>
                  </el-dialog>
                </template>
              </el-row>
            </el-form>
          </div>
          <div class="son-table" v-loading="loading2">
            <div class="contr-btn">
              <el-button @click="clearTableBody()" type="primary" plain :disabled="isReadonly">新增</el-button>
              <el-button @click="deleSonData()" type="primary" plain :disabled="isReadonly">删除</el-button>
              <el-button @click="copySelData()" type="primary" plain :disabled="isReadonly">复制</el-button>
              <el-button @click="moveUp()" type="primary" plain :disabled="isReadonly">上移</el-button>
              <el-button @click="moveDown()" type="primary" plain :disabled="isReadonly">下移</el-button>
              <el-button @click="orderByFj()" :disabled="fromData.seqNo===''" type="primary" plain>法检排序
              </el-button>
              <el-button type="primary" plain :disabled="isReadonly">导入</el-button>
              <el-button type="success" @click="saveBody()" :disabled="isReadonly">保存</el-button>
            </div>
            <el-table
              ref='sonTable'
              :data="sonData"
              :row-class-name="tableRowClassName"
              height="120"
              size="mini"
              @row-click="choiseBody"
              border
              highlight-current-row
              @select-all="sonSeleChange"
              @select="sonSeleChange"
              @selection-change="handleSelectionChange"
              style="width: 100%">
              <el-table-column
                type="selection"
                align="center"
                width="44">
              </el-table-column>
              <el-table-column
                fixed
                prop="gNo"
                label="项号"
                align="center"
                width="50">
              </el-table-column>
              <el-table-column
                prop="codeTS"
                label="商品编号"
                width="96">
              </el-table-column>
              <el-table-column
                prop="ciqCode"
                label="检验检疫编码"
                width="150">
              </el-table-column>
              <el-table-column
                prop="gName"
                label="商品名称"
                show-overflow-tooltip
                width="120">
              </el-table-column>
              <el-table-column
                prop="gModel"
                label="规格"
                show-overflow-tooltip
                width="120">
              </el-table-column>
              <el-table-column
                prop="gQty"
                label="成交数量"
                width="120">
              </el-table-column>
              <el-table-column
                prop="gUnit"
                label="成交单位"
                :formatter="catchTextInColumn"
                width="120">
              </el-table-column>
              <el-table-column
                prop="declPrice"
                label="单价"
                width="120"
                :formatter="changeThousandSeparatorInColumn">
              </el-table-column>
              <el-table-column
                prop="declTotal"
                label="总价"
                width="120"
                :formatter="changeThousandSeparatorInColumn">
              </el-table-column>
              <el-table-column
                prop="tradeCurr"
                label="币制"
                :formatter="catchTextInColumn"
                width="120">
              </el-table-column>
              <el-table-column
                prop="originCountry"
                label="原产国（地区）"
                show-overflow-tooltip
                :formatter="catchTextInColumn"
                width="120">
              </el-table-column>
              <el-table-column
                prop="destinationCountry"
                label="最终目的国"
                show-overflow-tooltip
                :formatter="catchTextInColumn"
                width="120">
              </el-table-column>
              <el-table-column
                prop="dutyMode"
                label="征免方式"
                :formatter="catchTextInColumn"
                width="120">
              </el-table-column>
              <el-table-column
                label="监管要求"
                width="120">
              </el-table-column>
              <!--
              <el-table-column
                fixed="right"
                label="操作"
                width="96">
                <template slot-scope="scope">
                  <el-button @click.native.stop="moveDown(scope.$index, sonData)" type="text" size="mini">下移
                  </el-button>
                  <el-button @click.native.stop="moveUp(scope.$index, sonData)" type="text" size="mini">上移</el-button>
                  <el-button @click.native.stop="deleteRow(scope.$index, sonData, 'body')" type="text" size="mini">删除
                  </el-button>
                </template>
              </el-table-column>
              -->
            </el-table>
            <div class="son-data-box">
              <el-form ref="sonDataForm" class="x-form--grid no-border" :rules="mainRules" :model="fromData"
                       :disabled="isReadonly" size="xmin">
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="项号" label-width="140px" prop="gNo">
                      <el-input :disabled="true" name="gNo" v-model="fromData.gNo"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="备案序号" label-width="140px">
                      <el-input
                        @focus="seqActive=true;onfocus(37, 'contrItem')" :mindex="37"
                        @blur="seqActive=false"
                        id="goodBt"
                        :disabled="!(fromData.seqNo.length>0 && fromData.manualNo.length> 0 && fromData.mtpckEndprdMarkcd.length>0)"
                        name="contrItem" v-model="fromData.contrItem"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="with-btn-box">
                    <el-form-item label="商品编号" label-width="140px">
                      <el-input
                        clearable
                        id="goodCoreId"
                        @focus="onfocus(38, 'codeTS')" :mindex="38"
                        maxlength="10"
                        @keyup.native="resetValue(fromData,'codeTS',/[^\d]/g,'')"
                        @blur="resetValue(fromData,'codeTS',/[^\d]/g,'')"
                        name="codeTS" v-model="fromData.codeTS"></el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle @click="getGoodData(true)"></el-button>
                  </el-col>
                  <el-col :span="8" class="with-btn-box">
                    <el-form-item label="检验检疫名称" label-width="140px">
                      <el-input :disabled="true" name="ciqName" v-model="fromData.ciqName"></el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle
                               @click="ciqCodeFlag=true;ciqCodeFlagIsHand=true"></el-button>
                  </el-col>
                  <el-dialog
                    width="800px"
                    class="el-dialog--table"
                    title="检验检疫编码列表"
                    :visible.sync="ciqCodeFlag"
                    @open="openDialog('ciqGoodsList')">
                    <el-table
                      size="mini"
                      :data="ciqGoodsList"
                      highlight-current-row
                      height="400px"
                      border>
                      <el-table-column
                        align="center"
                        width="55">
                        <template slot-scope="scope">
                          <el-radio v-model="ciqGoodRadio" :label="scope.$index+1"></el-radio>
                        </template>
                      </el-table-column>
                      <el-table-column
                        prop="hsCname"
                        label="名称"
                        width="200">
                      </el-table-column>
                      <el-table-column
                        prop="classifyCnnm"
                        label="类型"
                        width="150">
                      </el-table-column>
                      <el-table-column
                        prop="hsCode"
                        label="HS代码"
                        show-overflow-tooltip>
                      </el-table-column>
                      <el-table-column
                        prop="hsCname"
                        label="HS名称"
                        width="200"
                        show-overflow-tooltip>
                      </el-table-column>
                    </el-table>
                    <span slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="choiseCiqGood">保存</el-button>
                  </span>
                  </el-dialog>
                  <el-col :span="16">
                    <el-form-item label="商品名称" label-width="140px">
                      <el-input
                        @focus="onfocus(40, 'gName')"
                        :mindex="40"
                        name="gName" v-model="fromData.gName">
                        <el-tooltip v-if="AiBodyCheckGNo['gName'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.gName }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="with-btn-box">
                    <el-form-item label="规格型号" label-width="140px">
                      <el-input
                        :disabled="true"
                        name="gModel" v-model="fromData.gModel">
                        <el-tooltip v-if="AiBodyCheckGNo['gModel'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.gModel }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle @click="ruleType=true"></el-button>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="成交数量" label-width="140px" prop="gQty">
                      <el-input
                        id="gQty"
                        ref="gQty"
                        clearable
                        @focus="onfocus(41, 'gQty')" :mindex="41"
                        @change="changeDecl(3)"
                        @keyup.native="resetValue(fromData,'gQty',/[^\d^\.]+/g)"
                        @blur="resetValue(fromData,'gQty',/[^\d^\.]+/g)"
                        maxlength="20"
                        name="gQty" v-model="fromData.gQty"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-dialog title="报关单修改单价/总价" :visible.sync="gQtyFlag" :show-close="true"
                             :close-on-press-escape="false" :close-on-click-modal="false" width="320px"
                             @open="codeId='gQtyFlag'">
                    <div class="cg-unit" :class="acGQty===1?'active':''" plain @click="changeDecl(1)">修改单价</div>
                    <div class="cg-unit" :class="acGQty===2?'active':''" plain @click="gQtyFlag = false">修改总价</div>
                  </el-dialog>
                  <el-col :span="8">
                    <el-form-item label="成交计量单位" label-width="140px">
                      <el-autocomplete
                        ref="gUnit"
                        style="width:100%"
                        @focus="onfocus(42, 'gUnit')"
                        :mindex="42"
                        @blur="onblur('gUnit', fromData.gUnit)"
                        name="gUnit" v-model="fromData.gUnit"
                        @select="handleSelect"
                        clearble
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="单价" label-width="140px" prop="declPrice">
                      <el-input
                        clearable
                        @focus="onfocus(43, 'declPrice')"
                        @blur="onblur('declPrice', '')"
                        mindex="43"
                        maxlength="19"
                        name="declPrice" v-model="fromData.declPrice"
                        v-x-formatter="'number'">
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="总价" label-width="140px" prop="declTotal">
                      <el-input
                        clearable
                        ref="declTotal"
                        @focus="onfocus(45, 'declTotal')"
                        @blur="onblur('declTotal', '')"
                        @change="changeDeclTotal"
                        :mindex="45"
                        name="declTotal" v-model="fromData.declTotal"
                        v-x-formatter="'number'">
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="币制" label-width="140px">
                      <el-autocomplete
                        style="width:100%"
                        @focus="onfocus(46, 'tradeCurr')" :mindex="46"
                        @blur="onblur('tradeCurr', fromData.tradeCurr)"
                        name="tradeCurr" v-model="fromData.tradeCurr"
                        @select="handleSelect"
                        :clearable="!AiBodyCheckMsg.tradeCurr"
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">
                            <span class="float-right" style="color: #999">{{ item.num }}</span>
                            <span style="display: block; margin-right: 3em">{{ item.id }}-{{ item.value }}</span>
                          </div>
                        </template>
                        <el-tooltip v-if="AiBodyCheckGNo['tradeCurr'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.tradeCurr }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定第一数量" label-width="140px">
                      <el-input
                        clearable
                        @focus="onfocus(47, 'firstQty')" :mindex="47"
                        @keyup.native="resetValue(fromData,'firstQty',/[^\d^\.]+/g)"
                        @blur="resetValue(fromData,'firstQty',/[^\d^\.]+/g)"
                        name="firstQty" v-model="fromData.firstQty"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定第一计量单位" label-width="140px">
                      <el-input
                        :disabled="true"
                        name="firstUnitName" v-model="fromData.firstUnitName"
                        @focus="onfocus(48, 'firstUnitName')" :mindex="48"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="加工成品单耗版本号" label-width="140px">
                      <el-input
                        clearable
                        @focus="onfocus(65, 'exgVersion')" :mindex="65"
                        maxlength="8"
                        name="exgVersion" v-model="fromData.exgVersion">
                        <el-tooltip v-if="AiBodyCheckGNo['exgVersion'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.exgVersion }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="货号" label-width="140px">
                      <el-input
                        clearable
                        @focus="onfocus(66, 'exgNo')" :mindex="66"
                        name="exgNo" v-model="fromData.exgNo"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="最终目的国" label-width="140px">
                      <!-- <el-autocomplete v-if="fromData.ieFlag ==='E'"
                                       ref="destinationCountry"
                                       class="no-mouse"
                                       @focus="onfocus(67, 'originCountry')" :mindex="67"
                                       @blur="onblur('originCountry', fromData.originCountry)"
                                       name="originCountry" v-model="fromData.originCountry"
                                       @select="handleSelect"
                                       clearable
                                       highlight-first-item
                                       :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{item.id}}-{{item.value}}</div>
                        </template>
                      </el-autocomplete> -->
                      <el-autocomplete ref="destinationCountry"
                                       class="no-mouse"
                                       @focus="onfocus(67, 'destinationCountry')" :mindex="67"
                                       @blur="onblur('destinationCountry', fromData.destinationCountry)"
                                       name="destinationCountry" v-model="fromData.destinationCountry"
                                       @select="handleSelect"
                                       clearable
                                       highlight-first-item
                                       :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">
                            <span class="float-right" style="color: #999">{{ item.num }}</span>
                            <span style="display: block; margin-right: 3em">{{ item.id }}-{{ item.value }}</span>
                          </div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定第二数量" label-width="140px">
                      <el-input
                        clearable
                        :disabled="!fromData.secondUnitName"
                        @focus="onfocus(68, 'secondQty')" :mindex="68"
                        @keyup.native="resetValue(fromData,'secondQty',/[^\d^\.]+/g)"
                        @blur="resetValue(fromData,'secondQty',/[^\d^\.]+/g)"
                        name="secondQty" v-model="fromData.secondQty"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定第二计量单位" label-width="140px">
                      <el-input
                        :disabled="true"
                        name="secondUnitName" v-model="fromData.secondUnitName"
                        @focus="onfocus(69, 'secondUnitName')" :mindex="69"
                      >
                        <el-tooltip v-if="AiBodyCheckGNo['secondUnitName'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.secondUnitName }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="fromData.ieFlag ==='I' ? 8 : 16">
                    <el-form-item label="原产国（地区） " label-width="140px">
                      <el-autocomplete class="no-mouse"
                                       ref="originCountry"
                                       @focus="onfocus(70, 'originCountry')" :mindex="70"
                                       @blur="onblur('originCountry', fromData.originCountry)"
                                       name="originCountry" v-model="fromData.originCountry"
                                       @select="handleSelect"
                                       clearable
                                       highlight-first-item
                                       :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">
                            <span class="float-right" style="color: #999">{{ item.num }}</span>
                            <span style="display: block; margin-right: 3em">{{ item.id }}-{{ item.value }}</span>
                          </div>
                        </template>
                        <el-tooltip v-if="AiBodyCheckGNo['originCountry'] == fromData.gNo" slot="suffix" effect="light"
                                    placement="top">
                          <div slot="content">{{ AiBodyCheckMsg.originCountry }}</div>
                          <i class="el-icon-question check-tip"></i>
                        </el-tooltip>
                      </el-autocomplete>
                      <!-- <el-autocomplete v-else
                                       class="no-mouse"
                                       ref="originCountry"
                                       @focus="onfocus(75, 'destinationCountry')" :mindex="70"
                                       @blur="onblur('destinationCountry', fromData.destinationCountry)"
                                       name="destinationCountry" v-model="fromData.destinationCountry"
                                       @select="handleSelect"
                                       clearable
                                       highlight-first-item
                                       :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{item.id}}-{{item.value}}</div>
                        </template>
                      </el-autocomplete> -->
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" v-if="fromData.ieFlag ==='I'">
                    <el-form-item label="原产地区" label-width="140px">
                      <el-autocomplete
                        style="width:100%"
                        class="no-mouse"
                        placeholder=""
                        @focus="onfocus(75, 'origPlaceCode')" :mindex="75"
                        @blur="onblur('origPlaceCode', fromData.origPlaceCode)"
                        name="origPlaceCode" v-model="fromData.origPlaceCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item class="no-mouse" :label="fromData.ieFlag==='E'?'境内货源地':'境内目的地'" label-width="140px">
                      <el-autocomplete
                        class="no-mouse"
                        :placeholder="fromData.ieFlag==='E'?'境内货源地代码':'境内目的地代码'"
                        @focus="onfocus(80, 'districtCode')" :mindex="80"
                        @blur="onblur('districtCode', fromData.districtCode)"
                        name="districtCode" v-model="fromData.districtCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item>
                      <el-autocomplete
                        style="width:100%"
                        class="no-mouse"
                        :placeholder="fromData.ieFlag==='E'?'产地代码':'目的地代码' "
                        @focus="onfocus(90, 'destCode')" :mindex="90"
                        @blur="onblur('destCode', fromData.destCode)"
                        name="destCode" v-model="fromData.destCode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="征免方式" label-width="140px">
                      <el-autocomplete
                        class="no-mouse"
                        @focus="onfocus(100, 'dutyMode')" :mindex="100"
                        @blur="onblur('dutyMode', fromData.dutyMode)"
                        name="dutyMode" v-model="fromData.dutyMode"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch"
                      >
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="毛重" label-width="140px">
                      <el-input
                        id="goodsGrossWet"
                        ref="goodsGrossWet"
                        clearable
                        @focus="onfocus(101, 'goodsGrossWet')" :mindex="101"
                        @keyup.native="resetValue(fromData,'goodsGrossWet',/[^\d^\.]+/g)"
                        @blur="resetValue(fromData,'goodsGrossWet',/[^\d^\.]+/g)"
                        maxlength="20"
                        name="goodsGrossWet" v-model="fromData.goodsGrossWet"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="净重" label-width="140px">
                      <el-input
                        id="goodsNetWt"
                        ref="goodsNetWt"
                        clearable
                        @focus="onfocus(102, 'goodsNetWt')" :mindex="102"
                        @keyup.native="resetValue(fromData,'goodsNetWt',/[^\d^\.]+/g)"
                        @blur="resetValue(fromData,'goodsNetWt',/[^\d^\.]+/g)"
                        maxlength="20"
                        name="goodsNetWt" v-model="fromData.goodsNetWt"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="件数" label-width="140px">
                      <el-input
                        id="goodsPackNo"
                        ref="goodsPackNo"
                        clearable
                        @focus="onfocus(103, 'goodsPackNo')" :mindex="103"
                        @keyup.native="resetValue(fromData,'goodsPackNo')"
                        @blur="resetValue(fromData,'goodsPackNo')"
                        maxlength="20"
                        name="goodsPackNo" v-model="fromData.goodsPackNo"></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="24" class="pg-button-box with-r-border">
                    <!-- <el-button type="primary" icon="el-icon-d-arrow-right" @click="toggleBody"></el-button>-->
                    <label class="el-button el-button--primary el-button--medium" @click="toggleBody">
                      <i class="el-icon-d-arrow-right"></i>
                    </label>
                  </el-col>
                </el-row>
                <el-row v-show="toggleBodyFlag">
                  <el-col :span="16" class="with-btn-box">
                    <el-form-item label="检验检疫货物规格" label-width="140px">
                      <el-input
                        :disabled="true"
                        clearable
                        @focus="onfocus(110, 'goodsSpecText')" :mindex="110"
                        name="goodsSpecText" v-model="fromData.goodsSpecText"></el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle @click="goodsSpecFlag=true"></el-button>
                  </el-col>
                  <el-dialog title="检验检疫货物规格" :visible.sync="goodsSpecFlag" width="600px"
                             @open="focusInputInOpen('stuff')">
                    <el-row class="pg-form-box">
                      <el-col :span="24">
                        <el-form-item inline-message label="成分/原料/组分" label-width="160px">
                          <el-input
                            ref="stuff"
                            @focus="onfocus(111, 'stuff')" :mindex="111"
                            name="stuff" v-model="fromData.stuff">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="产品有效期" label-width="160px">
                          <el-date-picker
                            :editable="false"
                            value-format="yyyyMMdd"
                            @focus="onfocus(112, 'prodValidDt')" :mindex="112"
                            @change="changeDate('prodQgp')"
                            name="prodValidDt" v-model="fromData.prodValidDt"
                            type="date"
                            placeholder="选择日期">
                          </el-date-picker>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="产品保质期(天)" label-width="160px">
                          <el-input
                            ref="prodQgp"
                            @focus="onfocus(113, 'prodQgp')" :mindex="113"
                            name="prodQgp" v-model="fromData.prodQgp">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="境外生产企业" label-width="160px">
                          <el-input
                            @focus="onfocus(114, 'engManEntCnm')" :mindex="114"
                            name="engManEntCnm" v-model="fromData.engManEntCnm">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="货物规格" label-width="160px">
                          <el-input
                            @focus="onfocus(115, 'goodsSpec')" :mindex="115"
                            name="goodsSpec" v-model="fromData.goodsSpec">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="货物型号" label-width="160px">
                          <el-input
                            ref="contacts"
                            @focus="onfocus(116, 'goodsModel')" :mindex="116"
                            name="goodsModel" v-model="fromData.goodsModel">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="货物品牌" label-width="160px">
                          <el-input
                            ref="contacts"
                            @focus="onfocus(117, 'goodsBrand')" :mindex="117"
                            name="goodsBrand" v-model="fromData.goodsBrand">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="生产日期" label-width="160px">
                          <el-date-picker
                            :editable="false"
                            value-format="yyyyMMdd"
                            @focus="onfocus(118, 'produceDate')" :mindex="118"
                            @change="changeDate('contacts')"
                            name="produceDate" v-model="fromData.produceDate"
                            type="date"
                            placeholder="选择日期">
                          </el-date-picker>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="生产批次" label-width="160px">
                          <el-input
                            ref="contacts"
                            @focus="onfocus(119, 'prodBatchNo')" :mindex="119"
                            name="prodBatchNo" v-model="fromData.prodBatchNo">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="生产单位注册号" label-width="160px" v-if="fromData.ieFlag==='E'">
                          <el-input
                            @focus="onfocus(120, 'mnufctrRegno')" :mindex="120"
                            name="mnufctrRegno" v-model="fromData.mnufctrRegno">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="生产单位名称" label-width="160px" v-if="fromData.ieFlag==='E'">
                          <el-input
                            @focus="onfocus(121, 'mnufctrRegName')" :mindex="121"
                            name="mnufctrRegName" v-model="fromData.mnufctrRegName">
                          </el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <span slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="saveCiqGoodModel();">保存</el-button>
                  </span>
                  </el-dialog>
                  <el-col :span="8" class="pg-button-box with-r-border">
                    <!-- <el-button class="btn-block" type="primary" @click="openProductQua">产品资质</el-button>-->
                    <label class="el-button el-button--primary el-button--medium btn-block" @click="openProductQua">
                      产品资质
                    </label>
                  </el-col>
                  <el-dialog title="编辑产品许可证/审批/备案信息" :visible.sync="productQuaFlag" width="880px"
                             @open="focusInputInOpen('licTypeCode')">
                    <div v-loading="loading8">
                      <el-row class="pg-form-box">
                        <el-col :span="8">
                          <el-form-item inline-message label="商品编码" label-width="140px">
                            <el-input
                              :disabled="true"
                              name="codeTS" v-model="fromData.codeTS">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="商品名称" label-width="140px">
                            <el-input
                              :disabled="true"
                              name="gName" v-model="fromData.gName">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="检验检疫名称" label-width="140px">
                            <el-input
                              :disabled="true"
                              name="ciqName" v-model="fromData.ciqName">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="序号" label-width="140px">
                            <el-input
                              :disabled="true">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="许可证类别" label-width="140px">
                            <el-autocomplete
                              style="width:100%"
                              ref="licTypeCode"
                              @focus="onfocus(122, 'licTypeCode')" :mindex="121"
                              @blur="onblur('licTypeCode', fromData.licTypeCode)"
                              name="licTypeCode" v-model="fromData.licTypeCode"
                              @select="handleSelect"
                              highlight-first-item
                              :fetch-suggestions="querySearch">
                              <template slot-scope="{ item }">
                                <div class="name">{{ item.id }}-{{ item.value }}</div>
                              </template>
                            </el-autocomplete>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="许可证编号" label-width="140px">
                            <el-input
                              ref="licenceNo"
                              @focus="onfocus(123, 'licenceNo')" :mindex="123"
                              name="licenceNo" v-model="fromData.licenceNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="16">
                          <el-form-item inline-message label="核销货物序号" label-width="140px">
                            <el-input
                              @focus="onfocus(125, 'licWrtofDetailNo')" :mindex="125"
                              name="licWrtofDetailNo" v-model="fromData.licWrtofDetailNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="核销数量" label-width="140px">
                            <el-input
                              @focus="onfocus(127, 'licWrtofQty')"
                              :mindex="127"
                              maxlength="20"
                              @keyup.native="resetValue(fromData,'licWrtofQty',/[^\d^\.]+/g)"
                              @blur="resetValue(fromData,'licWrtofQty',/[^\d^\.]+/g)"
                              name="licWrtofQty" v-model="fromData.licWrtofQty">
                            </el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <div class="contr-btn">
                        <el-button @click="addLicList" type="primary" plain>新增</el-button>
                        <el-button @click="saveLicList" type="primary" plain>保存</el-button>
                        <el-button @click="deleteLicList" type="primary" plain>删除</el-button>
                        <el-button @click="openVin" type="primary" plain>许可证VIN信息</el-button>
                      </div>
                      <el-table
                        :data="licList"
                        height="400px"
                        ref="licTable"
                        @row-click="selectLicRow"
                        @selection-change="val => selectLicListArr = val"
                        highlight-current-row
                        border>
                        <el-table-column
                          type="selection"
                          width="55">
                        </el-table-column>
                        <el-table-column
                          type=index
                          label="序号"
                          :index="1"
                          width="50">
                        </el-table-column>
                        <el-table-column
                          prop="licTypeCode"
                          label="许可证类别代码"
                          width="150">
                        </el-table-column>
                        <el-table-column
                          prop="licTypeCode"
                          label="许可证类别名称"
                          :formatter="catchTextInColumn"
                          width="200">
                        </el-table-column>
                        <el-table-column
                          prop="licenceNo"
                          label="许可证编号"
                          width="200"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="licWrtofDetailNo"
                          label="核销货物序号"
                          width="140"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="licWrtofQty"
                          label="核销数量"
                          show-overflow-tooltip>
                        </el-table-column>
                      </el-table>
                    </div>
                  </el-dialog>
                  <el-dialog
                    title="编辑许可证VIN"
                    width="880px"
                    :visible.sync="vinFlag"
                    @open="focusInputInOpen('vinNo')"
                    @close="productQuaFlag=true">
                    <div v-loading="loading9" class="entryBox" style="margin:0">
                      <el-row class="pg-form-box">
                        <el-col :span="8">
                          <el-form-item inline-message label="序号" label-width="140px">
                            <el-input
                              :disabled="true">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="许可证类别" label-width="140px">
                            <el-input
                              :disabled="true"
                              name="licTypeCode" v-model="fromData.licTypeCode">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="证书编号" label-width="140px">
                            <el-input
                              :disabled="true"
                              name="licenceNo" v-model="fromData.licenceNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="VIN序号" label-width="140px">
                            <el-input
                              ref='vinNo'
                              @focus="onfocus(130, 'vinNo')" :mindex="130"
                              v-model="vinData.vinNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="提/运单日期" label-width="140px">
                            <el-date-picker
                              type="date"
                              :editable="false"
                              @change="changeDate('qualityQgp')"
                              value-format="yyyy-MM-dd"
                              @focus="onfocus(131, 'billLadDate')"
                              :mindex="131"
                              v-model="vinData.billLadDate"
                              placeholder="选择日期">
                            </el-date-picker>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="质量保质期" label-width="140px">
                            <el-input
                              ref="qualityQgp"
                              @focus="onfocus(132, 'qualityQgp')" :mindex="132"
                              v-model="vinData.qualityQgp">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="车辆识别代码(VIN)" label-width="140px">
                            <el-input
                              @focus="onfocus(133, 'vinCode')" :mindex="133"
                              v-model="vinData.vinCode">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="发动机号或电机号" label-width="140px">
                            <el-input
                              @focus="onfocus(134, 'motorNo')" :mindex="134"
                              v-model="vinData.motorNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="发票号" label-width="140px">
                            <el-input
                              @focus="onfocus(135, 'invoiceNo')" :mindex="135"
                              maxlength="30"
                              v-model="vinData.invoiceNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="发票所列数量" label-width="140px">
                            <el-input
                              @focus="onfocus(136, 'invoiceNum')" :mindex="136"
                              maxlength="15"
                              @keyup.native="resetValue(vinData,'invoiceNum',/[^\.^\d]/g)"
                              @blur="resetValue(vinData,'invoiceNum',/[^\.^\d]/g)"
                              v-model="vinData.invoiceNum">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="品名（中文名称）" label-width="140px">
                            <el-input
                              @focus="onfocus(137, 'prodCnnm')" :mindex="137"
                              v-model="vinData.prodCnnm">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="品名（英文名称)" label-width="140px">
                            <el-input
                              @focus="onfocus(138, 'prodEnnm')" :mindex="138"
                              v-model="vinData.prodEnnm">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="型号（英文)" label-width="140px">
                            <el-input
                              @focus="onfocus(139, 'modelEn')" :mindex="139"
                              v-model="vinData.modelEn">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="底盘(车架)号" label-width="140px">
                            <el-input
                              @focus="onfocus(140, 'chassisNo')" :mindex="140"
                              v-model="vinData.chassisNo">
                            </el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item inline-message label="单价" label-width="140px">
                            <el-input
                              :mindex="141"
                              @focus="onfocus(141, 'pricePerUnit')"
                              @keyup.native="resetValue(vinData, 'pricePerUnit', /[^\.^\d]/g)"
                              @blur="resetValue(vinData, 'pricePerUnit', /[^\.^\d]/g)"
                              maxlength="20"
                              v-model="vinData.pricePerUnit">
                            </el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <div class="contr-btn">
                        <el-button @click="addVinList" type="primary" plain>新增</el-button>
                        <el-button @click="saveVinList" type="primary" plain>保存</el-button>
                        <el-button @click="deleteVinList" type="primary" plain>删除</el-button>
                      </div>
                      <el-table
                        ref="vinTable"
                        :data="vinList"
                        height="400px"
                        @row-click="selectVinRow"
                        @selection-change="val => selectVinListArr = val"
                        highlight-current-row
                        border>
                        <el-table-column
                          type="selection"
                          width="55">
                        </el-table-column>
                        <el-table-column
                          prop="vinNo"
                          label="VIN序号"
                          width="100">
                        </el-table-column>
                        <el-table-column
                          prop="billLadDate"
                          label="提/运单日期"
                          width="150">
                        </el-table-column>
                        <el-table-column
                          prop="qualityQgp"
                          label="质量保质期"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="vinCode"
                          label="车辆识别代码(VIN)"
                          width="200"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="motorNo"
                          label="发动机号或电机号"
                          width="200"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="chassisNo"
                          label="底盘(车架)号"
                          width="120"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="motorNo"
                          label="发票号"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="invoiceNum"
                          label="发票所列数量"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="prodCnnm"
                          label="品名（中文名称）"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="prodEnnm"
                          label="品名（英文名称）"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="modelEn"
                          label="型号（英文）"
                          show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                          prop="pricePerUnit"
                          label="单价"
                          show-overflow-tooltip>
                        </el-table-column>
                      </el-table>
                    </div>
                  </el-dialog>
                  <el-col :span="8" class="with-btn-box">
                    <el-form-item label="货物属性" label-width="140px">
                      <el-input
                        :disabled="true"
                        @focus="onfocus(147, 'goodsAttrText')" :mindex="147"
                        name="goodsAttrText" v-model="fromData.goodsAttrText"></el-input>
                    </el-form-item>
                    <el-button type="primary" icon="el-icon-more" circle @click="goodsAttrFlag=true"></el-button>
                  </el-col>
                  <el-dialog title="货物属性" :visible.sync="goodsAttrFlag" @open="openDialog('goodsAttr')">
                    <el-table
                      size="mini"
                      ref="goodsAttrTable"
                      :data="backData.goodsPropList"
                      :row-class-name="tableRowClassName"
                      height="400px"
                      @select="selectGoodsProp"
                      @select-all="selectGoodsProp"
                      highlight-current-row
                      border>
                      <el-table-column
                        type="selection"
                        width="55">
                      </el-table-column>
                      <el-table-column
                        type=index
                        label="序号"
                        :index="1"
                        width="50">
                      </el-table-column>
                      <el-table-column
                        prop="id"
                        label="货物属性代码"
                        width="150">
                      </el-table-column>
                      <el-table-column
                        prop="text"
                        label="货物属性名称">
                      </el-table-column>
                    </el-table>
                    <span slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="saveGoodsProp">保存</el-button>
                  </span>
                  </el-dialog>
                  <el-col :span="8">
                    <el-form-item inline-message label="用途" label-width="140px">
                      <el-autocomplete
                        @focus="onfocus(148, 'useTo')" :mindex="148"
                        @blur="onblur('useTo', fromData.useTo)"
                        name="useTo" v-model="fromData.useTo"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.id }}-{{ item.value }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="pg-button-box with-r-border">
                    <!-- <el-button class="btn-block" type="primary" @click="dangerGoodsFlag=true">危险货物信息</el-button>-->
                    <label class="el-button el-button--primary el-button--medium btn-block"
                           @click="dangerGoodsFlag=true">
                      危险货物信息
                    </label>
                  </el-col>
                  <el-dialog title="危险货物信息" :visible.sync="dangerGoodsFlag" width="500px"
                             @open="focusInputInOpen('noDangFlag')">
                    <el-row class="pg-form-box">
                      <el-col :span="24">
                        <el-form-item inline-message label="非危险化学品" label-width="160px">
                          <el-autocomplete
                            ref="noDangFlag"
                            @focus="onfocus(150, 'noDangFlag')" :mindex="150"
                            @blur="onblur('noDangFlag', fromData.noDangFlag)"
                            name="noDangFlag" v-model="fromData.noDangFlag"
                            @select="handleSelect"
                            clearable
                            highlight-first-itemk
                            :fetch-suggestions="querySearch">
                            <template slot-scope="{ item }">
                              <div class="name">{{ item.id }}-{{ item.value }}</div>
                            </template>
                          </el-autocomplete>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="UN编码" label-width="160px">
                          <el-input
                            @focus="onfocus(152, 'unCode')" :mindex="152"
                            name="unCode" v-model="fromData.unCode">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="危险货物名称" label-width="160px">
                          <el-input
                            @focus="onfocus(154, 'dangName')" :mindex="154"
                            name="dangName" v-model="fromData.dangName">
                          </el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="危包类别" label-width="160px">
                          <el-autocomplete
                            @focus="onfocus(156, 'dangPackType')" :mindex="156"
                            @blur="onblur('dangPackType', fromData.dangPackType)"
                            name="dangPackType" v-model="fromData.dangPackType"
                            @select="handleSelect"
                            clearable
                            highlight-first-item
                            :fetch-suggestions="querySearch">
                            <template slot-scope="{ item }">
                              <div class="name">{{ item.id }}-{{ item.value }}</div>
                            </template>
                          </el-autocomplete>
                        </el-form-item>
                      </el-col>
                      <el-col :span="24">
                        <el-form-item inline-message label="危包规格" label-width="160px">
                          <el-input
                            @focus="onfocus(158, 'dangPackSpec')" :mindex="158"
                            name="dangPackSpec" v-model="fromData.dangPackSpec">
                          </el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <span slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="dangerGoodsFlag=false">保存</el-button>
                  </span>
                  </el-dialog>
                </el-row>
              </el-form>
            </div>
          </div>
        </div>
        <el-dialog
          width="880px"
          title="商品规范申报-商品申报要素"
          :visible.sync="ruleType"
          @open="getGoodElement">
          <div>
            <el-form ref="goodElement" class="x-form--grid" size="xmin">
              <el-row class="pg-form-box">
                <el-col :span="24">
                  <el-form-item inline-message label="返填规则" label-width="160px">
                    <div class="pg-radio-box">
                      <el-radio name="backRule" v-model="fromData.backRule" label="1">税号</el-radio>
                      <el-radio name="backRule" v-model="fromData.backRule" disabled label="2">GTIN</el-radio>
                    </div>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item inline-message label="商品信息" label-width="160px">
                    <el-input :value="goodNum + '-' + goodName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-alert
                title="提示：根据海关规定，带星号为必填项"
                style="margin: 10px 0"
                :closable="false"
                type="error">
              </el-alert>
              <el-row class="pg-form-box">
                <template v-for="(item, index) in goodElementArr">
                  <el-col :span="12" :key="index" v-if="item.elementCode==='goodType'">
                    <el-form-item
                      :label="item.element"
                      label-width="140px"
                      :required="item.elementNull === '1'?true:false">
                      <el-autocomplete
                        id="getFouc"
                        :ref="'goodElement_'+ index"
                        style="width:100%"
                        @focus="onfocus(200, 'goodElement_'+ index)" :mindex="200"
                        @blur="onblur('goodElement_'+ index, fromData['goodElement_'+ index])"
                        v-model="fromData['goodElement_'+ index]"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.value }}-{{ item.id }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" :key="index" v-else-if="item.elementCode==='goodEnt'">
                    <el-form-item
                      label-width="140px"
                      :label="item.element"
                      :required="item.elementNull === '1'?true:false">
                      <el-autocomplete
                        id="goodEnt"
                        :ref="'goodElement_'+ index"
                        :disabled="fromData.ieFlag !== 'E'"
                        style="width:100%"
                        @focus="onfocus(210, 'goodElement_'+ index)" :mindex="210"
                        @blur="onblur('goodElement_'+ index, fromData['goodElement_'+ index])"
                        v-model="fromData['goodElement_'+ index]"
                        @select="handleSelect"
                        clearable
                        highlight-first-item
                        :fetch-suggestions="querySearch">
                        <template slot-scope="{ item }">
                          <div class="name">{{ item.value }}-{{ item.id }}</div>
                        </template>
                      </el-autocomplete>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" :key="index" v-else>
                    <el-form-item
                      label-width="140px"
                      :label="item.element"
                      :title="item.element"
                      :required="item.elementNull === '1'?true:false">
                      <el-input
                        :ref="'goodElement_'+index"
                        clearable
                        @focus="onfocus(220 + index , 'goodElement_'+index)" :mindex="220 + index"
                        v-model="fromData['goodElement_'+ index]"></el-input>
                    </el-form-item>
                  </el-col>
                </template>
                <el-col :span="12">
                  <el-form-item label="规格型号" label-width="140px">
                    <el-input
                      :disabled="true"
                      :value="goodElement">
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
          <template #footer>
            <div style="text-align:center">
              <el-button @click="sumbitGoods()" type="primary">确认</el-button>
            </div>
          </template>
        </el-dialog>
        <el-dialog title="随附单据编辑" :visible.sync="certFlag" @open="focusInputInOpen('edocCode')" width="880px">
          <div v-loading="loading10">
            <el-form size="mini">
              <el-row class="pg-form-box" style="margin-bottom: 10px">
                <el-col :span="12">
                  <el-form-item inline-message label="随附单据文件类别" label-width="140px">
                    <el-autocomplete
                      id="edocCode"
                      ref="edocCode"
                      @focus="onfocus(1200, 'edocCode')" :mindex="1200"
                      @blur="onblur('edocCode', fromData.edocCode)"
                      name="edocCode" v-model="fromData.edocCode"
                      @select="handleSelect"
                      clearable
                      highlight-first-item
                      :fetch-suggestions="querySearch">
                      <template slot-scope="{ item }">
                        <div class="name">{{ item.id }}-{{ item.value }}</div>
                      </template>
                    </el-autocomplete>
                  </el-form-item>
                </el-col>
                <el-col :span="12" class="with-line-box"></el-col>
                <el-col :span="12">
                  <el-form-item inline-message label="随附单据编号" label-width="140px">
                    <el-input
                      :disabled="true"
                      ref="edocCodeNo"
                      @focus="onfocus(1210, 'edocCodeNo')" :mindex="1210"
                      name="edocCodeNo" v-model="fromData.edocCodeNo">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12" class="with-line-box">
                  <span class="text-muted" style="margin-left:10px; font-size: 12px;">随附单据编号根据随附单据文件类别自动生成</span>
                </el-col>
                <el-col :span="24" class="with-line-box" style="height: auto">
                  <el-form-item inline-message label="选择随附单据文件" label-width="140px">
                    <div class="pg-button-box">
                      <el-upload
                        ref="edocUpload"
                        class="edoc-upload"
                        style="display:inline-block"
                        :disabled="!fromData.edocCode"
                        :action="uploadAction"
                        :headers="upLoadHeaders"
                        :data="{saveDir: 'edocRealation'}"
                        :file-list="eDocFileList"
                        :on-success="eDocSuccessUpload"
                        :before-upload="beEdocUpload"
                        :limit='1'
                        :show-file-list="false"
                        accept="application/pdf">
                        <el-button :disabled="!fromData.edocCode" type="primary" size="medium"
                                   icon="el-icon-circle-plus">添加文件
                        </el-button>
                      </el-upload>
                    </div>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-alert
                title="只可上传pdf文件，单个文件大小不能超过4M，且每页不超过200K"
                style="margin: 10px 0"
                :closable="false"
                type="error">
              </el-alert>
              <el-table
                :data="certList"
                :row-class-name="tableRowClassName"
                highlight-current-row
                height="280"
                size="mini"
                border>
                <el-table-column
                  show-overflow-tooltip
                  prop="edocCode"
                  label="类别"
                  width="220">
                  <template slot-scope="scope">
                    <el-tag class="mr-1" v-if="!scope.row.oid" size="mini">未保存</el-tag>
                    <span>{{ catchTextInColumn(scope.row, scope.column, scope.row.edocCode, scope.index) }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  show-overflow-tooltip
                  prop="edocCopId"
                  label="文件名称">
                </el-table-column>
                <el-table-column
                  show-overflow-tooltip
                  prop="edocId"
                  label="单据编号"
                  width="240">
                </el-table-column>
                <el-table-column
                  label="操作"
                  width="96"
                  show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-button
                      size="mini"
                      type="danger"
                      @click="deleteEdoc(scope.$index, scope.row)">删除
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-row style="margin-top:20px; text-align:center">
                <el-button type="primary" @click="uploadCert()">保存/上传</el-button>
                <el-button @click="certFlag=false">关闭</el-button>
              </el-row>
            </el-form>
          </div>
        </el-dialog>
      </el-main>
      <el-aside v-if="!hideAside" class="container-box" width="320px" style="background-color: #fff;">
        <div style="padding:5px 0px 5px">
          <!--qingxiangchen: 这里申报操作文字要改为：上传单一窗口-->
          <!--qingxiangchen: [:disabled="isAudit"] 用于业务端，如果报关单在审查中，禁止'上传单一窗口'操作 -->
          <el-button :disabled="isAudit || disabledUpload" @click="handleEntryUpload"
                     size="mini"
                     type="primary">上传单一窗口
          </el-button>
          <!--<el-button type="primary">申报</el-button>-->
        </div>
        <div class="cbox-card-card1" v-loading="loading3" style="margin-top:0">
          <div class="contr-btn">
            <el-button type="primary" plain :disabled="isReadonly">导入</el-button>
            <el-button @click="addBox" type="primary" plain :disabled="isReadonly">新增</el-button>
            <el-button @click="delBoxData" type="primary" plain :disabled="isReadonly">删除</el-button>
          </div>
          <el-table
            ref="boxTable"
            :data="boxData"
            @row-click="selBox"
            height="120"
            size="mini"
            empty-text=''
            border
            highlight-current-row
            @selection-change="boxSeleChange"
            style="width: 100%">
            <el-table-column
              type="selection"
              align="center"
              width="44">
            </el-table-column>
            <el-table-column
              prop="containerId"
              label="集装箱号"
              width="72">
            </el-table-column>
            <el-table-column
              prop="containerMd"
              label="集装箱规格"
              :formatter="catchTextInColumn"
              width="136">
            </el-table-column>
            <el-table-column
              prop="containerWt"
              label="自重(KG)"
              width="">
            </el-table-column>
            <el-table-column
              prop="lclFlag"
              label="拼箱标识"
              :formatter="catchTextInColumn"
              width="">
            </el-table-column>
            <el-table-column
              prop="goodsNo"
              label="商品项号关系"
              width="120">
            </el-table-column>
          </el-table>
          <el-form class="x-form--grid no-border" :model="fromData" :rules="mainRules" size="xmin"
                   :disabled="isReadonly">
            <el-form-item label="集装箱号" label-width="120px">
              <el-input
                ref="containerId"
                :clearable="!AiBodyCheckMsg.containerId"
                @focus="onfocus(500, 'containerId')" :mindex="500"
                maxlength="11"
                name="containerId" v-model="fromData.containerId">
                <el-tooltip v-if="AiBodyCheckGNo['containerId'] === fromData.containerId" slot="suffix" effect="light"
                            placement="top">
                  <div slot="content">{{ AiBodyCheckMsg.containerId }}</div>
                  <i class="el-icon-question check-tip"></i>
                </el-tooltip>
              </el-input>
            </el-form-item>
            <el-form-item label="集装箱规格" label-width="120px">
              <el-autocomplete
                @focus="onfocus(510, 'containerMd')" :mindex="510"
                @blur="onblur('containerMd', fromData.containerMd)"
                name="containerMd" v-model="fromData.containerMd"
                @select="handleSelect"
                clearable
                highlight-first-item
                :fetch-suggestions="querySearch">
                <template slot-scope="{ item }">
                  <div class="name">{{ item.id }}-{{ item.value }}</div>
                </template>
              </el-autocomplete>
            </el-form-item>
            <el-form-item
              class="error-toleft"
              label="自重"
              label-width="120px"
              ref='containerWt'
              prop="containerWt">
              <el-input
                clearable
                name="containerWt" v-model="fromData.containerWt"
                :mindex="520"
                @focus="onfocus(520, 'containerWt')">
              </el-input>
            </el-form-item>
            <el-form-item label="拼箱标识" label-width="120px">
              <el-autocomplete
                clearable
                highlight-first-item
                name="lclFlag" v-model="fromData.lclFlag"
                :mindex="530"
                :fetch-suggestions="querySearch"
                @blur="onblur('lclFlag', fromData.lclFlag)"
                @focus="onfocus(530, 'lclFlag')"
                @select="handleSelect">
                <template slot-scope="{ item }">
                  <div class="name">{{ item.id }}-{{ item.value }}</div>
                </template>
              </el-autocomplete>
            </el-form-item>
            <div class="with-btn-box">
              <el-form-item label="商品项号关系" label-width="120px">
                <el-input
                  ref="goodsNo"
                  @focus="onfocus(540, 'goodsNo')" :mindex="540"
                  name="goodsNo" v-model="fromData.goodsNo">
                </el-input>
              </el-form-item>
              <el-button type="primary" icon="el-icon-more" circle @click="goodsNoflag=true"></el-button>
            </div>
            <el-dialog class="el-dialog--table" title="商品项号关系" :visible.sync="goodsNoflag" width="550px">
              <el-table
                ref="goodsNoTable"
                :data="sonData"
                size="mini"
                height="400px"
                @row-click="row=>$refs.goodsNoTable.toggleRowSelection(row)"
                @selection-change="val=>selectGoodsNoArr=val"
                highlight-current-row
                border>
                <el-table-column
                  type="selection"
                  width="44">
                </el-table-column>
                <el-table-column
                  :index="1"
                  type=index
                  label="序号"
                  width="50">
                </el-table-column>
                <el-table-column
                  prop="codeTS"
                  label="商品编号"
                  width="150">
                </el-table-column>
                <el-table-column
                  prop="gName"
                  label="商品名称"
                  show-overflow-tooltip>
                </el-table-column>
              </el-table>
              <span slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="saveGoodsNo">保存</el-button>
                </span>
            </el-dialog>
          </el-form>
        </div>
        <div class="cbox-card-card1" v-loading="loading4" style="margin-top:5px;">
          <div class="contr-btn">
            <el-button @click="addCorBox" type="primary" plain :disabled="isReadonly">新增</el-button>
            <el-button @click="delCorData" type="primary" plain :disabled="isReadonly">删除</el-button>
            <el-button @click="openEco" type="primary" plain :disabled="isReadonly">原产地</el-button>
            <el-dialog title="原产地对应关系录入" :visible.sync="ecoFlag" @open="focusInputInOpen('decGNO')">
              <div v-loading="loading11">
                <el-form class="x-form--grid" size="mini">
                  <el-row class="pg-form-box">
                    <el-col :span="12">
                      <el-form-item inline-message label="报关单商品项号" label-width="160px">
                        <el-input
                          ref="decGNO"
                          @focus="onfocus(980, 'decGNO')" :mindex="980"
                          v-model="ecoData.decGNO">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item inline-message label="对应随附单证商品项号" label-width="160px">
                        <el-input
                          ref="ecoGNO"
                          @focus="onfocus(990, 'ecoGNO')" :mindex="990"
                          v-model="ecoData.ecoGNO">
                        </el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
                <div class="contr-btn">
                  <el-button @click="addEcoList" type="primary" plain>新增</el-button>
                  <el-button @click="deleteEcoList" type="primary" plain>删除</el-button>
                </div>
                <el-table
                  height="400px"
                  ref="ecoTable"
                  :data="ecoList"
                  :row-class-name="tableRowClassName"
                  highlight-current-row
                  @row-click="selectEcoRow"
                  @selection-change="val=>selectEcoListArr=val"
                  border>
                  <el-table-column
                    type="selection"
                    width="55">
                  </el-table-column>
                  <el-table-column
                    type=index
                    label="序号"
                    :index="1"
                    width="55">
                  </el-table-column>
                  <el-table-column
                    prop="decGNo"
                    label="报关单商品序号"
                    width="200">
                  </el-table-column>
                  <el-table-column
                    prop="ecoGNo"
                    label="对应随附单证商品项号"
                    show-overflow-tooltip>
                  </el-table-column>
                </el-table>
              </div>
            </el-dialog>
          </div>
          <el-table
            ref="coreTable"
            :data="coreData"
            @row-click="selCore"
            height="120"
            size="mini"
            empty-text=''
            border
            highlight-current-row
            @selection-change="coreSeleChange"
            style="width: 100%">
            <el-table-column
              type="selection"
              align="center"
              width="44">
            </el-table-column>
            <el-table-column
              prop="docuCode"
              label="单证代码"
              width="80">
            </el-table-column>
            <el-table-column
              prop="certCode"
              label="单据编号"
              width="">
            </el-table-column>
          </el-table>
          <el-form class="x-form--grid no-border" size="xmin" :disabled="isReadonly">
            <el-form-item label="单证代码" label-width="120px">
              <el-autocomplete
                ref="docuCode"
                @focus="onfocus(1000, 'docuCode')" :mindex="1000"
                @blur="onblur('docuCode', fromData.docuCode)"
                name="docuCode" v-model="fromData.docuCode"
                @select="handleSelect"
                clearable2
                highlight-first-item
                :fetch-suggestions="querySearch">
                <template slot-scope="{ item }">
                  <div class="name">{{ item.value }}-{{ item.id }}</div>
                </template>
              </el-autocomplete>
            </el-form-item>
            <el-form-item label="单据编号" label-width="120px">
              <el-input
                :clearable="!AiBodyCheckMsg.certCode"
                @focus="onfocus(1001, 'certCode')" :mindex="1001"
                name="certCode" v-model="fromData.certCode">
                <el-tooltip v-if="AiBodyCheckGNo['certCode'] === fromData.certCode" slot="suffix" effect="light"
                            placement="top">
                  <div slot="content">{{ AiBodyCheckMsg.certCode }}</div>
                  <i class="el-icon-question check-tip"></i>
                </el-tooltip>
              </el-input>
            </el-form-item>
          </el-form>
        </div>
        <div class="cbox-card-card1" style="margin-top:5px;">
          <el-form class="x-form--grid no-border" :rules="mainRules" size="xmin" :disabled="isReadonly">
            <el-form-item label="关联报关单" label-width="120px">
              <el-input
                v-model="fromData.entryFreeTxt.relId"
                @focus="onfocus(5000, 'relId')" :mindex="5000"
              ></el-input>
            </el-form-item>
            <el-form-item label="关联备案" label-width="120px" prop="relManNo">
              <el-input
                v-model="fromData.entryFreeTxt.relManNo"
                @focus="onfocus(5001, 'relManNo')" :mindex="5001"
              ></el-input>
            </el-form-item>
            <el-form-item label="保税监管场所" label-width="120px">
              <el-input
                v-model="fromData.entryFreeTxt.bonNo"
                @focus="onfocus(5002, 'bonNo')" :mindex="5002"
              ></el-input>
            </el-form-item>
            <el-form-item label="货场代码" label-width="120px">
              <el-input
                v-model="fromData.entryFreeTxt.cusFie"
                @focus="onfocus(5003, 'cusFie')" :mindex="5003"
              ></el-input>
            </el-form-item>
          </el-form>
        </div>
        <div class="cbox-card-card1" style="margin-top:5px; padding:5px 10px; font-size: 12px">
          <p class="m-0">tips&nbsp;总价：{{ fromData.declPriceTotal }}</p>
          <p class="m-0">成交数量合计：{{ fromData.gQtyTotal }}</p>
          <p class="m-0">法定第一数量合计：{{ fromData.firstQtyTotal }}</p>
          <p class="m-0">法定第二数量合计：{{ fromData.secondQtyTotal }}</p>
        </div>
      </el-aside>
    </el-container>
    <el-dialog
      width="880px"
      class="el-dialog--table"
      :title="goodDialogHistory?'最近申报商品记录':'商品列表'"
      :visible.sync="goodDialog">
      <div class="goodBox" v-if="goodDialogHistory">
        <!--HS编码、海关商品名称、海关规格型号、检验检疫名称-->
        <div class="mb-2">
          <el-input size="small"
                    clearable
                    @clear="getGoodData(true)"
                    v-model="goodDialogHistoryKeyword"
                    placeholder="输入商品名称或商品编码模糊搜索">
            <el-button slot="append" icon="el-icon-search"
                       @click="getGoodData(true)"></el-button>
          </el-input>
        </div>
        <el-table
          size="mini"
          :data="goodData"
          height="400"
          highlight-current-row
          border
          style="width: 100%">
          <el-table-column align="center" width="55">
            <template slot-scope="scope">
              <el-radio v-model="goodRadio" :label="scope.$index+1"></el-radio>
            </template>
          </el-table-column>
          <el-table-column prop="codeTS" label="HS编码" width="96"></el-table-column>
          <el-table-column prop="gName" label="海关商品名称" width=""></el-table-column>
          <el-table-column prop="gModel" label="海关规格型号" width="160"></el-table-column>
          <el-table-column prop="ciqName" label="检验检疫名称" width=""></el-table-column>
        </el-table>
      </div>
      <div class="goodBox" v-else>
        <p>从商品归类列表中查询到了下列商品，请选中：</p>
        <el-table
          size="mini"
          :data="goodData"
          height="400"
          highlight-current-row
          border
          style="width: 100%">
          <el-table-column
            align="center"
            width="55">
            <template slot-scope="scope">
              <el-radio v-model="goodRadio" :label="scope.$index+1"></el-radio>
            </template>
          </el-table-column>
          <el-table-column prop="codeTS" label="商品编号" width="96"></el-table-column>
          <el-table-column prop="gName" label="商品名称" width=""></el-table-column>
          <el-table-column prop="noteS" label="备注" width=""></el-table-column>
        </el-table>
      </div>
      <div slot="footer" style="text-align:center">
        <el-button @click="choiseGood()" type="primary">确认</el-button>
        <el-button @click="goodDialog=false;">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
/* eslint-disable */
import request from '@/utils/request'
// import * as utilsIndex from '@/utils'
import { getDictionary } from '@/api/common'
import { dateFormat, GetQueryString, isEmptyObject } from '@/utils'
import * as api from '@/api/entry/entry'
import { getToken } from '@/utils/auth'
import ActionButtons from '@/views/entry/EntryEdit/ActionButtons'
import XFormatter from '@/directives/x-formatter'
import { getFormatter } from '@/directives/x-formatter/formatters'

const uploadAction = process.env.VUE_APP_BASE_API + '/entry/customs/upload/file'
const filesApi = process.env.VUE_APP_BASE_API + '/entry/files'
export default {
  name: 'EntryEdit',
  components: { ActionButtons },
  directives: {
    XFormatter
  },
  customOption: {
    documentKeyDownFn: () => ''
  },
  props: {
    isAudit: Boolean, // qingxiangchen:是否审查中(业务端要用到，请不要删除！)
    hideAside: Boolean, // 隐藏右侧表单
    seqNo: {
      type: String,
      default: ''
    }
  },
  data () {
    let dateRes = (rule, value, callback) => {
      let reg = /^[0-2][0-9][0-9][0-9](0[1-9]|1[0-2])(0?[1-9]|[12][0-9]|3[01])$/
      if (value.match(reg) === null || value.length !== 8) {
        callback(new Error('日期格式不正确'))
      }
    }
    let numCus = (rule, value, callback) => {
      if ((parseInt(this.feeMon) === 1 && this.codeId === 'feeRate') || (parseInt(this.proMon) === 1 && this.codeId === 'insurRate') || (parseInt(this.otherMon) === 1 && this.codeId === 'otherRate')) {
        let num = parseFloat(value)
        if (num < 0.0001 || num > 99) {
          if (this.codeId === 'feeRate') {
            this.fromData.feeRate = ''
          } else if (this.codeId === 'insurRate') {
            this.fromData.insurRate = ''
          } else if (this.codeId === 'otherRate') {
            this.fromData.otherRate = ''
          }
          callback(new Error('录入范围值0.0001到99'))
        }
      } else if ((parseInt(this.feeMon) === 2 && this.codeId === 'feeRate') || (parseInt(this.proMon) === 2 && this.codeId === 'insurRate') || (parseInt(this.otherMon) === 2 && this.codeId === 'otherRate')) {
        let reg = /^[1-9]\d{0,9}(\.\d{0,4})?$/
        if (!reg.test(value)) {
          if (this.codeId === 'feeRate') {
            this.fromData.feeRate = ''
          } else if (this.codeId === 'insurRate') {
            this.fromData.insurRate = ''
          } else if (this.codeId === 'otherRate') {
            this.fromData.otherRate = ''
          }
          callback(new Error('整数最多录入10位，小数点后最多录入4位'))
        }
      } else if ((parseInt(this.feeMon) === 3 && this.codeId === 'feeRate') || (parseInt(this.proMon) === 3 && this.codeId === 'insurRate') || (parseInt(this.otherMon) === 3 && this.codeId === 'otherRate')) {
        let reg = /^[1-9]\d{0,11}(\.\d{0,4})?$/
        if (!reg.test(value)) {
          if (this.codeId === 'feeRate') {
            this.fromData.feeRate = ''
          } else if (this.codeId === 'insurRate') {
            this.fromData.insurRate = ''
          } else if (this.codeId === 'otherRate') {
            this.fromData.otherRate = ''
          }
          callback(new Error('整数最多录入12位，小数点后最多录入4位'))
        }
      }
    }
    let groCus = (rule, value, callback) => {
      if (this.codeId === 'grossWet' || this.codeId === 'netWt') {
        if (parseFloat(value) < 1) {
          callback(new Error('不足1请按1填写'))
        } else if (parseFloat(this.fromData.grossWet) < parseFloat(this.fromData.netWt)) {
          callback(new Error('净重不能大于毛重'))
        }
      } else {
        callback()
      }
    }
    let licenseNoRule = (rule, value, callback) => {
      if (value.length > 0) {
        let reg = /^[a-zA-Z0-9-]{7,20}$/g
        if (!reg.test(value)) {
          this.fromData.licenseNo = ''
          callback(new Error('许可证号格式错误'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    let containerWtRule = (rule, value, callback) => {
      let reg = /^[1-9]?\d{0,12}(\.\d{0,4})?$/
      if (!reg.test(value)) {
        this.fromData.containerWt = ''
        callback(new Error('小数点前最多录入13位，小数点后最多录入4位'))
      } else {
        callback()
      }
    }
    let gQty = (rule, value, callback) => {
      let reg = /^[1-9]?\d{0,13}(\.\d{0,5})?$/
      if (!reg.test(value)) {
        this.fromData.gQty = ''
        callback(new Error('小数点前最多录入14位，小数点后最多录入5位'))
        this.$refs.gQty.focus()
      } else {
        // if (value !== this.oldGQty && this.fromData.declPrice && this.fromData.declTotal) {
        //   this.gQtyFlag = true
        // } else {
        this.$refs.gUnit.focus()
        callback()
        // }
      }
      setTimeout(() => {
        this.$refs.sonDataForm.clearValidate()
      }, 1500)
    }
    let declPrice = (rule, value, callback) => {
      let reg = /^[1-9]?\d{0,13}(\.\d{0,4})?$/
      if (!reg.test(value)) {
        this.fromData.declPrice = ''
        callback(new Error('小数点前最多录入14位，小数点后最多录入4位'))
      } else {
        callback()
      }
      setTimeout(() => {
        this.$refs.sonDataForm.clearValidate()
      }, 1500)
    }
    let declTotal = (rule, value, callback) => {
      let reg = /^[1-9]?\d{0,14}(\.\d{0,2})?$/
      if (!reg.test(value)) {
        this.fromData.declTotal = ''
        callback(new Error('小数点前最多录入15位，小数点后最多录入2位'))
      } else {
        // if (value !== this.oldGQty && this.fromData.declPrice && this.fromData.declTotal) {
        //   this.gQtyFlag = true
        // } else {
        //   this.$refs.gUnit.focus()
        //   callback()
        // }
        callback()
      }
      setTimeout(() => {
        this.$refs.sonDataForm.clearValidate()
      }, 1500)
    }
    return {
      disabledList: [], // 被禁用的字段列表
      loadingGenerateEdocRealation: false,
      upLoadHeaders: {
        'userToken': this.$store.getters.token || getToken() || ''
      },
      uploadAction,
      filesApi,
      // 下拉
      dictionaryValue: 'DOC_HEAD_CHECK_TYPE',
      optionDictionary: {},
      oid: '', // 表头oid
      codeId: '',
      submitState: 0, // 提交状态
      inEditStat: false, // 是否处于编辑状态
      tradeCodeSccFlag: false, // 境内收发货人弹窗
      tradeCodeSccList: [], // 境内收发货人弹窗列表
      otherPackingType: [], // 其他包装弹窗列表数据
      packOpenFlag: false, // 其他包装弹窗标识
      bussniessMatterFlag: false, // 业务事项弹窗标识
      otherMatterFlag: false, // 其他事项弹窗标识
      companyEntryFlag: false, // 公司资质弹窗标识
      userFlag: false, // 使用人窗标识
      specilBussniessFlag: false, // 特殊业务弹窗标识
      declareKeyFlag: false, // 申报要素弹窗标识
      ciqCodeFlag: false, // 检验检疫标号弹窗标识
      ciqCodeFlagIsHand: false, // 检验检疫标号弹窗标识是否为手动触发
      toggleBodyFlag: false, // 表体检验检疫隐藏标识
      goodsSpecFlag: false, // 检疫检验产品规格
      goodsAttrFlag: false, // 货物属性弹窗标识
      productQuaFlag: false, // 产品资质弹窗标识
      dangerGoodsFlag: false, // 危险货物弹窗标识
      noteSFlag: false, // 备注弹窗标识
      markNoFlag: false, // 唛码弹窗标识
      markNoUpdateFlag: false, // 唛码上传弹窗标识
      goodsEnFlag: false, // 英文名称弹窗标识
      viewImgFlag: false, // 预览图片标识
      gQtyFlag: false, // 修改单价弹窗
      acGQty: 1, // 默认选中
      bussniessMatter: [], // 业务事项弹窗数据
      specilBussniess: [], // 特殊业务事项弹窗数据
      entryCopList: [], // 编辑企业资质表格数据
      selectEntryCopList: [], // 企业资质已选择表格数据
      entryComCount: 0, // 企业资质列表展示索引
      noteTextArea: '', // 备注弹窗数据
      markNoTextArea: '',
      markNoFile: {},
      markNoFileList: [], // 唛码上传图片文件列表
      declareKey: [],
      contacts: '', // 单位联系人
      contactsPhone: '', // 单位联系人电话
      contactsList: [], // 单位联系人列表
      selectContactsArr: [], // 已选择的联系人列表
      certBillName: [], // 检验鸡翼申报要素弹窗列表
      certBillNameBackDate: [], // 后台返回数据
      specDeclFlagText: '',
      goodsEnName: [], // 修改商品英文弹窗数据
      ciqGoodsList: [], // 检疫检验商品列表数据
      ciqGoodRadio: 1, // 检验检疫编码选中radio
      licList: [], // 编辑许可弹窗列表数据
      selectLicListArr: [], // 选中的列表数据
      vinFlag: false, // 编辑vin弹窗标识
      vinData: { // vin弹窗字段
        vinNo: '',
        billLadDate: '',
        qualityQgp: '',
        motorNo: '',
        vinCode: '',
        chassisNo: '',
        invoiceNo: '',
        invoiceNum: '',
        prodCnnm: '',
        prodEnnm: '',
        modelEn: '',
        pricePerUnit: ''
      },
      vinList: [], // vin列表数组
      selectVinListArr: [], // vin 列表已选数组
      selectGoodsPropArr: [],
      goodsNoflag: false, // 商品项号关系
      selectGoodsNoArr: [], // 已选中的商品项号关系
      selectAppEntryArr: [], // 已选中检疫检疫签证的数组
      selectEnameListArr: [], // 已选中英文
      currentEntryCopRow: {}, // 当前选中的企业资质
      currentContactRow: {}, // 当前选中的企业资质
      currentRow: {}, // 当前选中的表体row
      currentBoxRow: {}, // 当前选中的集装箱row
      currentCoreRow: {}, // 当前选中的单证row
      currentLicRow: {}, // 当前选中的许可证row
      currentVinRow: {}, // 当前选中的VINrow
      currentEcoRow: {}, // 当前选中的原产地对应关row
      certFlag: false, // 随附单据弹窗标识
      certList: [], // 编辑随附单据列表
      selectCertListArr: [], // 已选择随附单据数组
      eDocFileList: [], // 已上传随附单据数组
      eDocFilData: [], // 上传文件的数据
      markNoFilData: {}, // 标记唛已上传文件数据
      ecoFlag: false,
      ecoData: {
        decGNO: '',
        ecoGNO: ''
      },
      ecoList: [],
      selectEcoListArr: [],
      goodElementArr: [], // 商品要素数组
      multipleSelection: [],
      selOtherPackingArr: [], // 其他包装数组
      oldGQty: '',
      // 所有下拉用的数据都在 commonData
      commonData: {
        customMaster: [],
        iePort: [],
        trafMode: [],
        tradeMode: [],
        cutMode: [],
        tradeCountry: [],
        distinatePort: [],
        districtCode: [],
        destCode: [],
        origPlaceCode: [],
        transMode: [],
        feeMark: [],
        feeCurr: [],
        insurMark: [],
        insurCurr: [],
        otherMark: [],
        otherCurr: [],
        wrapType: [],
        tradeAreaCode: [],
        pItimes1: [],
        pItimes2: [],
        pItimes3: [],
        containerMd: [],
        docuCode: [],
        entryType: [],
        goodType: [],
        goodEnt: [],
        gUnit: [],
        tradeCurr: [],
        destinationCountry: [],
        originCountry: [],
        dutyMode: [],
        entyPortCode: [],
        despPortCode: [],
        orgCode: [],
        vsaOrgCode: [],
        inspOrgCode: [],
        purpOrgCode: [],
        correlationReasonFlag: [],
        origBoxFlag: [],
        lclFlag: [],
        entQualifTypeCode: [],
        licTypeCode: [],
        useTo: [],
        noDangFlag: [],
        dangPackType: [],
        edocCode: [],
        billType: []
      },
      // 所有下拉需要请求的数据 都在backData, 字段跟上面的commonData一样，都在backData里面的数据处理后会存到backData
      backData: {
        customMaster: [],
        iePort: [],
        trafMode: [],
        tradeMode: [],
        cutMode: [],
        tradeCountry: [],
        distinatePort: [],
        districtCode: [],
        destCode: [],
        origPlaceCode: [],
        transMode: [],
        feeMark: [],
        feeCurr: [],
        insurMark: [],
        insurCurr: [],
        otherMark: [],
        otherCurr: [],
        wrapType: [],
        pItimes1: [],
        pItimes2: [],
        pItimes3: [],
        containerMd: [],
        docuCode: [],
        entryType: [],
        goodType: [],
        goodEnt: [],
        gUnit: [],
        specialbussData: [],
        goodsPropList: [],
        tradeCurr: [],
        destinationCountry: [],
        originCountry: [],
        dutyMode: [],
        tradeAreaCode: [],
        entyPortCode: [],
        despPortCode: [],
        orgCode: [],
        vsaOrgCode: [],
        inspOrgCode: [],
        purpOrgCode: [],
        correlationReasonFlag: [],
        origBoxFlag: [],
        lclFlag: [],
        entQualifTypeCode: [],
        licTypeCode: [],
        useTo: [],
        noDangFlag: [],
        dangPackType: [],
        edocCode: [],
        billType: []
      },
      elmLoading: false,
      loading: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
      loading8: false,
      loading9: false,
      loading10: false,
      loading11: false,
      loading12: false,
      showIns: false, // 切换显示报检面板开关
      AiCheckMsg: {}, // 智能审查表头字段提示
      AiBodyCheckMsg: {}, // 智能审查表体字段提示
      AiBodyCheckGNo: {}, // 智能审查表体编号
      fromData: {
        ieFlag: '', // 进出口标识
        customMaster: '', // 申报地海关
        chkStatus: '', // 报关状态
        cusCiqNo: '', // 关联关检号
        seqNo: '', // 预录入统一编号
        realSeqNo: '', // 统一编号
        preEntryId: '', // 预录入统一编号(废弃)
        entryId: '', // 海关编号
        iePort: '', // 进口口岸
        manualNo: '', // 备案号
        contrNo: '', // 合同协议号
        // ieDate: this.getDataNum(), // 进口日期
        ieDate: '', // 进口日期
        dclTime: '', // 申报日期
        tradeCode: '', // 境内收发货人
        tradeCodeScc: '', // 编码
        tradeName: '', // 名称
        overseasConsignorCode: '', // 境外收发货人-进口
        overseasConsignorEname: '', // 境外收发货人名称-进口
        overseasConsigneeCode: '', // 境外收发货人-出口
        overseasConsigneeEname: '', // 境外收发货人名称-出口
        ownerCode: '', // 消费使用单位
        ownerCodeScc: '', // 编码
        ownerName: '', // 名称
        agentCode: '', // 申报单位
        agentCodeScc: '', // 编码
        agentName: '', // 名称
        trafMode: '', // 运输方式
        trafName: '', // 运输工具名称
        voyNo: '', // 航次号
        billNo: '', // 提运单号
        tradeMode: '', // 监管方式
        cutMode: '', // 征免性质
        licenseNo: '', // 许可证号
        tradeCountry: '', // 启运国
        distinatePort: '', // 装货港
        transMode: '', // 成交方式
        feeMark: '', // 运费单位
        feeRate: '', // 运费， 单位为率的时候0.0001到99
        feeCurr: '', // 币制， 单位为率的时候不能填
        insurMark: '', // 保费单位
        insurRate: '', // 运费， 单位为率的时候0.0001到99
        insurCurr: '', // 币制， 单位为率的时候不能填
        otherMark: '', // 杂费单位
        otherRate: '', // 运费， 单位为率的时候0.0001到99
        otherCurr: '', // 币制， 单位为率的时候不能填
        packNo: '', // 件数
        wrapType: '', // 包装种类
        otherPacks: '', // 其他包装
        grossWet: '', // 毛重
        netWt: '', // 净重
        tradeAreaCode: '', // 贸易国
        entyPortCode: '', // 入境口岸/离境口岸
        goodsPlace: '', // 物品存放地
        despPortCode: '', // 启运港
        promiseItmes: '', // 特殊关系 最终需要组合3个
        pItimes1: '',
        pItimes2: '',
        pItimes3: '',
        containerNo: '', // 集装箱数 ************ 自定义的
        mtpckEndprdMarkcd: '', // 料件成品标志
        entryType: '', // 报关单类型
        acmpForm: '', // 随附单证 ************ 自定义的
        noteS: '', // 备注
        markNo: 'N/M', // 标记唛码
        orgCode: '', // 检验检疫受理机关
        vsaOrgCode: '', // 领证机关
        inspOrgCode: '', // 口岸检验检疫机关
        despDate: '', // 启运日期
        bLNo: '', // B/L号
        purpOrgCode: '', // 目的地检验检疫机关
        correlationNo: '', // 关联号码
        correlationReasonFlag: '', // 关联理由
        origBoxFlag: '', // 原集装箱标识
        specDeclFlag: '', // 特种业务标识
        type: '', // 单据类型
        chkSurety: '', // 担保验放标志
        domesticConsigneeEname: '', // 境内收货人名称（外文）
        overseasConsignorCname: '', // 境外发货人中文名称
        overseasConsignorAddr: '', // 境外发货人地址
        cmplDschrgDt: '', // 卸毕日期
        entQualifTypeCode: '',
        entQualifNo: '',
        edocCode: '',
        edocCodeNo: '',
        billType: '',
        declareKeyText: '',
        inInspCode: '', // 境内检验检疫编码
        outInspCode: '', // 生产销售单位检验检疫编码
        unitInspCode: '', // 申报单位
        approveType: '', // 审阅状态
        approvePer: '', // 审阅人
        approveTime: '', //审阅时间
        approveNote: '', //审阅原因
        /* ***************以上是表头字段**************************** */
        gNo: 1, // 商品序号
        contrItem: '',
        codeTS: '',
        gName: '',
        ciqCode: '', // 检验检疫编码
        ciqName: '', // 检验检疫编码文本
        gModel: '',
        gQty: '',
        gUnit: '',
        declPrice: '',
        declTotal: '',
        tradeCurr: '',
        firstQty: '',
        firstUnit: '',
        firstUnitName: '',
        exgVersion: '',
        goodsAttr: '',
        goodsAttrText: '',
        exgNo: '',
        destinationCountry: '',
        secondQty: '',
        secondUnit: '',
        secondUnitName: '',
        originCountry: '',
        districtCode: '', // 境内目的地-境内货源地
        destCode: '', // 目的地代码（进口）
        origPlaceCode: '', // 产地代码 (出口)
        dutyMode: '',
        useTo: '',
        noDangFlag: '',
        unCode: '',
        dangName: '',
        dangPackType: '',
        dangPackSpec: '',
        goodType: '', // 规格型号参数
        goodEnt: '',
        goodSave: '',
        goodOther: '',
        goodGint: '',
        goodCas: '',
        goodPt: '',
        goodLast: '',
        goodsSpecText: '',
        stuff: '', // 以下9个为检验检疫货物的规格
        prodValidDt: '',
        prodQgp: '',
        engManEntCnm: '',
        goodsSpec: '',
        goodsModel: '',
        goodsBrand: '',
        produceDate: '',
        prodBatchNo: '',
        mnufctrRegno: '',
        mnufctrRegName: '',
        licTypeCode: '', // 以下为编辑许可证的字段
        licenceNo: '',
        licWrtofDetailNo: '',
        licWrtofQty: '',
        declGoodsEname: '', // 商品英文名称
        backRule: '1', // 返填规则
        goodsGrossWet: '', // 商品毛重
        goodsNetWt: '', // 商品净重
        goodsPackNo: '', // 商品件数
        /* ***************以上是表体字段**************************** */
        containerId: '', // 集装箱号
        containerMd: '', // 集装箱规格
        goodsNo: '', // 商品项号关系
        lclFlag: '', // 拼箱标识
        containerWt: '', // 集装箱自重
        docuCode: '', // 单证代码
        certCode: '', // 单证编码
        entryFreeTxt: {
          relId: '',
          relManNo: '',
          bonNo: '',
          cusFie: '',
          voyNo: ''
        },
        declPriceTotal: '',
        gQtyTotal: '',
        firstQtyTotal: '',
        secondQtyTotal: ''
      },
      mainRules: { // 主表校验规制
        manualNo: [
          { min: 12, max: 12, message: '备案号12位数', trigger: 'blur' }
        ],
        tradeCodeScc: [
          { min: 18, max: 18, message: '企业社会信用代码长度为18位', trigger: 'blur' }
        ],
        ieDate: [
          { validator: dateRes, trigger: 'blur' }
        ],
        tradeCode: [
          { min: 10, max: 10, message: '企业海关编码长度为10位', trigger: 'blur' }
        ],
        ownerCodeScc: [
          { min: 18, max: 18, message: '企业社会信用代码长度为18位', trigger: 'blur' }
        ],
        ownerCode: [
          { min: 9, max: 10, message: '企业海关编码长度为10位', trigger: 'blur' }
        ],
        agentCodeScc: [
          { min: 18, max: 18, message: '企业社会信用代码长度为18位', trigger: 'blur' }
        ],
        agentCode: [
          { min: 9, max: 10, message: '企业海关编码长度为10位', trigger: 'blur' }
        ],
        licenseNo: [
          { validator: licenseNoRule, trigger: 'blur' }
        ],
        feeRate: [
          { validator: numCus, trigger: 'blur' }
        ],
        insurRate: [
          { validator: numCus, trigger: 'blur' }
        ],
        otherRate: [
          { validator: numCus, trigger: 'blur' }
        ],
        grossWet: [
          { validator: groCus, trigger: 'blur' }
        ],
        netWt: [
          { validator: groCus, trigger: 'blur' }
        ],
        relManNo: [
          { min: 12, max: 12, message: '关联备案号只能为12位', trigger: 'blur' }
        ],
        gQty: [
          { validator: gQty, trigger: 'blur' }
        ],
        declPrice: [
          { validator: declPrice, trigger: 'blur' }
        ],
        declTotal: [
          { validator: declTotal, trigger: 'blur' }
        ],
        containerWt: [
          { validator: containerWtRule, trigger: 'blur' }
        ]
      },
      tab: false, // 是否需要切换
      focIndex: -1,
      dealType: -1, // 成交方式
      feeMon: -1, // 运费单位
      proMon: -1, // 保费单位
      otherMon: -1, // 杂费单位
      ecThing: -1,
      dialogVisible: false,
      seqActive: false,
      boxData: [
        /*
        { num: 1, type: 1, province: 1 },
        { num: 2, type: 2, province: 2 },
        { num: 3, type: 3, province: 3 }
        */
      ], // 集装箱
      seletBoxData: [], // 被多选选中的集装箱数据
      coreData: [
        /*
        { id: 1, num: 1 },
        { id: 2, num: 2 },
        { id: 3, num: 3 }
        */
      ],
      seleCoreData: [], // 被多选选中的单证代码数据
      sonData: [],
      sonStat: false,
      seleSonData: [], // 被多选选中的表体数据
      boxStat: -1, // 集装箱编辑状态
      corStat: -1, // 单证编辑状态
      goodDialog: false, // 商品选择窗口
      goodDialogHistory: false, // 商品选择窗口-历史记录
      goodDialogHistoryKeyword: false, // 商品选择窗口-历史记录
      goodRadio: 1,
      goodData: [], // 商品编号请求回来的数据
      ruleType: false, // 商品规格弹框元素
      goodNum: '',
      goodName: '',
      goodObj: {
        type: '',
        out: '',
        save: '',
        other: '',
        gint: '',
        cas: '',
        ptype: '',
        size: ''
      },
      routeQuery: {}
    }
  },
  computed: {
    releEntryId () {
      if (this.fromData.entryId) {
        return this.fromData.entryId
      } else {
        return this.fromData.seqNo
      }
    },
    // 报关单字段是否被禁用
    hasDisabled () {
      return fieldName => {
        return this.disabledList.includes(fieldName)
      }
    },
    // 禁用"上传单一窗口"
    disabledUpload () {
      // 参数"uploadable"（是否可以使用"上传单一窗口"），如果存在，则默认值为'true'
      const uploadable = (this.$route.query || {}).uploadable
      return typeof uploadable === 'undefined' ? this.isReadonly
        : (uploadable + '' === 'false' || !['', 'S', 1].includes(this.fromData.chkStatus))
    },
    // 报关单是否只读
    isReadonly () {
      // this.fromData.chkStatus(报关单状态) = '':（可编辑,可申报）, 'S':暂存（可编辑,可申报）, 1:（可编辑,可申报）
      const queryD = this.$route.query || {}
      return queryD.readonly + '' === 'true' || !['', 'S', 1].includes(this.fromData.chkStatus)
    },
    // 审阅是否只读
    isApprove () {
      const approve = (this.$route.query || {}).approve
      return typeof approve === 'undefined' ? this.isReadonly
        : (approve + '' === 'false')
    },
    queryParams () {
      return this.$route.query || {}
    },
    hasAuth () {
      // auth=back返回
      return (auth) => {
        return ((this.$route.query || {}).auth || '').split(',').includes(auth)
      }
    },
    feeDisabled: function () { // 运费禁用标识
      if (this.fromData.ieFlag === 'I') {
        if (this.dealType === '1' || this.dealType === '2') {
          return true
        }
      } else {
        if (this.dealType === '3' || this.dealType === '4') {
          return true
        }
      }
    },
    insurDisabled: function () { // 保险费禁用标识
      if (this.fromData.ieFlag === 'I') {
        if (this.dealType === '1' || this.dealType === '4') {
          return true
        }
      } else {
        if (this.dealType === '3' || this.dealType === '2') {
          return true
        }
      }
    },
    // 计算商品规格
    goodElement: function () {
      let maxIndex = 0
      let str = ''
      this.goodElementArr.forEach((el, index, arr) => {
        if (this.fromData['goodElement_' + index] && this.fromData['goodElement_' + index].length > 0 && index >= maxIndex) {
          maxIndex = index
        }
      })
      if (this.goodElementArr.length >= maxIndex + 1) {
        for (let i = 0; i < maxIndex + 1; i++) {
          if (i === maxIndex) {
            str = str + this.fromData['goodElement_' + i]
          } else {
            str = str + this.fromData['goodElement_' + i] + '|'
          }
        }
      }
      return str
    },
    companyEnterprise: function () {
      return this.entryCopList[this.entryComCount] ? this.entryCopList[this.entryComCount].entQualifTypeCode : ''
    },
    companyCategory: function () {
      return this.entryCopList[this.entryComCount] ? this.entryCopList[this.entryComCount].entQualifTypeName : ''
    },
    userInfo: function () {
      const copGbCode = GetQueryString('copGbCode')
      return copGbCode ? { copGbCode } : this.$store.getters.userInfo
    },
    eDocState: function () {
      if (this.catchId('entryType') === 'M' && this.fromData.seqNo && this.fromData.customMaster) {
        return false
      } else {
        return true
      }
    },
    downMarkNo: function () {
      return isEmptyObject(this.markNoFile)
    }
  },
  watch: {
    bussniessMatter: function (newVal, oldVal) {
      if (newVal.includes('ZB') && !oldVal.includes('ZB')) {
        if (oldVal.includes('Z')) {
          this.bussniessMatter.splice(this.bussniessMatter.indexOf('Z'), 1)
        }
      }
      if (newVal.includes('Z') && !oldVal.includes('Z')) {
        if (oldVal.includes('ZB')) {
          this.bussniessMatter.splice(this.bussniessMatter.indexOf('ZB'), 1)
        }
      }
    },
    // 返填申报要素checkbox
    certBillNameBackDate (val) {
      let textArr = []
      for (let i = 0; i < this.certBillName.length; i++) {
        for (let j = 0; j < val.length; j++) {
          if (this.certBillName[i].id === val[j].appCertCode) {
            this.certBillName[i].applOri = val[j].applOri
            this.certBillName[i].applCopyQuan = val[j].applCopyQuan
            if (this.$refs.certBillTable) {
              this.$refs.certBillTable.toggleRowSelection(this.certBillName[i], true)
            }
            textArr.push(this.certBillName[i].text)
          }
        }
      }
      this.fromData.declareKeyText = textArr.join(',')
    },
    'fromData.promiseItmes': function (val) {
      this.fromData.pItimes1 = this.catchTextByCode('pItimes1', val.substring(0, 1))
      this.fromData.pItimes2 = this.catchTextByCode('pItimes2', val.substring(1, 2))
      this.fromData.pItimes3 = this.catchTextByCode('pItimes3', val.substring(2))
    },
    'fromData.specDeclFlag': function (val) {
      if (val) {
        let arr = val.split('')
        this.specDeclFlagText = arr.map(e => {
          e = this.catchTextByCode('specialbussData', e)
          return e
        }).join(',')
      }
    },
    'fromData.goodsAttr': function (val) {
      if (val) {
        let arr = val.split(',')
        this.fromData.goodsAttrText = arr.map(e => {
          e = this.catchTextByCode('goodsPropList', e)
          return e
        }).join(',')
      } else {
        this.fromData.goodsAttrText = ''
      }
    },
    boxData (val) {
      if (val.length === 0) {
        this.fromData.containerNo = ''
      } else {
        let num = 0
        val.forEach(e => {
          num = num + parseInt(e.containerNm)
        })
        if (isNaN(num)) {
          num = 0
        }
        this.fromData.containerNo = num
      }
      for (let i = 0; i < val.length; i++) {
        val[i].index = i + 1
      }
    },
    coreData (val) {
      if (val.length === 0) {
        this.fromData.acmpForm = ''
      } else {
        let str = ''
        for (let i = 0; i < val.length; i++) {
          str = str + val[i].docuCode + ','
        }
        str = str.substring(0, str.length - 1)
        this.fromData.acmpForm = str
      }
      for (let i = 0; i < val.length; i++) {
        val[i].index = i + 1
      }
    },
    'fromData.licenseNo': function (val) {
      if (val.length === 2 || val.length === 5) {
        this.fromData.licenseNo = val + '-'
      }
      if (val.length === 3 && val.indexOf('-') < 0) {
        let n2 = val.substring(2, val.length)
        let n1 = val.substring(0, 2)
        this.fromData.licenseNo = n1 + '-' + n2
      }
      if (val.length === 6 && val.split('-').length === 2) {
        let n2 = val.substring(5, val.length)
        let n1 = val.substring(0, 5)
        this.fromData.licenseNo = n1 + '-' + n2
      }
    },
    'fromData.customMaster': function () {
      this.inEditStat = true
      this.commonData.customMaster = this.dispose(this.backData.customMaster)
    },
    'fromData.iePort': function () {
      this.inEditStat = true
      this.commonData.iePort = this.dispose(this.backData.iePort)
    },
    'fromData.trafMode': function () {
      this.inEditStat = true
      this.commonData.trafMode = this.dispose(this.backData.trafMode)
    },
    'fromData.tradeMode': function (val) {
      this.inEditStat = true
      this.commonData.tradeMode = this.dispose(this.backData.tradeMode)
    },
    'fromData.cutMode': function () {
      this.inEditStat = true
      this.commonData.cutMode = this.dispose(this.backData.cutMode)
    },
    'fromData.tradeCountry': function () {
      this.inEditStat = true
      this.commonData.tradeCountry = this.dispose(this.backData.tradeCountry)
    },
    'fromData.distinatePort': function () {
      this.inEditStat = true
      this.commonData.distinatePort = this.dispose(this.backData.distinatePort)
    },
    'fromData.districtCode': function () {
      this.inEditStat = true
      this.commonData.districtCode = this.dispose(this.backData.districtCode)
    },
    'fromData.destCode': function () {
      this.inEditStat = true
      this.commonData.destCode = this.dispose(this.backData.destCode)
    },
    'fromData.origPlaceCode': function () {
      this.inEditStat = true
      this.commonData.origPlaceCode = this.dispose(this.backData.origPlaceCode)
    },
    'fromData.transMode': function (val) {
      this.inEditStat = true
      this.commonData.transMode = this.dispose(this.backData.transMode)
    },
    'fromData.feeMark': function () {
      this.inEditStat = true
      this.commonData.feeMark = this.dispose(this.backData.feeMark)
    },
    'fromData.feeCurr': function () {
      this.inEditStat = true
      this.commonData.feeCurr = this.dispose(this.backData.feeCurr)
    },
    'fromData.insurMark': function () {
      this.inEditStat = true
      this.commonData.insurMark = this.dispose(this.backData.insurMark)
    },
    'fromData.insurCurr': function () {
      this.inEditStat = true
      this.commonData.insurCurr = this.dispose(this.backData.insurCurr)
    },
    'fromData.otherMark': function () {
      this.inEditStat = true
      this.commonData.otherMark = this.dispose(this.backData.otherMark)
    },
    'fromData.otherCurr': function () {
      this.inEditStat = true
      this.commonData.otherCurr = this.dispose(this.backData.otherCurr)
    },
    'fromData.wrapType': function (val) {
      this.inEditStat = true
      this.commonData.wrapType = this.dispose(this.backData.wrapType)
    },
    'fromData.tradeAreaCode': function (val) {
      this.inEditStat = true
      this.commonData.tradeAreaCode = this.dispose(this.backData.tradeAreaCode)
    },
    'fromData.pItimes1': function (val) {
      this.inEditStat = true
      this.commonData.pItimes1 = this.dispose(this.backData.pItimes1)
      if (parseInt(this.ecThing) === 0) {
        this.fromData.pItimes2 = '否'
      }
    },
    'fromData.pItimes2': function (val) {
      this.inEditStat = true
      this.commonData.pItimes2 = this.dispose(this.backData.pItimes2)
    },
    'fromData.pItimes3': function (val) {
      this.inEditStat = true
      this.commonData.pItimes3 = this.dispose(this.backData.pItimes3)
    },
    'fromData.containerMd': function (val) {
      this.inEditStat = true
      this.commonData.containerMd = this.dispose(this.backData.containerMd)
    },
    'fromData.docuCode': function (val) {
      this.inEditStat = true
      this.commonData.docuCode = this.dispose2(this.backData.docuCode)
    },
    'fromData.entryType': function (val) {
      this.inEditStat = true
      this.commonData.entryType = this.dispose(this.backData.entryType)
    },
    goodDialog (val) {
      this.goodRadio = 1
    },
    'fromData.goodType': function (val) {
      this.inEditStat = true
      this.commonData.goodType = this.dispose2(this.backData.goodType)
    },
    'fromData.goodEnt': function (val) {
      this.inEditStat = true
      this.commonData.goodEnt = this.dispose2(this.backData.goodEnt)
    },
    goodPt (val) {

    },
    'fromData.gUnit': function (val) {
      this.inEditStat = true
      this.commonData.gUnit = this.dispose(this.backData.gUnit)
    },
    'fromData.tradeCurr': function () {
      this.inEditStat = true
      this.commonData.tradeCurr = this.dispose(this.backData.tradeCurr)
    },
    'fromData.destinationCountry': function (val) {
      this.inEditStat = true
      this.commonData.destinationCountry = this.dispose(this.backData.destinationCountry)
    },
    'fromData.originCountry': function (val) {
      this.inEditStat = true
      this.commonData.originCountry = this.dispose(this.backData.originCountry)
    },
    'fromData.dutyMode': function (val) {
      this.inEditStat = true
      this.commonData.dutyMode = this.dispose(this.backData.dutyMode)
    },
    'sonData': function (val) {
      // this.fromData.gNo = this.sonData.length + 1
      this.clearTableBody()
      for (let i = 0; i < val.length; i++) {
        val[i].index = i + 1
      }
    },
    'fromData.entyPortCode': function (val) {
      this.inEditStat = true
      this.commonData.entyPortCode = this.dispose(this.backData.entyPortCode)
    },
    'fromData.despPortCode': function (val) {
      this.inEditStat = true
      this.commonData.despPortCode = this.dispose(this.backData.despPortCode)
    },
    'fromData.orgCode': function (val) {
      this.inEditStat = true
      this.commonData.orgCode = this.dispose(this.backData.orgCode)
    },
    'fromData.vsaOrgCode': function (val) {
      this.inEditStat = true
      this.commonData.vsaOrgCode = this.dispose(this.backData.vsaOrgCode)
    },
    'fromData.inspOrgCode': function (val) {
      this.inEditStat = true
      this.commonData.inspOrgCode = this.dispose(this.backData.inspOrgCode)
    },
    'fromData.purpOrgCode': function (val) {
      this.inEditStat = true
      this.commonData.purpOrgCode = this.dispose(this.backData.purpOrgCode)
    },
    'fromData.correlationReasonFlag': function (val) {
      this.inEditStat = true
      this.commonData.correlationReasonFlag = this.dispose(this.backData.correlationReasonFlag)
    },
    'fromData.origBoxFlag': function (val) {
      this.inEditStat = true
      this.commonData.origBoxFlag = this.dispose(this.backData.origBoxFlag)
    },
    'fromData.lclFlag': function (val) {
      this.inEditStat = true
      this.commonData.lclFlag = this.dispose(this.backData.lclFlag)
    },
    'fromData.entQualifTypeCode': function (val) {
      this.inEditStat = true
      this.commonData.entQualifTypeCode = this.dispose(this.backData.entQualifTypeCode)
    },
    'fromData.licTypeCode': function (val) {
      this.inEditStat = true
      this.commonData.licTypeCode = this.dispose(this.backData.licTypeCode)
    },
    'fromData.useTo': function (val) {
      this.inEditStat = true
      this.commonData.useTo = this.dispose(this.backData.useTo)
    },
    'fromData.noDangFlag': function (val) {
      this.inEditStat = true
      this.commonData.noDangFlag = this.dispose(this.backData.noDangFlag)
    },
    'fromData.dangPackType': function (val) {
      this.inEditStat = true
      this.commonData.dangPackType = this.dispose(this.backData.dangPackType)
    },
    'fromData.edocCode': function (val) {
      this.inEditStat = true
      this.commonData.edocCode = this.dispose(this.backData.edocCode)
    },
    'fromData.billType': function (val) {
      this.inEditStat = true
      this.commonData.billType = this.dispose(this.backData.billType)
    }
  },
  methods: {
    // 金额格式化为千位分隔符
    numberFormatter (cellValue) {
      return getFormatter('number')(cellValue)
    },
    // 获取智能审查风险项
    setAiCheckFields (data) {
      this.clearAiCheckMsg()
      if (data) {
        if (data.entryAI) {
          data.entryAI.map(item => {
            if (item.fieldNames) {
              if (item.fieldNames[0]) {
                if (this.AiBodyCheckMsg[item.fieldNames[1]]) {
                  let val = this.AiBodyCheckMsg[item.fieldNames[1]] + '<br/>' + item.message
                  this.$set(this.AiBodyCheckMsg, item.fieldNames[1], val)
                } else {
                  this.$set(this.AiBodyCheckMsg, item.fieldNames[1], item.message)
                }
                this.$set(this.AiBodyCheckGNo, item.fieldNames[1], item.fieldNames[0])
              } else {
                this.$set(this.AiCheckMsg, item.fieldNames[1], item.message)
              }
            }
          })
        }
        if (data.entryLogic) {
          data.entryLogic.map(item => {
            if (item.fieldNames) {
              if (item.fieldNames[0]) {
                if (this.AiBodyCheckMsg[item.fieldNames[1]]) {
                  let val = this.AiBodyCheckMsg[item.fieldNames[1]] + '<br/>' + item.message
                  this.$set(this.AiBodyCheckMsg, item.fieldNames[1], val)
                } else {
                  this.$set(this.AiBodyCheckMsg, item.fieldNames[1], item.message)
                }
                this.$set(this.AiBodyCheckGNo, item.fieldNames[1], item.fieldNames[0])
              } else {
                this.$set(this.AiCheckMsg, item.fieldNames[1], item.message)
              }
            }
          })
        }
      }
    },
    clearAiCheckMsg () {
      for (let key in this.AiCheckMsg) {
        this.AiCheckMsg[key] = ''
      }
      for (let key in this.AiBodyCheckMsg) {
        this.AiBodyCheckMsg[key] = ''
      }
      for (let key in this.AiBodyCheckGNo) {
        this.AiBodyCheckGNo[key] = ''
      }
    },
    toPackingList () {
      this.$router.push({
        path: '/entry/PackingList',
        query: this.routeQuery
      })
    },
    changeDeclTotal () {
      this.gQtyFlag = true
    },
    handleGenerateEdocRealation () {
      this.loadingGenerateEdocRealation = true
      api.generateEdocRealation({
        seqNo: this.fromData.seqNo,
        portNo: this.catchId('customMaster')
      }).then(res => {
        this.$message.success('随附单证生成成功!')
        this.loadingGenerateEdocRealation = false
      }).catch(e => {
        this.loadingGenerateEdocRealation = false
      })
    },
    // 根据正则重新设置对象字段的值
    resetValue (obj, field, regexp = /[^\d]/g, replacement = '') {
      obj[field] = regexp instanceof RegExp ? (obj[field] + '').replace(regexp, replacement) : regexp
    },
    cancel () {
      this.$store.dispatch('tagsView/delView', this.$router.currentRoute)
      let parentPath = {
        I: 'importEntryList',
        E: 'exportEntryList'
      }
      this.$router.push({
        path: `/entry/${parentPath[this.fromData.ieFlag]}`
      })
    },
    changeDecl (type) {
      if (type === 1) { // 修改单价
        if (this.fromData.declTotal && this.fromData.gQty) {
          this.fromData.declPrice = Math.round(this.fromData.declTotal / this.fromData.gQty * 10000) / 10000
        }
        this.$refs.declTotal.focus()
      } else if (type === 3) { // 修改数量时修改总价
        if (this.fromData.gQty && this.fromData.declPrice) {
          this.fromData.declTotal = Math.round(this.fromData.gQty * this.fromData.declPrice * 100) / 100
        }
        this.$refs.gUnit.focus()
      }
      this.gQtyFlag = false
    },
    getDataByCodeScc (codeScc, data1, data2, data3) {
      this.loading = true
      api.getRegCoCgacAndName(this.fromData[codeScc]).then(res => {
        this.fromData[data1] = res.data.regCoCgac // 海关编码
        this.fromData[data2] = res.data.intlRegNum // 检验检疫机构代码
        this.fromData[data3] = res.data.entName // 机构中文名称
        this.loading = false
      }).catch(e => {
        this.fromData[data1] = ''
        this.fromData[data2] = ''
        this.fromData[data3] = ''
        this.$message.error('社会信用代码不存在')
        this.loading = false
      })
    },
    getDataByEntName (fieldName, data1, data2, data3) {
      this.loading = true
      request({
        url: `/entry/entry/entrycusent/getEntByName?entName=${this.fromData[fieldName]}`,
        method: 'get'
      }).then(res => {
        this.fromData[data1] = res.data.copGbCode // 18位社会信用代码
        this.fromData[data2] = res.data.regCoCgac // 海关编码
        this.fromData[data3] = res.data.intlRegNum // 检验检疫机构代码
        this.loading = false
      }).catch(e => {
        this.fromData[data1] = ''
        this.fromData[data2] = ''
        this.fromData[data3] = ''
        this.$message.error('企业不存在')
        this.loading = false
      })
    },
    getDataByCode (code, data1, data2, data3) {
      this.loading = true
      api.getCusent(this.fromData[code]).then(res => {
        this.fromData[data1] = res.data.copGbCode // 社会信用代码
        this.fromData[data2] = res.data.intlRegNum // 检验检疫机构代码
        this.fromData[data3] = res.data.entName // 机构中文名称
        this.loading = false
      }).catch(e => {
        this.fromData[data1] = ''
        this.fromData[data2] = ''
        this.fromData[data3] = ''
        this.$message.error('海关编码不存在')
        this.loading = false
      })
    },
    handleEntryUpload () {
      api.entrySubmit(this.fromData.seqNo).then(() => {
        this.$message.success('上传成功')
        this.$emit('upload', this.getSeqNo()) // qingxiangchen: 成功上传到单一窗口的回调（业务端要用到，请不要删除！）
      }).catch(e => {
        this.$message.error(e.data[0].message)
      })
    },
    getSeqNo () {
      return this.fromData.seqNo
    },
    addEntry () {
      this.$confirm('未暂存的数据将会消失').then(() => {
        this.$emit('init')
      })
    },
    changeDate (str) {
      if (str === 'cmplDschrgDt') {
        this.saveAppEntry() // 保存检疫检验签证申报要素
      } else {
        this.$refs[str].focus()
      }
    },
    beEdocUpload (file) {
      const isPDF = file.type === 'application/pdf'
      const isLt4M = file.size / 1024 / 1024 < 4
      if (!isPDF) {
        this.$message.error('上传文件只能是 PDF 格式')
      }
      if (!isLt4M) {
        this.$message.error('上传文件大小不能超过 4MB')
      }
      if (!isLt4M) {
        this.$message.error('上传文件大小不能超过 4MB')
      }
      return isPDF && isLt4M
    },
    clearEdoc () {
      this.fromData.edocCode = ''
      this.fromData.edocCodeNo = ''
      this.eDocFilData = []
      this.$refs.edocUpload.clearFiles()
    },
    deleteEdoc (index, row) {
      if (row.oid) {
        this.$confirm('确认删除？').then(() => {
          request({
            url: '/entry/entry/entryEdocRealation/list/' + row.oid + '/delete',
            method: 'get'
          }).then(res => {
            this.getEdocList()
          }).catch((e) => {
          })
        })
      } else {
        this.certList = this.certList.filter(el => el !== row)
        this.eDocFilData = this.eDocFilData.filter(el => el !== row)
      }
    },
    getEdocList () {
      request({
        url: '/entry/entry/entryEdocRealation/selectList?seqNo=' + this.fromData.seqNo,
        method: 'get'
      }).then(res => {
        this.certList = res.data
        this.eDocFilData = []
      }).catch((e) => {
      })
    },
    uploadCert () {
      if (this.eDocFilData.length === 0) {
        this.$message.error('没有未保存的文件')
      } else {
        request({
          // url: '/entry/entry/entryEdocRealation/list/add',
          url: '/entry/entry/entryEdocRealation/list/addBatch',
          method: 'post',
          data: this.eDocFilData
        }).then(res => {
          this.clearEdoc()
          this.getEdocList()
        }).catch((e) => {
        })
      }
    },
    getEdocId () {
      if (this.fromData.edocCode === '') {
        this.fromData.edocCodeNo = ''
        return
      }
      let params = {
        portNo: this.catchId('customMaster'),
        typeCode: this.catchId('edocCode')
      }
      if (this.certList.findIndex(el => el.edocCode === params.typeCode) >= 0) {
        this.fromData.edocCode = ''
        this.fromData.edocCodeNo = ''
        document.getElementById('edocCode').focus()
        this.$message.warning('这个类别的文件已经存在，请在列表中删除后再操作！')
        return
      }
      request({
        url: '/entry/entry/entryEdocRealation/getEdocID',
        params: params,
        method: 'get'
      }).then(res => {
        this.fromData.edocCodeNo = res.data
      }).catch((e) => {
      })
    },
    eDocSuccessUpload (response, file, fileLis) {
      if (file.response.code === 1) {
        const d = {
          seqNo: this.fromData.seqNo,
          edocId: this.fromData.edocCodeNo,
          edocCode: this.catchId('edocCode'),
          opNote: '',
          edocFomatType: 'US',
          edocCopId: file.response.data.newFileName,
          edocSize: file.size
        }
        this.eDocFilData.push(d)
        this.certList.push(d)
      } else {
        this.$message.error(file.response.message)
      }
      this.fromData.edocCode = ''
      this.fromData.edocCodeNo = ''
      document.getElementById('edocCode').focus()
      this.$refs.edocUpload.clearFiles()
    },
    getMrakNoAtt () {
      if (this.fromData.seqNo) {
        request({
          url: '/entry/entry/entryMarkLob/selectList?seqNo=' + this.fromData.seqNo,
          method: 'get'
        }).then(res => {
          if (res.data.length > 0) {
            this.markNoFile = res.data[res.data.length - 1]
          } else {
            this.markNoFile = {}
          }
        }).catch((e) => {
        })
      }
    },
    beMarkNoUpload (file) {
      if (this.fromData.seqNo.length === 0) {
        this.$message.error('请先保存表头')
        return false
      }
      if (!isEmptyObject(this.markNoFile)) {
        this.$message.error('请先删除已上传图片')
        return false
      }
      let isFileType = false
      let fileArr = ['image/jpg', 'image/gif', 'image/png', 'image/bmp', 'image/jpeg']
      for (let i = 0; i < fileArr.length; i++) {
        if (fileArr[i] === file.type) {
          isFileType = true
          break
        }
      }
      const isLt1M = file.size / 1024 / 1024 < 1
      if (!isFileType) {
        this.$message.error('上传文件只能是 jpg/jpeg/gif/png/bmp 格式')
      }
      if (!isLt1M) {
        this.$message.error('上传文件大小不能超过 1MB')
      }
      return isFileType && isLt1M
    },
    markNoSuccessUpload (response, file, fileLis) {
      let idx = response.data.newFileName.lastIndexOf('.')
      this.markNoFilData = file
      let params = {
        seqNo: this.fromData.seqNo,
        attachName: this.markNoFilData.name,
        attachType: response.data.newFileName.substring(idx + 1),
        attachment: this.markNoFilData.response.data.fileAddr
      }
      request({
        url: '/entry/entry/entryMarkLob/list/add',
        params: params,
        method: 'get'
      }).then(res => {
        this.$message.success('上传成功')
        this.getMrakNoAtt()
      }).catch((e) => {
      })
    },
    viewMarkNoAtt () {
      if (isEmptyObject(this.markNoFile)) {
        this.$message.error('当前没有上传的图片')
      } else {
        this.viewImgFlag = true
      }
    },
    deleteMarkNoAtt () {
      if (isEmptyObject(this.markNoFile)) {
        this.$message.error('当前没有上传的图片')
      } else {
        this.$confirm('确认删除？').then(() => {
          request({
            url: '/entry/entry/entryMarkLob/list/' + this.markNoFile.oid + '/delete',
            method: 'get'
          }).then(res => {
            this.$message.success('删除成功')
            this.getMrakNoAtt()
          }).catch((e) => {
          })
        }).catch()
      }
    },
    markNoSuccessRemove () {
      this.markNoFilData = {}
    },
    catchTextInColumn (row, column, cellValue, index) {
      if (column.property === 'containerMd') {
        return this.catchTextByCode('containerMd', cellValue)
      } else if (column.property === 'lclFlag') {
        return this.catchTextByCode('lclFlag', cellValue)
      } else if (column.property === 'gUnit') {
        return this.catchTextByCode('gUnit', cellValue)
      } else if (column.property === 'tradeCurr') {
        return this.catchTextByCode('tradeCurr', cellValue)
      } else if (column.property === 'originCountry') {
        return this.catchTextByCode('originCountry', cellValue)
      } else if (column.property === 'destinationCountry') {
        return this.catchTextByCode('destinationCountry', cellValue)
      } else if (column.property === 'dutyMode') {
        return this.catchTextByCode('dutyMode', cellValue)
      } else if (column.property === 'licTypeCode') {
        return this.catchTextByCode('licTypeCode', cellValue)
      } else if (column.property === 'edocCode') {
        return this.catchTextByCode('edocCode', cellValue)
      }
    },
    changeThousandSeparatorInColumn (row, column, cellValue, index) {
      if (column.property === 'declTotal' ||
        column.property === 'declPrice') {
        return this.numberFormatter(cellValue)
      }
    },
    saveCiqGoodModel () {
      let labelArr = ['stuff', 'prodValidDt', 'prodQgp', 'engManEntCnm', 'goodsSpec', 'goodsModel', 'goodsBrand', 'produceDate', 'prodBatchNo']
      let valArr = []
      if (this.ieFlag === 'E') {
        labelArr.push('mnufctrRegno')
        labelArr.push('mnufctrRegName')
      }
      labelArr.forEach(e => {
        if (this.fromData[e] && this.fromData[e].length > 0 && this.fromData[e].length !== undefined) {
          valArr.push(this.fromData[e])
        }
      })
      this.fromData.goodsSpecText = valArr.join(';')
      this.goodsSpecFlag = false
    },
    toggleEntryCount (type) {
      if (type === 0) {
        if (this.entryComCount + 1 === this.entryCopList.length) {
          this.$message.error('已经是最后一条')
          return false
        }
        this.entryComCount++
      } else if (type === 1) {
        if (this.entryComCount - 1 < 0) {
          this.$message.error('已经是第一条')
          return false
        }
        this.entryComCount--
      }
    },
    tableRowClassName (obj) {
      // obj.row.index = obj.rowIndex // 把每一行的索引放进row
      if (obj.row.checkResult === 1) {
        return 'warning-row_one'
      } else if (obj.row.checkResult === 2) {
        return 'warning-row_two'
      } else if (obj.row.checkResult === 3) {
        return 'warning-row_all'
      }
      return ''
    },
    openNoteS () {
      this.noteTextArea = this.fromData.noteS
      this.noteSFlag = true
    },
    saveNoteS () {
      this.fromData.noteS = this.noteTextArea
      this.noteSFlag = false
    },
    openMarkNo () {
      this.markNoTextArea = this.fromData.markNo
      this.markNoFlag = true
    },
    openMarkNoUpdate () {
      this.markNoUpdateFlag = true
    },
    saveMarkNo () {
      this.fromData.markNo = this.markNoTextArea
      this.markNoFlag = false
    },
    saveOtherPacking () {
      let arr = []
      if (this.selOtherPackingArr.length > 0) {
        this.selOtherPackingArr.forEach(el => {
          arr.push(el.id)
        })
        this.fromData.otherPacks = arr.join(',')
      } else {
        this.fromData.otherPacks = ''
      }
      this.packOpenFlag = false
    },
    saveBussniessMatter () {
      // SW-税单无纸化 ZB-自主报税 Z-自报自缴 SZ-水中运转 YS-担保验放
      let arr = this.bussniessMatter || []
      if (arr.includes('YS')) { // 担保验放单独保存 不影响其他取值逻辑
        this.fromData.chkSurety = 1
        arr.splice(arr.indexOf('YS'), 1)
      } else {
        this.fromData.chkSurety = 0
      }
      if (arr.length === 1) {
        this.fromData.type = arr[0]
      } else if (arr.length === 2) {
        if (arr.includes('SW') && arr.includes('Z')) {
          this.fromData.type = 'ZW'
        } else if (arr.includes('SW') && arr.includes('ZB')) {
          this.fromData.type = 'ZC'
        }
      }
      if (arr.length === 0) {
        this.fromData.type = ''
      }
      this.bussniessMatterFlag = false
    },
    saveSpecilBussniess () {
      let arr = []
      this.specilBussniess.forEach(item => {
        arr.push(item)
      })
      this.fromData.specDeclFlag = arr.join('')
      this.specilBussniessFlag = false
    },
    focusInputInOpen (str) {
      this.$nextTick(() => {
        this.$refs[str].focus()
        if (str === 'entQualifTypeCode' && this.fromData.seqNo) {
          this.getEntryCopList()
        } else if (str === 'contacts' && this.fromData.seqNo) {
          this.getContactsList()
        } else if (str === 'licTypeCode' && this.fromData.seqNo) {
          this.getLicList()
        } else if (str === 'edocCode') {
          this.getEdocList()
        } else if (str === 'vinNo') {
          this.getVinList()
        } else if (str === 'decGNO') {
          this.getEcoList()
        }
      })
    },
    openDialog (str) {
      document.activeElement.blur() // 请手动触发的按钮失去焦点
      if (str === 'ciqGoodsList' && this.fromData.codeTS) {
        this.ciqGoodRadio = 1
        request({
          url: '/cod/entry/entrycusent/getRegCoCgacAndName?copGbCode=' + this.fromData.codeTS,
          method: 'get'
        }).then(res => {
          this.ciqGoodsList = res.data
        }).catch((e) => {
        })
      } else if (str === 'otherPacks') {
        this.$nextTick(() => {
          // 返填其他包装
          let val = this.fromData.otherPacks
          if (val && val.length > 0) {
            let arr = val.split(',')
            for (let i = 0; i < this.otherPackingType.length; i++) {
              for (let j = 0; j < arr.length; j++) {
                if (this.otherPackingType[i].id === arr[j]) {
                  this.$refs.otherpacks.toggleRowSelection(this.otherPackingType[i], true)
                }
              }
            }
          }
        })
      } else if (str === 'specilBussniess') {
        this.$nextTick(() => {
          // 返填特殊标识
          this.specilBussniess = this.fromData.specDeclFlag.split('')
        })
      } else if (str === 'goodsAttr') {
        this.$nextTick(() => {
          // 返填商品属性
          let arr = this.backData.goodsPropList
          let val = this.fromData.goodsAttr.split(',')
          for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < val.length; j++) {
              if (arr[i].id === val[j]) {
                this.$refs.goodsAttrTable.toggleRowSelection(arr[i], true)
              }
            }
          }
        })
      } else if (str === 'bussniessMatter') {
        this.$nextTick(() => {
          // 返填业务事项
          let arr = []
          if (this.fromData.chkSurety === 1) {
            arr.push('YS')
          }
          if (this.fromData.type === 'ZW') {
            arr = arr.concat(['SW', 'Z'])
          } else if (this.fromData.type === 'ZC') {
            arr = arr.concat(['SW', 'ZB'])
          } else {
            if (this.fromData.type) {
              arr.push(this.fromData.type)
            }
          }
          this.bussniessMatter = arr
        })
      }
    },
    getEntryCopList () {
      request({
        url: '/entry/entry/entryCopLimit/selectEntryCopLimitList?seqNo=' + this.fromData.seqNo,
        method: 'get'
      }).then(res => {
        res.data.forEach(item => {
          item.entQualifTypeName = this.catchTextByCode('entQualifTypeCode', item.entQualifTypeCode)
        })
        this.entryCopList = res.data
      }).catch((e) => {
      })
    },
    selectEntryCopRow (row) {
      this.currentEntryCopRow = row
      this.$refs.entryCopTable.toggleRowSelection(row)
      this.fromData.entQualifNo = row.entQualifNo
      this.fromData.entQualifTypeCode = row.entQualifTypeName
    },
    addEntryCopList () {
      this.fromData.entQualifNo = ''
      this.fromData.entQualifTypeCode = ''
      this.currentEntryCopRow = {}
      this.$refs.entQualifTypeCode.focus()
    },
    saveEntryCopList () {
      if (!this.fromData.seqNo) {
        this.$message.error('请先保存表头')
        return false
      } else if (this.fromData.entQualifTypeCode === '') {
        this.$message.error('企业资质类别不能为空')
        this.$refs.entQualifTypeCode.focus()
        return false
      } else if (this.fromData.entQualifNo === '') {
        this.$message.error('企业资质编号不能为空')
        this.$refs.entQualifNo.focus()
        return false
      }
      let url = '/entry/entry/entryCopLimit/list/add'
      let params = {
        seqNo: this.fromData.seqNo,
        etpsPreentNo: this.fromData.seqNo,
        entQualifNo: this.fromData.entQualifNo,
        entQualifTypeCode: this.catchId('entQualifTypeCode')
      }
      if (!isEmptyObject(this.currentEntryCopRow)) {
        for (let i = 0; i < this.entryCopList.length; i++) {
          if (this.entryCopList[i].entQualifNo === this.fromData.entQualifNo && this.currentEntryCopRow.entQualifNo !== this.entryCopList[i].entQualifNo) {
            this.$message.error('企业资质编号不能重复')
            return
          }
        }
        url = '/entry/entry/entryCopLimit/list/update'
        params.oid = this.currentEntryCopRow.oid
      } else {
        for (let i = 0; i < this.entryCopList.length; i++) {
          if (this.entryCopList[i].entQualifNo === this.fromData.entQualifNo) {
            this.$message.error('企业资质编号不能重复')
            return
          }
        }
      }
      this.loading5 = true
      request({
        url: url,
        params: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.loading5 = false
        this.addEntryCopList()
        this.getEntryCopList()
      }).catch((e) => {
      })
    },
    deleteEntryCopList () {
      if (this.selectEntryCopList.length === 0) {
        this.$message.error('至少选择一条数据')
        return
      }
      this.$confirm('确认删除？').then(() => {
        let arr = []
        let params = ''
        this.selectEntryCopList.forEach(el => {
          arr.push(el.oid)
        })
        params = arr.join(',')
        request({
          url: '/entry/entry/entryCopLimit/list/deleteByList?idList=' + params,
          method: 'get'
        }).then(res => {
          this.$message({
            showClose: true,
            message: '删除',
            type: 'success'
          })
          this.addEntryCopList()
          this.getEntryCopList()
          this.selectEntryCopList = []
        }).catch((e) => {
        })
      })
    },
    addContacts () {
      this.contacts = ''
      this.contactsPhone = ''
      this.currentContactRow = {}
      this.$refs.contacts.focus()
    },
    selectContactRow (row) {
      this.currentContactRow = row
      this.$refs.contactTable.toggleRowSelection(row)
      this.contacts = row.useOrgPersonCode
      this.contactsPhone = row.useOrgPersonTel
    },
    getContactsList () {
      if (this.fromData.seqNo) {
        request({
          url: '/entry/entry/entryUser/selectEntryUserList?seqNo=' + this.fromData.seqNo,
          method: 'get'
        }).then(res => {
          this.contactsList = res.data
        }).catch((e) => {
        })
      }
    },
    saveContacts () {
      if (!this.fromData.seqNo) {
        this.$message.error('请先保存表头')
        return false
      } else if (this.contacts === '') {
        this.$message.error('使用单位联系人不能为空')
        this.$refs.contacts.focus()
        return false
      } else if (this.contactsPhone === '') {
        this.$message.error('使用单位联系电话不能为空')
        this.$refs.contactsPhone.focus()
        return false
      }
      let url = '/entry/entry/entryUser/list/add'
      let params = {
        seqNo: this.fromData.seqNo,
        etpsPreentNo: this.fromData.seqNo,
        useOrgPersonCode: this.contacts,
        useOrgPersonTel: this.contactsPhone
      }
      if (!isEmptyObject(this.currentContactRow)) {
        url = '/entry/entry/entryUser/list/update'
        params.oid = this.currentContactRow.oid
      }
      this.loading6 = true
      request({
        url: url,
        params: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.addContacts()
        this.getContactsList()
        this.loading6 = false
      }).catch((e) => {
        this.loading6 = false
      })
    },
    deleteContacts () {
      if (this.selectContactsArr.length === 0) {
        this.$message.error('至少选择一条数据')
        return
      }
      this.$confirm('确定要删除').then(() => {
        let arr = []
        let params = ''
        this.selectContactsArr.forEach(el => {
          arr.push(el.oid)
        })
        params = arr.join(',')
        request({
          url: '/entry/entry/entryUser/list/deleteByList?idList=' + params,
          method: 'get'
        }).then(res => {
          this.$message({
            showClose: true,
            message: '删除',
            type: 'success'
          })
          this.addContacts()
          this.getContactsList()
          this.selectContactsArr = []
        }).catch((e) => {
        })
      }).catch((e) => {
      })
    },
    selectCertList (selection, row) {
      this.selectCertListArr = selection
    },
    savegoodsEnName () {
      let arr = []
      let str = ''
      if (this.selectEnameListArr.length > 0) {
        this.selectEnameListArr.forEach(item => {
          if (item.gEname && item.gNo) {
            arr.push(item.gNo + '-' + item.gEname)
          }
          str = arr.join(',')
        })
      } else {
        str = ''
      }
      this.fromData.declGoodsEname = str
      this.goodsEnFlag = false
    },
    selectAppEntryList (selection, row) {
      this.selectAppEntryArr = selection
    },
    getAppEntry () {
      if (this.fromData.seqNo) {
        request({
          url: '/entry/entry/entryRequestCert/selectEntryRequestCertList?seqNo=' + this.fromData.seqNo,
          method: 'get'
        }).then(res => {
          this.certBillNameBackDate = res.data
        }).catch((e) => {
        })
      }
    },
    saveAppEntry () {
      if (!this.fromData.seqNo) {
        this.$message.error('请先保存表头')
        return false
      }
      this.loading7 = true
      let arr = []
      let params = {}
      if (this.selectAppEntryArr.length > 0) {
        let flag = this.selectAppEntryArr.every(el => {
          return el.applOri !== '' && el.applCopyQuan !== '' && parseInt(el.applOri) > 0 && parseInt(el.applCopyQuan) > 0
        })
        if (!flag) {
          this.$message.error('正本/副本数量不能小于1')
          return false
        }
        this.selectAppEntryArr.forEach(item => {
          arr.push({
            appCertCode: item.id,
            applOri: item.applOri,
            applCopyQuan: item.applCopyQuan
          })
        })
        params = {
          seqNo: this.fromData.seqNo,
          jasonEntryRequestCert: JSON.stringify(arr)
        }
      } else {
        params = {
          seqNo: this.fromData.seqNo
        }
      }
      request({
        url: '/entry/entry/entryRequestCert/list/insertBatchData',
        data: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.loading7 = false
        this.declareKeyFlag = false
        this.getAppEntry()
      }).catch((e) => {
        this.loading7 = false
      })
    },
    addLicList () {
      this.fromData.licTypeCode = ''
      this.fromData.licenceNo = ''
      this.fromData.licWrtofDetailNo = ''
      this.fromData.licWrtofQty = ''
      this.currentLicRow = {}
      this.$refs.licTypeCode.focus()
    },
    deleteLicList () {
      if (this.selectLicListArr.length === 0) {
        this.$message.error('至少选择一条数据')
        return
      }
      this.$confirm('确定删除').then(() => {
        let arr = []
        let params = ''
        this.selectLicListArr.forEach(el => {
          arr.push(el.oid)
        })
        params = arr.join(',')
        request({
          url: '/entry/entry/entryGoodsLimit/list/deleteByList?idList=' + params,
          method: 'get'
        }).then(res => {
          this.$message({
            showClose: true,
            message: '删除',
            type: 'success'
          })
          this.selectLicListArr = []
          this.currentLicRow = {}
          this.getLicList()
          this.addLicList()
        }).catch((e) => {
        })
      })
    },
    selectLicRow (row, event, column) {
      this.currentLicRow = row
      this.$refs.licTable.toggleRowSelection(row)
      this.fromData.licTypeCode = this.catchTextByCode('licTypeCode', row.licTypeCode)
      this.fromData.licenceNo = row.licenceNo
      this.fromData.licWrtofDetailNo = row.licWrtofDetailNo
      this.fromData.licWrtofQty = row.licWrtofQty
    },
    saveLicList () {
      if (!this.fromData.seqNo) {
        this.$message.error('请先保存表头')
        return false
      } else if (this.fromData.licTypeCode === '') {
        this.$message.error('许可证类别代码不可为空')
        this.$refs.licTypeCode.focus()
        return false
      } else if (this.fromData.licenceNo === '') {
        this.$message.error('许可证编号不可为空')
        this.$refs.licenceNo.focus()
        return false
      }
      let url = '/entry/entry/entryGoodsLimit/list/add'
      let params = {
        seqNo: this.fromData.seqNo,
        etpsPreentNo: this.fromData.seqNo,
        goodsNo: this.fromData.gNo,
        licTypeCode: this.catchId('licTypeCode'),
        licenceNo: this.fromData.licenceNo,
        licWrtofDetailNo: this.fromData.licWrtofDetailNo,
        licWrtofQty: this.fromData.licWrtofQty
      }
      if (!isEmptyObject(this.currentLicRow)) {
        for (let i = 0; i < this.licList.length; i++) {
          if (this.licList[i].licenceNo === this.fromData.licenceNo && this.currentLicRow.licenceNo !== this.licList[i].licenceNo) {
            this.$message.error('许可证编号不能重复')
            return
          }
        }
        url = '/entry/entry/entryGoodsLimit/list/update'
        params.oid = this.currentLicRow.oid
      } else {
        for (let i = 0; i < this.licList.length; i++) {
          if (this.licList[i].licenceNo === this.fromData.licenceNo) {
            this.$message.error('许可证编号不能重复')
            return
          }
        }
      }
      this.loading8 = true
      request({
        url: url,
        params: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.loading8 = false
        this.addLicList()
        this.getLicList()
      }).catch((e) => {
        this.loading8 = false
      })
    },
    getLicList () {
      if (this.fromData.seqNo) {
        let params = {
          seqNo: this.fromData.seqNo,
          goodsNo: this.fromData.gNo
        }
        request({
          url: '/entry/entry/entryGoodsLimit/selectList',
          params: params,
          method: 'get'
        }).then(res => {
          this.licList = res.data
        }).catch((e) => {
        })
      }
    },
    openVin () {
      if (JSON.stringify(this.currentLicRow) === '{}') {
        this.$message.error('请选中一条许可证数据')
        return
      }
      this.productQuaFlag = false
      setTimeout(() => {
        this.vinFlag = true
      }, 500)
    },
    addVinList () {
      this.vinData.vinNo = ''
      this.vinData.billLadDate = ''
      this.vinData.qualityQgp = ''
      this.vinData.motorNo = ''
      this.vinData.vinCode = ''
      this.vinData.chassisNo = ''
      this.vinData.invoiceNo = ''
      this.vinData.invoiceNum = ''
      this.vinData.prodCnnm = ''
      this.vinData.prodEnnm = ''
      this.vinData.modelEn = ''
      this.vinData.pricePerUnit = ''
      this.currentVinRow = {}
      this.$refs.vinNo.focus()
    },
    deleteVinList () {
      if (this.selectVinListArr.length === 0) {
        this.$message.error('至少选择一条数据')
        return
      }
      this.$confirm('确定删除').then(() => {
        let arr = []
        let params = ''
        this.selectVinListArr.forEach(el => {
          arr.push(el.oid)
        })
        params = arr.join(',')
        request({
          url: '/entry/entry/entryGoodsLimitVin/list/deleteByList?idList=' + params,
          method: 'get'
        }).then(res => {
          this.$message({
            showClose: true,
            message: '删除',
            type: 'success'
          })
          this.selectVinListArr = []
          this.getVinList()
          this.addVinList()
        }).catch((e) => {
        })
      })
    },
    getVinList () {
      if (this.fromData.seqNo) {
        let params = {
          seqNo: this.fromData.seqNo,
          licenceNo: this.fromData.licenceNo
        }
        request({
          url: '/entry/entry/entryGoodsLimitVin/selectList',
          params: params,
          method: 'get'
        }).then(res => {
          if (res.data.length > 0) {
            res.data.forEach(el => {
              el.billLadDate = dateFormat(el.billLadDate)
            })
          }
          this.vinList = res.data
        }).catch((e) => {
        })
      }
    },
    selectVinRow (row, event, column) {
      this.currentVinRow = row
      this.$refs.vinTable.toggleRowSelection(row)
      this.vinData.vinNo = row.vinNo
      this.vinData.billLadDate = row.billLadDate
      this.vinData.qualityQgp = row.qualityQgp
      this.vinData.motorNo = row.motorNo
      this.vinData.vinCode = row.vinCode
      this.vinData.chassisNo = row.chassisNo
      this.vinData.invoiceNo = row.invoiceNo
      this.vinData.invoiceNum = row.invoiceNum
      this.vinData.prodCnnm = row.prodCnnm
      this.vinData.prodEnnm = row.prodEnnm
      this.vinData.modelEn = row.modelEn
      this.vinData.pricePerUnit = row.pricePerUnit
    },
    saveVinList () {
      if (!this.fromData.seqNo) {
        this.$message.error('请先保存表头')
        return false
      }
      this.loading9 = true
      let url = 'entry/entry/entryGoodsLimitVin/list/add'
      let params = {
        seqNo: this.fromData.seqNo,
        etpsPreentNo: this.fromData.seqNo,
        licTypeCode: this.catchId('licTypeCode'),
        licenceNo: this.fromData.licenceNo,
        vinNo: this.vinData.vinNo,
        billLadDate: this.vinData.billLadDate,
        qualityQgp: this.vinData.qualityQgp,
        motorNo: this.vinData.motorNo,
        vinCode: this.vinData.vinCode,
        chassisNo: this.vinData.chassisNo,
        invoiceNo: this.vinData.invoiceNo,
        invoiceNum: this.vinData.invoiceNum,
        prodCnnm: this.vinData.prodCnnm,
        prodEnnm: this.vinData.prodEnnm,
        modelEn: this.vinData.modelEn,
        pricePerUnit: this.vinData.pricePerUnit
      }
      if (!isEmptyObject(this.currentVinRow)) {
        url = 'entry/entry/entryGoodsLimitVin/list/update'
        params.oid = this.currentVinRow.oid
      }
      request({
        url: url,
        data: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.addVinList()
        this.getVinList()
        this.loading9 = false
      }).catch((e) => {
        this.loading9 = false
      })
    },
    selectGoodsProp (section, select) {
      this.selectGoodsPropArr = section
    },
    saveGoodsProp () {
      if (this.selectGoodsPropArr.length > 7) {
        this.$message.error('货物属性最多只能勾选7个')
        return false
      }
      let arr1 = []
      this.selectGoodsPropArr.forEach(item => {
        arr1.push(item.id)
      })
      this.fromData.goodsAttr = arr1.join(',')
      this.goodsAttrFlag = false
    },
    saveGoodsNo () {
      let arr = []
      for (let i = 0; i < this.selectGoodsNoArr.length; i++) {
        arr.push(this.selectGoodsNoArr[i].index)
      }
      this.fromData.goodsNo = arr.join(',')
      this.goodsNoflag = false
    },
    selectEnameList (section, select) {
      this.selectEnameListArr = section
    },
    openProductQua () {
      if (JSON.stringify(this.currentRow) === '{}') {
        this.$message.error('请先选择一条商品数据')
        return
      }
      this.productQuaFlag = true
    },
    openEco () {
      let row = this.currentCoreRow
      let code = row.docuCode
      if (JSON.stringify(row) === '{}') {
        this.$message.error('请先选择一条商品数据')
        return
      }
      if (code === 'Y' || code === 'E' || code === 'R' || code === 'F' || code === 'J') {
        this.ecoFlag = true
      } else {
        this.$message.error('单证代码不是Y/E/R/F/J')
      }
    },
    selectEcoRow (row) {
      this.currentEcoRow = row
      this.$refs.ecoTable.toggleRowSelection(row)
      this.ecoData.decGNO = row.decGNo
      this.ecoData.ecoGNO = row.ecoGNo
    },
    getEcoList () {
      let params = {
        seqNo: this.fromData.seqNo,
        ecoCertNo: this.currentCoreRow.certCode
      }
      request({
        url: '/entry/entry/entryEcoRelation/selectentryEcoRelationList',
        params: params,
        method: 'get'
      }).then(res => {
        this.ecoList = res.data
      }).catch((e) => {
      })
    },
    addEcoList () {
      this.ecoData.decGNO = ''
      this.ecoData.ecoGNO = ''
      this.currentEcoRow = {}
      this.$refs.decGNO.focus()
    },
    saveEcoList () {
      if (parseInt(this.ecoData.decGNO) > this.sonData.length) {
        this.$message.error('输入报关单商品序号不在范围内')
        this.$refs.decGNO.focus()
        return false
      }
      let url = '/entry/entry/entryEcoRelation/list/add'
      let params = {
        seqNo: this.fromData.seqNo,
        etpsPreentNo: this.fromData.seqNo,
        certType: this.currentCoreRow.docuCode,
        ecoCertNo: this.currentCoreRow.certCode,
        decGNo: this.ecoData.decGNO,
        ecoGNo: this.ecoData.ecoGNO,
        extendFiled: ''
      }
      if (!isEmptyObject(this.currentEcoRow)) {
        for (let i = 0; i < this.ecoList.length; i++) {
          // console.log(this.ecoList[i].decGNo === this.ecoData.decGNO)
          // console.log(this.currentEcoRow.decGNo !== this.ecoList[i].decGNo)
          if (this.ecoList[i].decGNo === this.ecoData.decGNO && this.currentEcoRow.decGNo !== this.ecoList[i].decGNo) {
            this.$message.error('报关单商品序号不能重复')
            return
          }
        }
        params.oid = this.currentEcoRow.oid
        url = '/entry/entry/entryEcoRelation/list/update'
      }
      request({
        url: url,
        params: params,
        method: 'post'
      }).then(res => {
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.addEcoList()
        this.getEcoList()
      }).catch((e) => {
      })
    },
    deleteEcoList () {
      if (this.selectEcoListArr.length === 0) {
        this.$message.error('至少选择一条数据')
        return
      }
      this.$confirm('确定删除').then(() => {
        let arr = []
        let params = ''
        this.selectEcoListArr.forEach(el => {
          arr.push(el.oid)
        })
        params = arr.join(',')
        request({
          url: '/entry/entry/entryEcoRelation/list/deleteByList?idList=' + params,
          method: 'get'
        }).then(res => {
          this.$message({
            showClose: true,
            message: '删除',
            type: 'success'
          })
          this.addEcoList()
          this.getEcoList()
          this.selectEcoListArr = []
        }).catch((e) => {
        })
      })
    },
    toggleIns () {
      this.showIns = !this.showIns
    },
    toggleBody () {
      this.toggleBodyFlag = !this.toggleBodyFlag
    },
    getGoodElement () {
      // this.fromData.gModel = ''
      let gModelArr = this.fromData.gModel.split('|')
      request({
        url: '/cod_cus/codMerchElement/findByCodeTs?codeTs=' + this.fromData.codeTS,
        method: 'post'
      }).then(res => {
        this.goodElementArr = res.data || []
        if (this.goodElementArr.length) {
          this.goodElementArr.forEach((el, index, arr) => {
            this.$set(this.fromData, 'goodElement_' + index, gModelArr[index] || '')
            // this.$set(this.fromData, 'goodElement_' + index, '')
            if (el.elementCode === 'goodType' || el.elementCode === 'goodEnt') {
              this.$set(this.backData, 'goodElement_' + index, [])
              this.$set(this.commonData, 'goodElement_' + index, [])
              this.commonData['goodElement_' + index] = this.dispose2(this.backData[el.elementCode])
              if (el.elementCode === 'goodEnt' && this.fromData.ieFlag !== 'E') {
                this.fromData['goodElement_' + index] = '3'
              }
            }
          })
          this.$nextTick(() => {
            this.$refs['goodElement_0'][0].focus()
          })
        }
      }).catch(() => {
      })
    },
    isShowElement (id) {
      this.goodElementArr.some(function (el, index, arr) {
        return el.element.indexOf(id) !== -1
      })
    },
    selOtherPacking (val) {
      this.selOtherPackingArr = val
    },
    dispose (data) {
      let arr = []
      for (let i = 0; i < data.length; i++) {
        let obj = {}
        obj.id = data[i].id
        obj.value = data[i].text
        obj.num = data[i].num
        obj.label = obj.num + '-' + obj.id + '-' + obj.value
        arr.push(obj)
      }
      return arr
    },
    dispose2 (data) {
      let arr = []
      for (let i = 0; i < data.length; i++) {
        let obj = {}
        obj.id = data[i].text
        obj.value = data[i].id
        obj.label = obj.id + '-' + obj.value
        arr.push(obj)
      }
      return arr
    },
    // 输入框下拉匹配
    querySearch (str, cb) {
      let results
      let restaurants
      if (this.commonData[this.codeId] && this.commonData[this.codeId].length === 0) {
        results = []
      } else {
        if (this.inEditStat === false && str.length > 0) {
          results = []
        } else {
          restaurants = this.commonData[this.codeId]
          if (restaurants && restaurants.length > 0) {
            results = str ? restaurants.filter(this.createFilter(str)) : restaurants
            if (results && results.length === 0) {
              if (this.fromData[this.codeId].length > 0) {
                this.$message.error('无匹配数据')
              }
              this.fromData[this.codeId] = ''
            }
          }
        }
      }
      if (str.length !== 0 && this.fromData[this.codeId].length === 0) {
        results = []
      }
      cb(results)
    },
    createFilter (obj, c) {
      return (restaurant) => {
        if (!c) {
          return (restaurant.label.toLowerCase().indexOf(obj.toLowerCase()) !== -1)
        } else {
          return (restaurant.label.indexOf(obj) !== -1)
        }
      }
    },
    onfocus (n, str) {
      this.inEditStat = false
      this.tab = true
      this.focIndex = n
      this.codeId = str
      if (str === 'gQty') {
        this.oldGQty = this.fromData.gQty
      }
    },
    onblur (str, obj) {
      if (obj !== '') {
        let restaurants = this.commonData[str]
        let results = restaurants.filter(this.createFilter(obj, 'unLowerCase'))
        if (results.length > 0) {
          this.fromData[str] = results[0].value
        } else {
          this.fromData[str] = ''
        }
      }
      if (str === 'transMode') {
        this.dealType = this.catchId(str)
      }
      if (str === 'feeMark') {
        this.feeMon = this.catchId(str)
      }
      if (str === 'insurMark') {
        this.proMon = this.catchId(str)
      }
      if (str === 'otherMark') {
        this.otherMon = this.catchId(str)
      }
      if (str === 'pItimes1') {
        this.ecThing = this.catchId(str)
      }
      if (str === 'tradeMode') {
        if (this.fromData.tradeMode.length > 0) {
          let id = this.catchId('tradeMode') + ''
          if (id === '0400' || id === '0214' || id === '0615' || id === '0715' || id === '2215' || id === '0255' || id === '0654' || id === '0258' || id === '0657' || id === '0300' || id === '0700' || id === '0245' || id === '0644' || id === '0200' || id === '9700' || id === '0844' || id === '0845' || id === '9900' || id === '0544' || id === '0545' || id === '1200') {
            this.fromData.mtpckEndprdMarkcd = '料件'
          } else if (id === '4400' || id === '4600' || id === '0444' || id === '0445') {
            this.fromData.mtpckEndprdMarkcd = '成品'
          } else if (id === '0265' || id === '0664' || id === '0864' || id === '0865' || id === '0345' || id === '0744') {
            this.$message.error('进出口类型和贸易方式不匹配情况')
            this.fromData.tradeMode = ''
          } else {
            this.fromData.mtpckEndprdMarkcd = '料件'
          }
        }
      }
      if (str === 'edocCode') {
        document.getElementById('edocCode').blur()
        this.$nextTick(() => {
          this.getEdocId()
        })
      }
      if (str === 'declPrice' && this.fromData.gQty && this.fromData.declPrice) {
        this.fromData.declTotal = Math.round(this.fromData.gQty * this.fromData.declPrice * 100) / 100
      }
      // if (str === 'declTotal' && this.fromData.gQty && this.fromData.declTotal) {
      //   this.fromData.declPrice = Math.round(this.fromData.declTotal / this.fromData.gQty * 10000) / 10000
      // }
    },
    catchId (str) {
      let obj = this.commonData[str]
      let text = this.fromData[str]
      let id = ''
      for (let i = 0; i < obj.length; i++) {
        if (obj[i].value === text) {
          id = obj[i].id
          break
        }
      }
      return id
    },
    catchIdByText (str, text) {
      let id = ''
      let obj = this.commonData[str]
      if (obj == null || obj.length < 1) {
        obj = eval('this.backData.' + str)
        for (let i = 0; i < obj.length; i++) {
          if (obj[i].text === text) {
            id = obj[i].id
            break
          }
        }
      } else {
        for (let i = 0; i < obj.length; i++) {
          if (obj[i].value === text) {
            id = obj[i].id
            break
          }
        }
      }
      return id
    },
    catchText (str) {
      let obj = this.commonData[str]
      let id = this.fromData[str]
      let value = ''
      for (let i = 0; i < obj.length; i++) {
        if (obj[i].id === id) {
          value = obj[i].value
          break
        }
      }
      return value
    },
    catchTextByCode (str, code) {
      let obj = this.backData[str]
      let id = code
      let value = ''
      for (let i = 0; i < obj.length; i++) {
        if (obj[i].id === id) {
          value = obj[i].text
          break
        }
      }
      return value
    },
    changeStr (id, str) {
      if (id === '') {
        return ''
      }
      let obj = this.commonData[str]
      if (obj.length === 0) {
        obj = this.dispose(this.backData[str])
      }
      let text = ''
      for (let i = 0; i < obj.length; i++) {
        if (parseInt(obj[i].id) === parseInt(id) || obj[i].id === id) {
          text = obj[i].value
          break
        }
      }
      return text
    },
    // 回车跳到下输入框
    getInpit () {
      // console.log('回车跳input')
      let ele = document.getElementsByClassName('el-autocomplete-suggestion')
      for (let i = 0; i < ele.length; i++) {
        ele[i].style.display = 'none'
      }
      let input = document.getElementsByTagName('input')
      for (let i = 0; i < input.length; i++) {
        if (parseInt(input[i].getAttribute('mindex')) === 540 && this.focIndex === 540) {
          if (this.fromData.containerId === '') {
            this.$message.error('集装箱号不能为空')
            input[i - 4].focus()
          } else if (this.fromData.containerMd === '') {
            this.$message.error('集装箱规格不能为空')
            input[i - 3].focus()
          } else if (this.fromData.goodsNo === '') {
            this.$message.error('商品项号关系不能为空')
            this.tab = true
          } else {
            this.changeBoxData()
            input[i - 4].focus()
          }
          break
        } else if (parseInt(input[i].getAttribute('mindex')) === 1001 && this.focIndex === 1001) {
          if (this.fromData.docuCode === '') {
            this.$message.error('单证代码不能为空')
            input[i - 1].focus()
          } else {
            input[i - 1].focus()
            this.changeCorData()
          }
          break
        } else if (parseInt(input[i].getAttribute('mindex')) === -980 && this.focIndex === -980) {
          /*
          if (this.fromData.manualNo.length > 0) {
            this.loading = true
            request({
              url: '/entry/ems/emsCusBsc/selectEmsCusBsc?emsNo=' + this.fromData.manualNo,
              method: 'get',
            }).then(res => {
              if (res.data) {
                this.fromData.tradeCode = res.data.bizopEtpsno
                this.fromData.tradeCodeScc = res.data.bizopEtpsSccd
                this.fromData.tradeName = res.data.bizopEtpsNm
                this.fromData.ownerCode = res.data.rcvgdEtpsno
                this.fromData.ownerCodeScc = res.data.rvsngdEtpsSccd
                this.fromData.ownerName = res.data.rcvgdEtpsNm
              } else {
                this.$message.error('备案号不存在')
              }
              input[i + 1].focus()
              this.loading = false
            }).catch(e => {
              this.loading = false
            })
            break
          }
          */
          input[i + 1].focus()
        } else if (parseInt(input[i].getAttribute('mindex')) === -557 && this.focIndex === -557) {
          input[i - 1].focus()
          break
        } else if (parseInt(input[i].getAttribute('mindex')) === -486 && this.focIndex === -486) {
          input[i - 1].focus()
          break
        } else if (parseInt(input[i].getAttribute('mindex')) === 71 && this.focIndex === 71) {
          // 征免方式
          break
        } else if (this.focIndex !== 0 && (parseInt(input[i].getAttribute('mindex')) >= this.focIndex + 1 || parseInt(input[i].parentNode.parentNode.getAttribute('mindex')) >= this.focIndex + 1 || parseInt(input[i].parentNode.getAttribute('mindex')) >= this.focIndex + 1) && !input[i].getAttribute('disabled')) {
          input[i].focus()
          break
        } else {
          this.tab = false
        }
      }
    },
    // 6位数日期
    getDataNum () {
      let myDate = new Date()
      let year = myDate.getFullYear()
      let month = myDate.getMonth() + 1
      if (month < 10) {
        month = '0' + month
      }
      let date = myDate.getDate()
      if (date < 10) {
        date = '0' + date
      }
      return year + '-' + month + '-' + date
    },
    // 下拉选择触发事件
    handleSelect (item) {
      let val = item.id
      if (this.codeId === 'transMode') {
        this.dealType = this.catchId('transMode')
        if (this.fromData.ieFlag === 'I') {
          if (parseInt(val) === 1) {
            this.fromData.feeMark = ''
            this.fromData.feeRate = ''
            this.fromData.feeCurr = ''
            this.fromData.insurMark = ''
            this.fromData.insurRate = ''
            this.fromData.insurCurr = ''
            this.feeMon = -1
            this.proMon = -1
          } else if (parseInt(val) === 2) {
            this.fromData.feeMark = ''
            this.fromData.feeRate = ''
            this.fromData.feeCurr = ''
            this.feeMon = -1
          } else if (parseInt(val) === 4) {
            this.fromData.insurMark = ''
            this.fromData.insurRate = ''
            this.fromData.insurCurr = ''
            this.proMon = -1
          }
        } else {
          if (parseInt(val) === 2) {
            this.fromData.insurMark = ''
            this.fromData.insurRate = ''
            this.fromData.insurCurr = ''
            this.proMon = -1
          } else if (parseInt(val) === 3) {
            this.fromData.feeMark = ''
            this.fromData.feeRate = ''
            this.fromData.feeCurr = ''
            this.fromData.insurMark = ''
            this.fromData.insurRate = ''
            this.fromData.insurCurr = ''
            this.feeMon = -1
            this.proMon = -1
          } else if (parseInt(val) === 4) {
            this.fromData.feeMark = ''
            this.fromData.feeRate = ''
            this.fromData.feeCurr = ''
            this.feeMon = -1
          }
        }
      } else if (this.codeId === 'feeMark') {
        if (parseInt(val) === 1) {
          this.fromData.feeRate = ''
          this.fromData.feeCurr = ''
        }
      } else if (this.codeId === 'insurMark') {
        if (parseInt(val) === 1) {
          this.fromData.insurRate = ''
          this.fromData.insurCurr = ''
        }
      } else if (this.codeId === 'otherMark') {
        if (parseInt(val) === 1) {
          this.fromData.otherRate = ''
          this.fromData.otherCurr = ''
        }
      } else if (this.codeId === 'pItimes1') {
        this.ecThing = this.catchId('pItimes1')
      } else if (this.codeId === 'edocCode') {
        this.getEdocId()
      } else if (this.codeId === 'goodType') {
      } else if (this.codeId === 'tradeMode') {
        if ('0110,2600,3010,3339'.indexOf(val) !== -1) {
          this.fromData.manualNo = ''
        }
      }
    },
    resetForm () {
      this.$refs.fromData.resetFields()
    },
    clearRes (str) {
      if (str === 'tradeCodeScc') {
        if (this.fromData.tradeCodeScc.length === 18) {
          this.getDataByCodeScc('tradeCodeScc', 'tradeCode', 'inInspCode', 'tradeName')
        }
      } else if (str === 'ownerCodeScc') {
        if (this.fromData.ownerCodeScc.length === 18) {
          this.getDataByCodeScc('ownerCodeScc', 'ownerCode', 'outInspCode', 'ownerName')
        }
      } else if (str === 'agentCodeScc') {
        if (this.fromData.agentCodeScc.length === 18) {
          this.getDataByCodeScc('agentCodeScc', 'agentCode', 'unitInspCode', 'agentName')
        }
      } else if (str === 'tradeCode') {
        if (this.fromData.tradeCode.length === 10) {
          this.getDataByCode('tradeCode', 'tradeCodeScc', 'inInspCode', 'tradeName')
        }
      } else if (str === 'ownerCode') {
        if (this.fromData.ownerCode.length === 10) {
          this.getDataByCode('ownerCode', 'ownerCodeScc', 'outInspCode', 'ownerName')
        }
      } else if (str === 'agentCode') {
        if (this.fromData.agentCode.length === 10) {
          this.getDataByCode('agentCode', 'agentCodeScc', 'unitInspCode', 'agentName')
        }
      } else if (str === 'tradeName') {
        if (this.fromData.tradeName !== '') {
          this.getDataByEntName('tradeName', 'tradeCodeScc', 'tradeCode', 'inInspCode')
        }
      } else if (str === 'ownerName') {
        if (this.fromData.ownerName !== '') {
          this.getDataByEntName('ownerName', 'ownerCodeScc', 'ownerCode', 'outInspCode')
        }
      } else if (str === 'agentName') {
        if (this.fromData.agentName !== '') {
          this.getDataByEntName('agentName', 'agentCodeScc', 'agentCode', 'unitInspCode')
        }
      }

      let T = setTimeout(() => {
        this.$refs[str] && this.$refs[str].clearValidate(str)
        clearTimeout(T)
      }, 1500)
    },
    // 保存表头 只需要申报地海关填了就能保存
    saveTable () {
      if (this.fromData.customMaster.length === 0) {
        this.$message.error('申报地海关不能为空')
        this.$refs.customMaster.focus()
        return
      }
      let lastData = {}
      if (this.fromData.seqNo) {
        lastData.oid = this.oid || this.fromData.oid
        lastData.seqNo = this.fromData.seqNo
      }
      lastData.customMaster = this.catchId('customMaster')
      lastData.chkStatus = this.fromData.chkStatus
      lastData.cusCiqNo = this.fromData.cusCiqNo
      lastData.realSeqNo = this.fromData.realSeqNo
      lastData.preEntryId = this.fromData.preEntryId
      lastData.entryId = this.fromData.entryId
      lastData.iePort = this.catchId('iePort')
      lastData.manualNo = this.fromData.manualNo
      lastData.contrNo = this.fromData.contrNo
      lastData.ieDate = this.fromData.ieDate
      lastData.dclTime = this.fromData.dclTime
      lastData.tradeCode = this.fromData.tradeCode
      lastData.tradeCodeScc = this.fromData.tradeCodeScc
      lastData.tradeName = this.fromData.tradeName
      lastData.ownerCode = this.fromData.ownerCode
      lastData.ownerCodeScc = this.fromData.ownerCodeScc
      lastData.ownerName = this.fromData.ownerName
      lastData.agentCode = this.fromData.agentCode
      lastData.agentCodeScc = this.fromData.agentCodeScc
      lastData.agentName = this.fromData.agentName

      lastData.trafMode = this.catchId('trafMode')
      lastData.trafName = this.fromData.trafName

      lastData.billNo = this.fromData.billNo
      lastData.tradeMode = this.catchId('tradeMode')
      lastData.cutMode = this.catchId('cutMode')
      lastData.licenseNo = this.fromData.licenseNo
      lastData.tradeCountry = this.catchId('tradeCountry')

      lastData.districtCode = this.catchId('districtCode')
      lastData.transMode = this.catchId('transMode')
      lastData.feeMark = this.catchId('feeMark')
      lastData.feeRate = this.fromData.feeRate
      lastData.feeCurr = this.catchId('feeCurr')
      lastData.insurMark = this.catchId('insurMark')
      lastData.insurRate = this.fromData.insurRate
      lastData.insurCurr = this.catchId('insurCurr')

      lastData.otherMark = this.catchId('otherMark')
      lastData.otherRate = this.fromData.otherRate
      lastData.otherCurr = this.catchId('otherCurr')
      lastData.packNo = this.fromData.packNo
      lastData.wrapType = this.catchId('wrapType')
      lastData.grossWet = this.fromData.grossWet
      lastData.netWt = this.fromData.netWt
      lastData.tradeAreaCode = this.catchId('tradeAreaCode')
      lastData.entryFreeTxt = {}
      lastData.entryFreeTxt.relId = this.fromData.entryFreeTxt.relId
      lastData.entryFreeTxt.relManNo = this.fromData.entryFreeTxt.relManNo
      lastData.entryFreeTxt.bonNo = this.fromData.entryFreeTxt.bonNo
      lastData.entryFreeTxt.cusFie = this.fromData.entryFreeTxt.cusFie
      lastData.entryFreeTxt.voyNo = this.fromData.entryFreeTxt.voyNo
      let PT = ''
      if (this.fromData.pItimes1.length > 0) {
        PT += this.catchId('pItimes1')
      } else {
        PT += '9'
      }
      if (this.fromData.pItimes2.length > 0) {
        PT += this.catchId('pItimes2')
      } else {
        PT += '9'
      }
      if (this.fromData.pItimes3.length > 0) {
        PT += this.catchId('pItimes3')
      } else {
        PT += '9'
      }
      lastData.promiseItmes = PT
      lastData.mtpckEndprdMarkcd = this.getMtpType(this.fromData.mtpckEndprdMarkcd)
      lastData.ieFlag = this.fromData.ieFlag // 进口*************************

      /* 表头新增字段 */
      lastData.overseasConsignorCode = this.fromData.overseasConsignorCode // 境外收发货人代码-进口
      lastData.overseasConsignorEname = this.fromData.overseasConsignorEname // 境外收发货人英文名称-进口
      lastData.overseasConsigneeCode = this.fromData.overseasConsigneeCode // 境外收发货人代码-出口
      lastData.overseasConsigneeEname = this.fromData.overseasConsigneeEname // 境外收发货人英文名称-出口
      lastData.otherPacks = this.fromData.otherPacks // 其他包装
      lastData.entyPortCode = this.catchId('entyPortCode') // 入境-离境口岸
      lastData.goodsPlace = this.fromData.goodsPlace // 货物存放点
      lastData.distinatePort = this.catchId('distinatePort') // 经停港-指运港
      lastData.despPortCode = this.catchId('despPortCode') // 启运港
      lastData.noteS = this.fromData.noteS // 备注
      lastData.markNo = this.fromData.markNo // 标记唛码的文字描述
      lastData.entryType = this.catchId('entryType') // 报关单类型
      lastData.type = this.fromData.type // 单据类型
      lastData.chkSurety = this.fromData.chkSurety // 担保验放
      lastData.orgCode = this.catchId('orgCode') // 检验检疫受理机关
      lastData.vsaOrgCode = this.catchId('vsaOrgCode') // 领证机关
      lastData.inspOrgCode = this.catchId('inspOrgCode') // 口岸检疫机关
      lastData.despDate = this.fromData.despDate // 启运日期
      lastData.bLNo = this.fromData.bLNo // B/L号
      lastData.purpOrgCode = this.catchId('purpOrgCode') // 目的地检验检疫机关
      lastData.correlationNo = this.fromData.correlationNo // 关联号码
      lastData.correlationReasonFlag = this.catchId('correlationReasonFlag') // 关联理由
      lastData.origBoxFlag = this.catchId('origBoxFlag') // 原集装箱标识
      lastData.specDeclFlag = this.fromData.specDeclFlag // 特殊业务标识
      lastData.inInspCode = this.fromData.inInspCode
      lastData.outInspCode = this.fromData.outInspCode
      lastData.unitInspCode = this.fromData.unitInspCode
      lastData.billType = this.catchId('billType') // 备案清单类型
      lastData.noteS = this.fromData.noteS // 备注
      let url = '/entry/entry/entryHead/list/add'
      this.loading = true
      request({
        url: url,
        method: 'post',
        showErrorMsg: false,
        data: lastData
      }).then(res => {
        this.loading = false
        this.clearAiCheckMsg()
        this.$message({
          showClose: true,
          message: '保存成功',
          type: 'success'
        })
        this.fromData.seqNo = res.data.seqNo
        this.fromData.oid = res.data.oid
        this.$emit('save', res.data.seqNo) // qingxiangchen: 表头保存成功后的回调(业务端要用到,请勿删除!)
        this.$emit('saveHead', res.data)
      }).catch((e) => {
        this.loading = false
        let msg = ''
        if (e.data && Array.isArray(e.data)) {
          msg = e.data.map(el => {
            return `<p>${el.message}</p>`
          }).join('')
        } else if (typeof e.data === 'string') {
          msg = e.data
        }
        this.$message({
          dangerouslyUseHTMLString: true,
          message: `<div>${msg}</div>`,
          type: 'warning'
        })
      })
    },
    // 保存表体
    saveBody: function () {
      let obj = {}
      if (this.fromData.seqNo) {
        obj.seqNo = this.fromData.seqNo
      } else {
        this.$message.error('请先保存表头')
        return
      }
      if (this.fromData.gNo <= this.sonData.length) {
        obj.oid = this.sonData[this.fromData.gNo - 1].oid
      }

      obj.contrItem = this.fromData.contrItem
      obj.codeTS = this.fromData.codeTS
      obj.gName = this.fromData.gName
      obj.gModel = this.fromData.gModel
      obj.gQty = this.fromData.gQty
      obj.gUnit = this.catchId('gUnit')
      obj.declPrice = this.fromData.declPrice
      obj.declTotal = this.fromData.declTotal
      obj.tradeCurr = this.catchId('tradeCurr')
      obj.firstQty = this.fromData.firstQty
      obj.firstUnit = this.fromData.firstUnit
      obj.exgVersion = this.fromData.exgVersion
      obj.exgNo = this.fromData.exgNo
      obj.destinationCountry = this.catchId('destinationCountry')
      obj.secondQty = this.fromData.secondQty
      obj.secondUnit = this.fromData.secondUnit
      obj.originCountry = this.catchId('originCountry')
      obj.dutyMode = this.catchId('dutyMode')
      this.commonData.tradeMode = this.dispose(this.backData.tradeMode)
      obj.tradeMode = this.fromData.tradeMode.length > 0 ? this.catchId('tradeMode') : ''
      // 需要带上监管方式判断是否是法检商品
      /* 表体新增字段 */
      obj.ciqName = this.fromData.ciqName // 检验检疫名称
      obj.ciqCode = this.fromData.ciqCode // 检验检疫编码
      obj.districtCode = this.catchId('districtCode') // 境内目的地-境内货源地
      obj.destCode = this.catchId('destCode') // 目的地代码
      obj.origPlaceCode = this.catchId('origPlaceCode') // 产地代码
      obj.stuff = this.fromData.stuff // 以下11个为检验检疫货物的规格
      obj.prodValidDt = this.fromData.prodValidDt
      obj.prodQgp = this.fromData.prodQgp
      obj.engManEntCnm = this.fromData.engManEntCnm
      obj.goodsSpec = this.fromData.goodsSpec
      obj.goodsModel = this.fromData.goodsModel
      obj.goodsBrand = this.fromData.goodsBrand
      obj.produceDate = this.fromData.produceDate
      obj.prodBatchNo = this.fromData.prodBatchNo
      obj.mnufctrRegno = this.fromData.mnufctrRegno
      obj.mnufctrRegName = this.fromData.mnufctrRegName
      obj.noDangFlag = this.catchId('noDangFlag') // 以下5个为危险货物信息字段
      obj.unCode = this.fromData.unCode
      obj.dangName = this.fromData.dangName
      obj.dangPackType = this.catchId('dangPackType')
      obj.dangPackSpec = this.fromData.dangPackSpec
      obj.useTo = this.catchId('useTo') // 用途
      obj.goodsAttr = this.fromData.goodsAttr // 货物属性代码
      obj.declGoodsEname = this.fromData.declGoodsEname // 商品英文名字
      obj.grossWet = this.fromData.goodsGrossWet // 商品毛重
      obj.netWt = this.fromData.goodsNetWt // 商品净重
      obj.packNo = this.fromData.goodsPackNo // 商品件数
      this.loading2 = true
      if (!obj.codeTS) {
        this.$message.error('商品编号不能为空')
        this.loading2 = false
        // } else if (!obj.ciqCode) {
        //   this.$message.error('检验检疫编码不能为空')
        //   this.loading2 = false
      } else if (!obj.gName) {
        this.$message.error('商品名称不能为空')
        this.loading2 = false
      } else if (!obj.gQty) {
        this.$message.error('成交数量不能为空')
        this.loading2 = false
      } else if (!obj.declPrice) {
        this.$message.error('成交单价不能为空')
        this.loading2 = false
      } else if (!obj.firstQty) {
        this.$message.error('法定第一数量不能为空')
        this.loading2 = false
      } else if (!obj.secondQty && obj.secondUnitName) {
        this.$message.error('法定第二数量不能为空')
        this.loading2 = false
      } else if (!obj.destinationCountry) {
        this.$message.error('最终目的地不能为空')
        this.loading2 = false
      } else {
        obj.ieFlag = this.fromData.ieFlag // 进口*************************
        request({
          url: '/entry/entry/entryList/list/add',
          method: 'post',
          data: obj
        }).then(res => {
          if (this.fromData.gNo <= this.sonData.length) {
            this.sonData[this.fromData.gNo - 1] = Object.assign({}, res.data)
            this.sonData = [...this.sonData]
            this.$message({
              showClose: true,
              message: '修改成功',
              type: 'success'
            })
          } else {
            this.sonData.push(res.data)
            this.$message({
              showClose: true,
              message: '新增成功',
              type: 'success'
            })
          }
          this.clearTableBody() // 清空表体数据
          this.getSonData() // 刷新表体数据
          this.computEnt()
          this.loading2 = false
        }).catch((e) => {
          this.loading2 = false
        })
      }
    },
    computEnt: function () {
      request({
        url: '/entry/entry/entryList/computeEntryList?seqNo=' + this.fromData.seqNo,
        method: 'get'
      }).then(res => {
        this.fromData.declPriceTotal = res.data.declPriceTotal
        this.fromData.gQtyTotal = res.data.gQtyTotal
        this.fromData.firstQtyTotal = res.data.firstQtyTotal
        this.fromData.secondQtyTotal = res.data.secondQtyTotal
      })
    },
    saveAllThing: function () {
    },
    choiseBody (row, event, column) {
      this.$refs.sonTable.toggleRowSelection(row)
      this.currentRow = Object.assign({}, row)
      // row = this.sonData[index - 1]
      this.fromData.gNo = row.index || this.sonData.length + 1
      if (this.fromData.manualNo.length > 0) {
        this.fromData.contrItem = row.contrItem
      }

      this.fromData.codeTS = row.codeTS
      this.fromData.gName = row.gName
      this.goodNum = row.codeTS
      this.goodName = row.gName
      this.fromData.gModel = row.gModel
      this.fromData.gQty = row.gQty
      this.fromData.gUnit = this.changeStr(row.gUnit, 'gUnit')
      this.fromData.declPrice = row.declPrice
      this.fromData.declTotal = row.declTotal
      this.fromData.tradeCurr = this.changeStr(row.tradeCurr, 'tradeCurr')
      this.fromData.firstQty = row.firstQty
      this.fromData.firstUnit = row.firstUnit
      this.fromData.firstUnitName = row.firstUnitName
      this.fromData.exgVersion = row.exgVersion
      this.fromData.exgNo = row.exgNo
      this.fromData.destinationCountry = this.changeStr(row.destinationCountry, 'destinationCountry')
      this.fromData.secondQty = row.secondQty
      this.fromData.secondUnit = row.secondUnit
      this.fromData.secondUnitName = row.secondUnitName
      this.fromData.originCountry = this.changeStr(row.originCountry, 'originCountry')
      this.fromData.dutyMode = this.changeStr(row.dutyMode, 'dutyMode')
      /* 表体新增字段 */
      this.fromData.ciqName = this.currentRow.ciqName // 检验检疫名称
      this.fromData.ciqCode = this.currentRow.ciqCode // 检验检疫编码
      this.fromData.districtCode = this.changeStr(this.currentRow.districtCode, 'districtCode')
      this.fromData.destCode = this.changeStr(this.currentRow.destCode, 'destCode') // 目的地代码
      this.fromData.origPlaceCode = this.changeStr(this.currentRow.origPlaceCode, 'origPlaceCode') // 目的地代码
      this.fromData.stuff = this.currentRow.stuff // 以下9个为检验检疫货物的规格
      this.fromData.prodValidDt = this.currentRow.prodValidDt
      this.fromData.prodQgp = this.currentRow.prodQgp
      this.fromData.engManEntCnm = this.currentRow.engManEntCnm
      this.fromData.goodsSpec = this.currentRow.goodsSpec
      this.fromData.goodsModel = this.currentRow.goodsModel
      this.fromData.goodsBrand = this.currentRow.goodsBrand
      this.fromData.produceDate = this.currentRow.produceDate
      this.fromData.prodBatchNo = this.currentRow.prodBatchNo
      this.fromData.mnufctrRegno = this.currentRow.mnufctrRegno
      this.fromData.mnufctrRegName = this.currentRow.mnufctrRegName
      this.saveCiqGoodModel()
      this.fromData.noDangFlag = this.changeStr(this.currentRow.noDangFlag, 'noDangFlag') // 以下5个为危险货物信息字段
      this.fromData.unCode = this.currentRow.unCode
      this.fromData.dangName = this.currentRow.dangName
      this.fromData.dangPackType = this.changeStr(this.currentRow.dangPackType, 'dangPackType')
      this.fromData.dangPackSpec = this.currentRow.dangPackSpec
      this.fromData.useTo = this.changeStr(this.currentRow.useTo, 'useTo') // 用途
      this.fromData.goodsAttr = this.currentRow.goodsAttr // 货物属性代码
      this.fromData.declGoodsEname = this.currentRow.declGoodsEname // 商品英文名字
      this.fromData.goodsGrossWet = this.currentRow.grossWet // 商品毛重
      this.fromData.goodsNetWt = this.currentRow.netWt // 商品净重
      this.fromData.goodsPackNo = this.currentRow.packNo // 商品件数
    },
    copySelData: function () {
      if (this.multipleSelection.length === 0) {
        this.$message.error('请先勾选需要复制的数据')
      } else {
        let idStr = ''
        for (let i = 0; i < this.multipleSelection.length; i++) {
          idStr = idStr + this.multipleSelection[i].oid + ','
        }
        idStr = idStr.substring(0, idStr.length - 1)
        request({
          url: '/entry/entry/entryList/list/copyBatchGds?idList=' + idStr,
          method: 'get'
        }).then(res => {
          this.loading2 = false
          this.sonData = res.data
          this.computEnt()
          this.currentRow = {}
          this.$message({
            showClose: true,
            message: '复制成功',
            type: 'success'
          })
        }).catch((e) => {
          this.loading2 = false
        })
      }
    },
    orderByFj: function () {
      // 法检排序
      request({
        url: '/entry/entry/entryList/list?seqNo=' + this.fromData.seqNo,
        method: 'get'
      }).then(res => {
        this.loading2 = false
        this.sonData = res.data
        this.$message({
          showClose: true,
          message: '法检排序成功',
          type: 'success'
        })
      }).catch((e) => {
        this.loading2 = false
      })
    },
    clearTableBody () {
      // 清空表体
      this.fromData.gNo = this.sonData.length + 1
      this.fromData.contrItem = ''
      this.fromData.codeTS = ''
      this.fromData.gName = ''
      this.fromData.gModel = ''
      this.fromData.gQty = ''
      this.fromData.gUnit = ''
      this.fromData.declPrice = ''
      this.fromData.declTotal = ''
      this.fromData.tradeCurr = ''
      this.fromData.firstQty = ''
      this.fromData.firstUnit = ''
      this.fromData.firstUnitName = ''
      this.fromData.exgVersion = ''
      this.fromData.exgNo = ''
      this.fromData.destinationCountry = ''
      this.fromData.secondQty = ''
      this.fromData.secondUnit = ''
      this.fromData.secondUnitNmae = ''
      this.fromData.originCountry = ''
      this.fromData.dutyMode = ''
      this.fromData.goodType = ''
      this.fromData.goodEnt = ''
      this.fromData.goodSave = ''
      this.fromData.goodOther = ''
      this.fromData.goodGint = ''
      this.fromData.goodCas = ''
      this.fromData.goodPt = ''
      this.fromData.goodLast = ''
      /* 表体新增字段 */
      this.fromData.ciqName = '' // 检验检疫名称
      this.fromData.ciqCode = '' // 检验检疫编码
      this.fromData.districtCode = ''
      this.fromData.destCode = '' // 目的地代码
      this.fromData.origPlaceCode = '' // 原产地代码
      this.fromData.stuff = '' // 以下9个为检验检疫货物的规格
      this.fromData.prodValidDt = ''
      this.fromData.prodQgp = ''
      this.fromData.engManEntCnm = ''
      this.fromData.goodsSpec = ''
      this.fromData.goodsModel = ''
      this.fromData.goodsBrand = ''
      this.fromData.produceDate = ''
      this.fromData.prodBatchNo = ''
      this.fromData.mnufctrRegno = ''
      this.fromData.mnufctrRegName = ''
      this.fromData.noDangFlag = '' // 以下5个为危险货物信息字段
      this.fromData.unCode = ''
      this.fromData.dangName = ''
      this.fromData.dangPackType = ''
      this.fromData.dangPackSpec = ''
      this.fromData.useTo = '' // 用途
      this.fromData.goodsAttr = '' // 货物属性代码
      this.fromData.declGoodsEname = '' // 商品英文名字
      this.fromData.goodsSpecText = ''
      this.fromData.goodsAttrText = ''
      this.fromData.goodsGrossWet = '' // 商品毛重
      this.fromData.goodsNetWt = '' // 商品净重
      this.fromData.goodsPackNo = '' // 商品件数
      if (this.fromData.seqNo.length > 0 && this.fromData.manualNo.length > 0 && this.fromData.mtpckEndprdMarkcd.length > 0) {
        document.getElementById('goodBt').focus()
      } else {
        document.getElementById('goodCoreId').focus()
      }
    },
    handleSelectionChange (val) {
      this.multipleSelection = val
    },
    sonSeleChange (selection, row) {
      this.seleSonData = selection
    },
    deleSonData: function () {
      if (this.multipleSelection.length === 0) {
        this.$message.error('请先勾选需要删除的数据')
        return
      }
      let idStr = ''
      for (let i = 0; i < this.multipleSelection.length; i++) {
        idStr = idStr + this.multipleSelection[i].oid + ','
      }
      idStr = idStr.substring(0, idStr.length - 1)
      this.$confirm('确定删除').then(_ => {
        this.loading2 = true
        request({
          url: '/entry/entry/entryList/list/deleteByList?idList=' + idStr,
          method: 'get'
        }).then(res => {
          this.$message.success('删除成功')
          this.getSonData()
          this.computEnt()
          this.currentRow = {}
          this.loading2 = false
        })
      }).catch((e) => {
        this.loading2 = false
      })
    },
    getSonData: function () {
      api.getBodyList(this.fromData.seqNo).then((res) => {
        if (res.data.length > 0) {
          this.sonData = res.data
        } else {
          this.sonData = []
        }
      })
    },
    newOrder: function () {
      for (let i = 0; i < this.sonData.length; i++) {
        this.seleSonData[i].index = i
      }
    },
    selBox (row, event, column) {
      this.$refs.boxTable.toggleRowSelection(row)
      this.fromData.containerId = row.containerId
      this.fromData.containerMd = this.changeStr(row.containerMd, 'containerMd')
      this.fromData.containerWt = row.containerWt
      this.fromData.goodsNo = row.goodsNo
      this.fromData.lclFlag = this.changeStr(row.lclFlag, 'lclFlag')
      this.currentBoxRow = row
      for (let i = 0; i < this.boxData.length; i++) {
        if (row.containerId === this.boxData[i].containerId) {
          this.boxStat = i
          break
        }
      }
    },
    selCore (row, event, column) {
      this.$refs.coreTable.toggleRowSelection(row)
      this.currentCoreRow = row
      this.fromData.docuCode = row.docuCode
      this.fromData.certCode = row.certCode
      for (let i = 0; i < this.coreData.length; i++) {
        if (row.certCode === this.coreData[i].certCode) {
          this.corStat = i
          break
        }
      }
    },
    getBoxData () {
      request({
        url: '/entry/entry/entryContainer/selectEntryContainers',
        method: 'get',
        params: {
          seqNo: this.fromData.seqNo
        }
      }).then((res) => {
        this.boxData = res.data
      })
    },
    changeBoxData () {
      if (this.fromData.seqNo.length === 0) {
        this.$message.error('请先保存表头')
        return
      } else if (this.fromData.containerId === '') {
        this.$message.error('集装箱号不能为空')
        return
      } else if (this.fromData.containerMd === '') {
        this.$message.error('集装箱规格不能为空')
        return
      } else if (this.fromData.goodsNo === '') {
        this.$message.error('商品项号关系不能为空')
        return
      }
      if (this.boxStat === -1) {
        let can = true
        // 新增
        for (let i = 0; i < this.boxData.length; i++) {
          if (this.fromData.containerId === this.boxData[i].containerId) {
            this.$message.error('集装箱号不能重复')
            can = false
            break
          }
        }
        if (can) {
          let obj = {}
          obj.seqNo = this.fromData.seqNo
          obj.containerId = this.fromData.containerId
          obj.containerMd = this.catchId('containerMd')
          obj.containerWt = this.fromData.containerWt
          obj.lclFlag = this.catchId('lclFlag')
          obj.goodsNo = this.fromData.goodsNo
          this.loading3 = true
          request({
            url: '/entry/entry/entryContainer/list/add',
            method: 'post',
            data: obj
          }).then(res => {
            this.$message({
              showClose: true,
              message: '集装箱保存成功',
              type: 'success'
            })
            this.loading3 = false
            this.boxData.push(res.data)
            this.fromData.containerId = ''
            this.fromData.containerMd = ''
            this.fromData.containerWt = ''
            this.fromData.goodsNo = ''
            this.fromData.lclFlag = ''
            this.getBoxData()
          }).catch((e) => {
            this.loading3 = false
          })
        }
      } else {
        // 修改
        let can = true
        // 新增
        for (let i = 0; i < this.boxData.length; i++) {
          if (i !== this.boxStat) {
            if (this.fromData.containerId === this.boxData[i].containerId) {
              this.$message.error('集装箱号已存在')
              can = false
            }
          }
        }
        if (can) {
          let obj = {}
          obj.seqNo = this.fromData.seqNo
          obj.containerId = this.fromData.containerId
          obj.containerMd = this.catchId('containerMd')
          obj.containerWt = this.fromData.containerWt
          obj.lclFlag = this.catchId('lclFlag')
          obj.goodsNo = this.fromData.goodsNo
          obj.oid = this.currentBoxRow.oid
          this.loading3 = true
          request({
            url: '/entry/entry/entryContainer/list/add',
            method: 'post',
            data: obj
          }).then(res => {
            this.$message({
              showClose: true,
              message: '集装箱修改成功',
              type: 'success'
            })
            this.loading3 = false
            this.fromData.containerId = ''
            this.fromData.containerMd = ''
            this.fromData.containerWt = ''
            this.fromData.goodsNo = ''
            this.fromData.lclFlag = ''
            this.boxStat = -1
            this.getBoxData()
          }).catch((e) => {
            this.loading3 = false
          })
        }
      }
    },
    getCorData () {
      request({
        url: '/entry/entry/entryLicenseDocus/selectEntryLicenseDocus',
        method: 'get',
        params: {
          seqNo: this.fromData.seqNo
        }
      }).then((res) => {
        this.coreData = res.data
      })
    },
    changeCorData () {
      if (this.fromData.seqNo.length === 0) {
        this.$message.error('请先保存表头')
      } else if (this.fromData.docuCode === '') {
        this.$message.error('单证代码不能为空')
      } else if (this.fromData.certCode === '') {
        this.$message.error('单据编号不能为空')
      }
      if (this.corStat === -1) {
        let can = true
        // 新增
        for (let i = 0; i < this.coreData.length; i++) {
          if (this.fromData.docuCode === this.coreData[i].docuCode) {
            this.$message.error('单证代码不能重复')
            can = false
            break
          }
        }
        if (can) {
          let obj = {}
          obj.seqNo = this.fromData.seqNo
          obj.docuCode = this.fromData.docuCode
          obj.certCode = this.fromData.certCode
          this.loading4 = true
          request({
            url: '/entry/entry/entryLicenseDocus/list/add',
            method: 'post',
            data: obj
          }).then(res => {
            this.$message({
              showClose: true,
              message: '单证保存成功',
              type: 'success'
            })
            this.loading4 = false
            this.fromData.docuCode = ''
            this.fromData.certCode = ''
            this.currentCoreRow = {}
            this.getCorData()
          }).catch((e) => {
            this.loading4 = false
          })
        }
      } else {
        // 修改
        let can = true
        // 新增
        for (let i = 0; i < this.coreData.length; i++) {
          if (i !== this.corStat) {
            if (this.fromData.docuCode === this.coreData[i].docuCode) {
              this.$message.error('单证代码已存在')
              can = false
            }
          }
        }
        if (can) {
          this.coreData[this.corStat].docuCode = this.fromData.docuCode
          this.coreData[this.corStat].certCode = this.fromData.certCode
          request({
            url: '/entry/entry/entryLicenseDocus/list/add',
            method: 'post',
            data: this.coreData[this.corStat]
          }).then(res => {
            this.$message({
              showClose: true,
              message: '单证修改成功',
              type: 'success'
            })
            this.loading4 = false
            this.fromData.docuCode = ''
            this.fromData.certCode = ''
            this.currentCoreRow = {}
            this.getCorData()
            this.corStat = -1
          }).catch((e) => {
            this.loading4 = false
          })
        }
      }
    },
    coreSeleChange (val) {
      this.seleCoreData = val
    },
    boxSeleChange (val) {
      this.seletBoxData = val
    },
    delBoxData () {
      if (this.seletBoxData.length === 0) {
        this.$message.error('请先勾选需要删除的数据')
        return
      }
      this.$confirm('确定删除').then(_ => {
        let idStr = ''
        for (let i = 0; i < this.seletBoxData.length; i++) {
          idStr = idStr + this.seletBoxData[i].oid + ','
        }
        idStr = idStr.substring(0, idStr.length - 1)
        this.loading3 = true
        request({
          url: '/entry/entry/entryContainer/list/deleteByList?idList=' + idStr,
          method: 'get'
        }).then(res => {
          this.getBoxData()
          this.loading3 = false
        })
      }).catch((e) => {
        this.loading3 = false
      })
    },
    delCorData () {
      if (this.seleCoreData.length === 0) {
        this.$message.error('请先勾选需要删除的数据')
        return
      }
      let idStr = ''
      for (let i = 0; i < this.seleCoreData.length; i++) {
        idStr = idStr + this.seleCoreData[i].oid + ','
      }
      idStr = idStr.substring(0, idStr.length - 1)
      this.$confirm('确定删除').then(_ => {
        this.loading4 = true
        request({
          url: '/entry/entry/entryLicenseDocus/list/deleteByList?idList=' + idStr,
          method: 'get'
        }).then(res => {
          this.getCorData()
          this.addCorBox()
          this.loading4 = false
        }).catch((e) => {
          this.loading4 = false
        })
      }).catch(e => {
      })
    },
    addBox () {
      this.fromData.containerId = ''
      this.fromData.containerMd = ''
      this.fromData.containerWt = ''
      this.fromData.goodsNo = ''
      this.fromData.lclFlag = ''
      this.boxStat = -1
      this.$refs.containerId.focus()
    },
    addCorBox () {
      this.fromData.docuCode = ''
      this.fromData.certCode = ''
      this.corStat = -1
      this.$refs.docuCode.focus()
    },
    deleteRow (index, rows, str) {
      this.$confirm('确定删除').then(_ => {
        this.loading2 = true
        request({
          url: '/entry/entry/entryList/list/deleteByList?idList=' + this.sonData[index].oid,
          method: 'get'
        }).then(res => {
          this.$message.success('删除成功')
          this.getSonData()
          this.computEnt()
          this.currentRow = {}
          this.loading2 = false
        }).catch((e) => {
          this.loading2 = false
        })
      })
    },
    makeObj (index) {
      let obj = {}
      obj.seqNo = this.fromData.seqNo
      obj.oid = this.sonData[index].oid
      obj.seqNo = this.sonData[index].seqNo
      obj.contrItem = this.sonData[index].contrItem
      obj.codeTS = this.sonData[index].codeTS
      obj.gName = this.sonData[index].gName
      obj.gModel = this.sonData[index].gModel
      obj.gQty = this.sonData[index].gQty
      obj.gUnit = this.sonData[index].gUnit
      obj.declPrice = this.sonData[index].declPrice
      obj.declTotal = this.declTotal
      obj.tradeCurr = this.sonData[index].tradeCurr
      obj.firstQty = this.sonData[index].firstQty
      obj.firstUnit = this.sonData[index].firstUnit
      obj.exgVersion = this.sonData[index].exgVersion
      obj.exgNo = this.sonData[index].exgNo
      // obj.destinationCountry = this.fromData.destinationCountry
      obj.destinationCountry = this.sonData[index].destinationCountry
      obj.secondQty = this.sonData[index].secondQty
      obj.secondUnit = this.sonData[index].secondUnit
      obj.originCountry = this.sonData[index].originCountry
      obj.dutyMode = this.sonData[index].dutyMode
      obj.tradeMode = this.sonData[index].tradeMode
      return obj
    },
    moveUp (index, rows) {
      if (index === undefined && this.multipleSelection.length === 0) {
        this.$message.error('请先勾选需要移动的数据')
        return
      } else if (index === undefined && this.multipleSelection.length) {
        this.multipleSelection.length > 1 && this.$message.warning('只支持单行移动！')
        index = this.sonData.indexOf(this.multipleSelection[0])
      }

      // rows.splice(index, 1)
      if (index !== 0) {
        this.loading2 = true
        request({
          url: '/entry/entry/entryList/sortEntryList?oid=' + this.sonData[index].oid + '&type=UP',
          method: 'post'
        }).then(res => {
          this.loading2 = false
          this.sonData = res.data
        }).catch((e) => {
          this.loading2 = false
        })
      }
    },
    moveDown (index, rows) {
      if (index === undefined && this.multipleSelection.length === 0) {
        this.$message.error('请先勾选需要移动的数据')
        return
      } else if (index === undefined && this.multipleSelection.length) {
        this.multipleSelection.length > 1 && this.$message.warning('只支持单行移动！')
        index = this.sonData.indexOf(this.multipleSelection[0])
      }

      if (index !== this.sonData.length - 1) {
        this.loading2 = true
        request({
          url: '/entry/entry/entryList/sortEntryList?oid=' + this.sonData[index].oid + '&type=DOWN',
          method: 'post'
        }).then(res => {
          this.loading2 = false
          this.sonData = res.data
        }).catch((e) => {
          this.loading2 = false
        })
      }
    },
    getGoodData (isHistory = false) {
      let url = '/cod_cus/codCusComplex/list/chooseData?codeTS=' + this.fromData.codeTS
      this.goodDialogHistory = isHistory
      if (isHistory && this.fromData.tradeCode) {
        // 商品历史记录
        this.goodDialogHistoryKeyword = this.goodDialog ? this.goodDialogHistoryKeyword : this.fromData.codeTS
        this.goodDialog = true
        request({
          url: '/entry/entry/entryList/codCusComplex',
          method: 'get',
          params: {
            codeTS: this.goodDialogHistoryKeyword,
            tradeCode: this.fromData.tradeCode
          }
        }).then(res => {
          this.goodData = res.data
        })
      } else if (isHistory) {
        this.$message.error('境内收发货人企业海关代码不能为空')
      } else {
        // 所有商品列表
        this.loading2 = true
        request({
          url: url,
          method: 'get'
        }).then(res => {
          if (res.data.length > 0) {
            this.goodData = res.data
            this.goodDialog = true
          } else {
            this.$message.error('找不到该编号相同的商品')
          }
          this.loading2 = false
        })
      }
    },

    closeGoodAlt () {
      this.codeTS = ''
      this.goodDialog = true
    },
    sumbitGoods: function () {
      let arr = this.goodElementArr
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].elementNull === '1' && this.fromData['goodElement_' + i].length < 1) {
          this.$message.error(arr[i].element + '不能为空')
          this.$refs['goodElement_' + i].focus()
          return
        }
      }
      this.fromData.gModel = this.goodElement
      this.ruleType = false
      this.$refs.gQty.focus()
    },
    choiseGood: function () {
      this.goodDialog = false
      const curGood = this.goodData[this.goodRadio - 1]
      if (this.goodDialogHistory) {
        this.choiseBody(curGood)
        return
      }
      this.fromData.gName = curGood.gName
      this.goodNum = curGood.codeTS
      this.goodName = curGood.gName
      this.fromData.codeTS = curGood.codeTS
      this.fromData.firstUnit = curGood.unit1 // 第一单位
      this.fromData.firstUnitName = curGood.unitName1
      this.fromData.secondUnit = curGood.unit2
      this.fromData.secondUnitName = curGood.unitName2
      this.fromData.goodType = ''
      this.fromData.goodEnt = ''
      this.fromData.goodSave = ''
      this.fromData.goodOther = ''
      this.fromData.goodGint = ''
      this.fromData.goodCas = ''
      this.fromData.goodPt = ''
      request({
        url: '/cod/entry/entrycusent/getRegCoCgacAndName?copGbCode=' + this.fromData.codeTS,
        method: 'get'
      }).then(res => {
        if (res.data.length === 1) {
          this.fromData.ciqCode = res.data[0].expandNo
          this.fromData.ciqName = res.data[0].hsCname
          setTimeout(() => {
            this.ruleType = true
          }, 500)
        } else if (res.data.length > 1) {
          this.ciqGoodsList = res.data
          setTimeout(() => {
            this.ciqCodeFlag = true
          }, 500)
        }
      }).catch((e) => {
      })
    },
    choiseCiqGood: function () {
      const ciqGood = this.ciqGoodsList[this.ciqGoodRadio - 1]
      if (!ciqGood) {
        this.$message.warning('请选择一条数据!')
        return
      }
      this.fromData.ciqCode = ciqGood.expandNo
      this.fromData.ciqName = ciqGood.hsCname
      this.ciqCodeFlag = false
      this.$nextTick(() => {
        if (this.ciqCodeFlagIsHand) {
          this.saveBody()
        } else {
          this.ruleType = true
        }
        this.ciqCodeFlagIsHand = false
      })
    },
    getMtpType: function (str) {
      if (str === '料件') {
        return 'I'
      } else if (str === '成品') {
        return 'E'
      } else {
        return ''
      }
    },
    showRule: function () {
      this.ruleType = true
      let arr = this.fromData.gModel.split('|')
      this.fromData.goodType = arr[0] || ''
      this.fromData.goodEnt = arr[1] || ''
      this.fromData.goodSave = arr[2] || ''
      this.fromData.goodOther = arr[3] || ''
      this.fromData.goodGint = arr[4] || ''
      this.fromData.goodCas = arr[5] || ''
      this.fromData.goodPt = arr[6] || ''
    },
    fildSeq: function () {
      let _this = this
      let url = '/entry/ems/emsCusBsc/selectEmsCusExgImg?emsNo=' + _this.fromData.manualNo + '&gdsSeqno=' + _this.fromData.contrItem + '&mtpckEndprdTypecd=' + _this.getMtpType(_this.fromData.mtpckEndprdMarkcd)
      request({
        url: url,
        method: 'get'
      }).then(res => {
        // gdecd 账册或者手册商品编码
        // gdsNm 商品名称
        // endprdGdsSpcfModelDesc 规格型号
        //  成交单位 dclUnitcd
        // 币制 dclCurrcd
        // 法定单位 lawfUnitcd
        // 第二法定单位 secdLawfUnitcd
        _this.fromData.codeTS = res.data.gdecd
        _this.fromData.gName = res.data.gdsNm
        _this.fromData.gModel = res.data.endprdGdsSpcfModelDesc
        _this.fromData.gUnit = res.data.dclUnitcd
        _this.commonData.gUnit = _this.dispose(this.backData.gUnit)
        _this.fromData.gUnit = _this.catchText('gUnit')
        _this.fromData.tradeCurr = res.data.dclCurrcd
        _this.commonData.tradeCurr = _this.dispose(this.backData.tradeCurr)
        _this.fromData.tradeCurr = _this.catchText('tradeCurr')
        _this.fromData.firstUnit = res.data.lawfUnitcd
        _this.commonData.firstUnit = _this.dispose(this.backData.firstUnit)
        _this.fromData.firstUnit = _this.catchText('firstUnit')
        _this.fromData.secondUnit = res.data.secdLawfUnitcd
        _this.commonData.secondUnit = _this.dispose(this.backData.secondUnit)
        _this.fromData.secondUnit = _this.catchText('secondUnit')
      })
    },
    /**
     * 返填附属主表的数据
     */
    getSubData () {
      this.getMrakNoAtt() // 获取附件
      this.getEntryCopList() // 获取企业资质
      this.getAppEntry() /// 检验检疫申报要素
      this.computEnt() // 表体总价计算
    },
    /**
     * 根据正则匹配json
     * @param a
     * @param b
     * @returns {*}
     */
    findKeyV (a, b) {
      var reg = RegExp(b)
      if (typeof (a) === 'object' && Object.prototype.toString.call(a).toLowerCase() === '[object object]' && !a.length) {
        for (var p in a) {
          if (p.match(reg)) {
            if (p.includes('(')) {
              var c = p
              if (c.includes('地区')) {
                c = c.replace('(地区)', '')
              }
              c = c.split('(')[1].replace(')', '')
              return [c, a[p].replace(':', '')]
            } else {
              return a[p].replace(':', '')
            }
          }
        }
      }
      return ''
    },
    /**
     * ocr识别自动填充
     */
    ocrAutoFill (data) {
      if (data['单据名称'].match('报关单')) {
        const ocrLoading = this.$loading({
          lock: true,
          text: '数据已识别，正在暂存表头...',
          spinner: 'el-icon-loading',
          background: 'rgba(0,0,0,0.7)'
        })
        this.fromData.customMaster = '8013'
        if (data['进出口标识'].match('进口')) {
          this.fromData.ieFlag = 'I'
        } else if (data['进出口标识'].match('出口')) {
          this.fromData.ieFlag = 'E'
        }
        this.fromData.seqNo = data['预录入编号']
        this.fromData.entryId = data['海关编号'].replace(/[^0-9]/ig, '')

        if (typeof (this.findKeyV(data, '境内[收发][货贷]人')) == 'object') {
          this.fromData.tradeCodeScc = this.findKeyV(data, '境内[收发][货贷]人')[0]
          this.fromData.tradeName = this.findKeyV(data, '境内[收发][货贷]人')[1]
        } else if (typeof (this.findKeyV(data, '境内[收发][货贷]人')) == 'string') {
          this.fromData.tradeName = this.findKeyV(data, '境内[收发][货贷]人')
        }
        this.fromData.iePort = this.findKeyV(data, '[进出]境关别')[0]
        var date1 = this.findKeyV(data, '[进出]口日期') == null ? '' : this.findKeyV(data, '[进出]口日期')
        this.fromData.ieDate = date1 == '' ? '' : date1.slice(0, 4) + '-' + date1.slice(4, 6) + '-' + date1.slice(6)
        var date2 = data['申报日期'] == null ? '' : data['申报日期']
        this.fromData.dclTime = date2.slice(0, 4) + '-' + date2.slice(4, 6) + '-' + date2.slice(6)
        this.fromData.manualNo = this.findKeyV(data, '备案[号]*').replace(/[ ]/g, '')

        if (typeof (this.findKeyV(data, '境外[收发][货贷]人')) == 'object') {
          if (this.fromData.ieFlag == 'I') {
            this.fromData.overseasConsignorCode = this.findKeyV(data, '境外[收发][货贷]人')[0]
            this.fromData.overseasConsignorEname = this.findKeyV(data, '境外[收发][货贷]人')[1]
          }
          if (this.fromData.ieFlag == 'E') {
            this.fromData.overseasConsigneeCode = this.findKeyV(data, '境外[收发][货贷]人')[0]
            this.fromData.overseasConsigneeEname = this.findKeyV(data, '境外[收发][货贷]人')[1]
          }
        } else if (typeof (this.findKeyV(data, '境外[收发][货贷]人')) == 'string') {
          if (this.fromData.ieFlag == 'I') {
            this.fromData.overseasConsignorEname = this.findKeyV(data, '境外[收发][货贷]人')
          }
          if (this.fromData.ieFlag == 'E') {
            this.fromData.overseasConsigneeEname = this.findKeyV(data, '境外[收发][货贷]人')
          }
        }
        this.fromData.trafMode = this.findKeyV(data, '运输方式')[0]
        this.fromData.trafName = this.findKeyV(data, '运输工具名称[及]航次号').split('\/')[0]
        this.fromData.voyNo = this.findKeyV(data, '运输工具名称[及]航次号').split('\/')[1]
        this.fromData.entryFreeTxt.voyNo = this.findKeyV(data, '运输工具名称[及]航次号').split('\/')[1]
        this.fromData.billNo = this.findKeyV(data, '提运单号').replace(/[ ]/g, '')

        this.fromData.ownerCodeScc = this.findKeyV(data, '生产销[售告]单位|消费使用单位')[0]
        this.fromData.ownerName = this.findKeyV(data, '生产销[售告]单位|消费使用单位')[1]
        this.fromData.tradeMode = this.findKeyV(data, '监管方式')[0]
        this.fromData.cutMode = this.findKeyV(data, '征免性质')[0]
        this.fromData.licenseNo = this.findKeyV(data, '许可证号')

        this.fromData.contrNo = this.findKeyV(data, '合同协议号')
        this.fromData.tradeAreaCode = this.findKeyV(data, '贸易国')[0]
        this.fromData.tradeCountry = this.findKeyV(data, '运抵国|启运国')[0]
        var distinatePort = this.findKeyV(data, '指运港|经停港')[0]
        var distinatePortL3 = distinatePort.substring(distinatePort.length - 3).replace(/O/g, '0').replace(/o/g, '0')
        this.fromData.distinatePort = distinatePort.substring(0, distinatePort.length - 3) + distinatePortL3
        this.fromData.entyPortCode = this.findKeyV(data, '离境口岸|入境口岸')[0]

        this.fromData.wrapType = this.findKeyV(data, '包装种类')[0]
        this.fromData.packNo = this.findKeyV(data, '件[数敏最缴]')
        if (typeof (this.findKeyV(data, '毛重|锺[(]*')) === 'string') {
          this.fromData.grossWet = this.findKeyV(data, '毛重|锺[(]*').replace(/ /g, '')
        } else {
          this.fromData.grossWet = this.findKeyV(data, '毛重|锺[(]*')[1].replace(/ /g, '')
        }
        if (typeof (this.findKeyV(data, '净重')) === 'string') {
          this.fromData.netWt = this.findKeyV(data, '净重').replace(/[ ]/g, '')
        } else {
          this.fromData.netWt = this.findKeyV(data, '净重')[1].replace(/[ ]/g, '')
        }
        this.fromData.transMode = this.findKeyV(data, '成交方式')[0]
        this.fromData.feeRate = this.findKeyV(data, '运费')
        this.fromData.insurRate = this.findKeyV(data, '保费')
        this.fromData.otherRate = this.findKeyV(data, '杂费')

        for (var m of data['随附单证及编号'].split(',')) {
          if (m.match('保税核注清单')) {
            this.fromData.acmpForm = 'a'
            this.fromData.docuCode = 'a'
            this.fromData.certCode = m.split(':')[1].replace('保税核注清单', '')
            this.coreData = [{ docuCode: this.fromData.docuCode, certCode: this.fromData.certCode }]
          }
        }
        // 单据尾部
        var agentStr = data['申报单位']
        this.fromData.agentCodeScc = agentStr.substring(0, agentStr.indexOf(')')).replace('(', '').replace(')', '')
        this.fromData.agentName = agentStr.substring(agentStr.indexOf(')')).replace(')', '')
        this.fromData.noteS = this.findKeyV(data, '标记唛码及备[注生往]')
        let url = '/entry/entry/entryHead/list/add'
        request({
          url: url,
          method: 'post',
          showErrorMsg: false,
          data: this.fromData
        }).then(res => {
          ocrLoading.close()
          if (res.code === 1) {
            for (let key in this.fromData) {
              this.fromData[key] = res.data[key] || ''
            }
            this.fromData.seqNo = res.data.seqNo
            this.fromData.oid = res.data.oid
            // 表体内容
            let listData = data['表体']
            let list = []
            for (var val of listData) {
              let listContent = {}
              listContent.gNo = val['项号']
              let codeTSStr = val['商品编号'].split(' ')
              if (codeTSStr.length > 1) {
                listContent.contrItem = codeTSStr[1].slice(3).replace(/[^0-9]/ig, '')
              }
              listContent.codeTS = codeTSStr[0].substring(val['商品编号'].split(' ')[0].length - 10)

              let gNameStr = this.findKeyV(val, '商[品晶]名称').split(' ')
              if (gNameStr.length > 1) {
                listContent.gModel = gNameStr[1].slice(3).replace(/[()]/g, '')
              }
              listContent.gName = gNameStr[0].slice(3).replace(/[()]/g, '')

              let gStrs = val['数量及单位'].split(' ')
              for (var v of gStrs) {
                if (v.startsWith('[0]')) {
                  listContent.firstQty = v.slice(3).replace(/[^0-9]/ig, '')
                  listContent.firstUnit = this.catchIdByText('gUnit', v.slice(3).replace(/\d+/g, ''))
                  listContent.firstUnitName = v.slice(3).replace(/\d+/g, '')
                } else if (v.startsWith('[1]')) {
                  listContent.secondQty = v.slice(3).replace(/[^0-9]/ig, '')
                  listContent.secondUnit = this.catchIdByText('gUnit', v.slice(3).replace(/\d+/g, ''))
                  listContent.secondUnitName = v.slice(3).replace(/\d+/g, '')
                } else if (v.startsWith('[2]')) {
                  listContent.gQty = v.slice(3).replace(/[^0-9]/ig, '')
                  listContent.gUnit = this.catchIdByText('gUnit', v.slice(3).replace(/\d+/g, '').replace('.', ''))
                }
              }
              let st = this.findKeyV(val, '单价/总价/[币市]制').split(' ')
              for (var v of st) {
                if (v.startsWith('[0]')) {
                  listContent.declPrice = v.slice(3).replace(/[^0-9]/ig, '')
                } else if (v.startsWith('[1]')) {
                  listContent.declTotal = v.slice(3)
                } else if (v.startsWith('[2]')) {
                  listContent.tradeCurr = this.catchIdByText('tradeCurr', v.slice(3))
                }
              }
              listContent.originCountry = this.findKeyV(val, '原产[国画](地区)').replace(/[^A-Z]/ig, '')
              listContent.destinationCountry = this.findKeyV(val, '最终目的[国画](地区)').replace(/[^A-Z]/ig, '')
              let dutyModeStr = this.findKeyV(val, '征[免兔]')
              if (dutyModeStr.match(/[全]/)) {
                listContent.dutyMode = '3'
              } else {
                listContent.dutyMode = dutyModeStr.replace(/[^0-9]/ig, '')
              }
              let districtCodeStr = this.findKeyV(val, '境内货源地|境内目的地')
              districtCodeStr = districtCodeStr.substring(districtCodeStr.indexOf('(') + 1, districtCodeStr.indexOf(')'))
              if (districtCodeStr.indexOf('/') > 0) {
                listContent.districtCode = districtCodeStr.split('/')[0]
                listContent.destCode = districtCodeStr.split('/')[1]
              } else {
                listContent.districtCode = districtCodeStr
              }

              list.push(listContent)
            }
            this.sonData = list
            this.fromData.gNo = this.sonData.length + 1
            if (list.length > 0 || this.coreData.length > 0) {
              const ocrBodyLoading = this.$loading({
                lock: true,
                text: '正在保存表体或随附单据...',
                spinner: 'el-icon-loading',
                background: 'rgba(0,0,0,0.7)'
              })
              let bodyReqs = []
              let coreReqs = []
              this.sonData.map(item => {
                item.seqNo = this.fromData.seqNo
                bodyReqs.push(
                  request({
                    url: '/entry/entry/entryList/list/add',
                    method: 'post',
                    data: item
                  })
                )
              })
              this.coreData.map(item => {
                item.seqNo = this.fromData.seqNo
                coreReqs.push(
                  request({
                    url: '/entry/entry/entryLicenseDocus/list/add',
                    method: 'post',
                    data: item
                  })
                )
              })
              Promise.all(bodyReqs).then(res => {
                this.$message.success('表体保存成功')
              }).catch(e => {
                console.log(e)
              })
              Promise.all(coreReqs).then(res => {
                this.$message.success('随附单证保存成功')
              }).catch(e => {
                console.log(e)
              })
              setTimeout(function () {
                ocrBodyLoading.close()
              }, 2000)
            }
          } else {
            this.$message.error('表头暂存失败！')
          }
        }).catch((e) => {
          ocrLoading.close()
          let msg = ''
          if (e.data && Array.isArray(e.data)) {
            msg = e.data.map(el => {
              return `<p>${el.message}</p>`
            }).join('')
          } else if (typeof e.data === 'string') {
            msg = e.data
          }
          this.$message({
            dangerouslyUseHTMLString: true,
            message: `<div>${msg}</div>`,
            type: 'warning'
          })
        })
      } else {
        this.$message('识别数据异常!')
        return
      }

    }
  },
  created () {
    let _this = this
    this.routeQuery = this.$route.query
    this.fromData.ieFlag = this.routeQuery.ieFlag || 'I'
    this.$options.customOption.documentKeyDownFn = function (event) {
      if (event.keyCode === 13 && _this.seqActive === true) { // 备案序号激活状态下按回车
        // _this.fildSeq()
      } else if (event.keyCode === 13 && _this.goodDialog === true) { // 商品列表窗口打开状态下回车
        _this.choiseGood()
        return
      } else if (event.keyCode === 13 && _this.ciqCodeFlag === true) { // 检疫编码列表打开状态下回车
        _this.choiseCiqGood()
        return
      }
      if (event.keyCode === 13 && _this.tab) { // 回车
        this.tab = false
        if (_this.codeId === 'despPortCode') {
          _this.otherMatterFlag = true
          return
        } else if (_this.codeId === 'origBoxFlag') {
          _this.specilBussniessFlag = true
          return
        } else if (_this.codeId === 'prodBatchNo' && _this.fromData.ieFlag !== 'E') {
          _this.saveCiqGoodModel()
          return
        } else if (_this.codeId === 'mnufctrRegName' && _this.fromData.ieFlag === 'E') {
          _this.saveCiqGoodModel()
          return
        } else if (_this.codeId === 'licWrtofQty') {
          _this.saveLicList()
          return
        } else if (_this.codeId === 'pricePerUnit') {
          _this.saveVinList()
          return
        } else if (_this.goodElementArr.length > 0 && _this.codeId === 'goodElement_' + (_this.goodElementArr.length - 1)) {
          _this.sumbitGoods()
          return
        } else if (_this.codeId === 'ecoGNO') {
          _this.saveEcoList()
          return
        } else if (_this.codeId === 'specilBussniessFlag') {
          _this.specilBussniessFlag = false
          _this.saveTable()
          return
        } else if (_this.codeId === 'pItimes3') {
          _this.otherMatterFlag = false
          setTimeout(() => {
            _this.saveTable()
          }, 500)
          return
        } else if (_this.codeId === 'dangPackSpec') {
          _this.dangerGoodsFlag = false
          _this.saveBody()
        } else if (_this.codeId === 'codeTS') {
          if (_this.fromData.codeTS.length < 4) {
            _this.$message.error('请输入不少于4位数的商品编号数')
          } else {
            _this.getGoodData()
            return
          }
        } else if (_this.codeId === 'entQualifNo') {
          _this.saveEntryCopList() // 保存资质编号
          return
        } else if (_this.codeId === 'contactsPhone') {
          _this.saveContacts() // 保存使用单位联系人
          return
        } else if (_this.codeId === 'goodPt') {
          _this.sumbitGoods()
        } else if (_this.codeId === 'dutyMode' || _this.codeId === 'goodsPackNo') {
          document.getElementById('goodCoreId').focus()
          setTimeout(() => {
            _this.saveBody()
          })
        } else if (_this.codeId === 'gQty') {
          document.getElementById('gQty').blur()
          return
        } else if (_this.codeId === 'tradeCurr' && _this.gQtyFlag) {
          _this.changeDecl(_this.acGQty)
          return
        }
        setTimeout(function () {
          _this.getInpit()
        }, 100)
      } else if (event.keyCode === 38 && _this.goodDialog === true) { // 上箭头
        _this.goodRadio = _this.goodRadio > 1 ? _this.goodRadio - 1 : 1
      } else if (event.keyCode === 40 && _this.goodDialog === true) { // 下箭头
        _this.goodRadio = _this.goodRadio >= _this.goodData.length ? _this.goodData.length : _this.goodRadio + 1
      } else if (event.keyCode === 38 && _this.ciqCodeFlag === true) { // 上箭头
        _this.ciqGoodRadio = _this.ciqGoodRadio > 1 ? _this.ciqGoodRadio - 1 : 1
      } else if (event.keyCode === 40 && _this.ciqCodeFlag === true) { // 下箭头
        _this.ciqGoodRadio = _this.ciqGoodRadio >= _this.ciqGoodsList.length ? _this.ciqGoodsList.length : _this.ciqGoodRadio + 1
      } else if (event.keyCode === 37 && _this.gQtyFlag === true) { // 左箭头
        _this.acGQty = 1
      } else if (event.keyCode === 39 && _this.gQtyFlag === true) { // 右箭头
        _this.acGQty = 2
      }
    }

    document.addEventListener('keydown', this.$options.customOption.documentKeyDownFn)

    let url = '/redis/getDataSource?tableNames=codCusWorldFirstDistrict%2CcodCusCustomsfec%2CcodCusCustomsrel%2CcodCusTransf%2CcodCusTrade%2CcodCusLevymode%2CcodCusTrans%2CcodCusDistrictrel%2CcodCusChinaregionalism%2CcodStdContaParam%2CcodCusCountryNew%2CcodCusPortlinNew%2CcodCusDomesticPort%2CcodCusWrap%2CcodCusCurrNew%2CcodCusLevytype%2CcodCusLicensedocu%2CcodCusUnit%2CcodCusOffice%2CcodCusRelatedreasons%2CcodCusPackingtype%2CcodCusProductPermiType%2CcodCusCertBillName%2CcodCusSpecialbuss%2CcodCusPermittype%2CcodCusBusinessMatters%2CcodCusPurpose%2CcodCusGoodsprop%2CcodCusDangerbag%2CcodCusEdoctype'
    request({
      url: url,
      method: 'get'
    }).then(res => {
      this.otherPackingType = res.data.codCusPackingtype // 其他包装
      // 检验检疫申报要素
      this.certBillName = res.data.codCusCertBillName.map(e => {
        e.applOri = 1
        e.applCopyQuan = 2
        return e
      })
      this.backData.goodsPropList = res.data.codCusGoodsprop // 货物属性
      this.backData.specialbussData = res.data.codCusSpecialbuss // 特殊业务标识
      this.backData.customMaster = res.data.codCusCustomsfec
      this.backData.iePort = res.data.codCusCustomsfec
      this.backData.trafMode = res.data.codCusTransf
      this.backData.tradeMode = res.data.codCusTrade
      this.backData.cutMode = res.data.codCusLevytype
      this.backData.tradeCountry = res.data.codCusCountryNew
      this.backData.distinatePort = res.data.codCusPortlinNew
      this.backData.districtCode = res.data.codCusDistrictrel
      // this.backData.destCode = res.data.codCusDistrictrel
      this.backData.destCode = res.data.codCusChinaregionalism
      // this.backData.origPlaceCode = res.data.codCusDistrictrel
      this.backData.origPlaceCode = res.data.codCusWorldFirstDistrict

      this.backData.transMode = res.data.codCusTrans
      this.backData.feeMark = [
        {
          id: '1', text: '率'
        },
        {
          id: '2', text: '单价'
        },
        {
          id: '3', text: '总价'
        }
      ]
      this.backData.feeCurr = res.data.codCusCurrNew
      this.backData.insurMark = [
        {
          id: '1', text: '率'
        },
        {
          id: '3', text: '总价'
        }
      ]
      this.backData.insurCurr = res.data.codCusCurrNew
      this.backData.tradeCurr = res.data.codCusCurrNew
      this.backData.otherMark = [
        {
          id: '1', text: '率'
        },
        {
          id: '3', text: '总价'
        }
      ]
      this.backData.otherCurr = res.data.codCusCurrNew
      // this.backData.wrapType = res.data.codCusWrap
      this.backData.wrapType = res.data.codCusPackingtype
      this.backData.tradeAreaCode = res.data.codCusCountryNew
      // this.backData.entyPortCode = res.data.codCusPortlinNew
      this.backData.entyPortCode = res.data.codCusDomesticPort
      this.backData.despPortCode = res.data.codCusPortlinNew
      this.backData.destinationCountry = res.data.codCusCountryNew
      this.backData.originCountry = res.data.codCusCountryNew
      this.backData.dutyMode = res.data.codCusLevymode
      this.backData.pItimes1 = this.backData.pItimes2 = this.backData.pItimes3 = [
        {
          id: '0', text: '否'
        },
        {
          id: '1', text: '是'
        },
        {
          id: '9', text: '空'
        }
      ]
      this.backData.containerMd = res.data.codStdContaParam
      this.backData.docuCode = res.data.codCusLicensedocu
      this.backData.gUnit = res.data.codCusUnit
      this.backData.orgCode = res.data.codCusOffice
      this.backData.vsaOrgCode = res.data.codCusOffice
      this.backData.inspOrgCode = res.data.codCusOffice
      this.backData.purpOrgCode = res.data.codCusOffice
      this.backData.correlationReasonFlag = res.data.codCusRelatedreasons
      this.backData.origBoxFlag = [
        {
          id: '0', text: '否'
        },
        {
          id: '1', text: '是'
        }
      ]
      this.backData.lclFlag = [
        {
          id: '0', text: '否'
        },
        {
          id: '1', text: '是'
        }
      ]
      this.backData.entQualifTypeCode = res.data.codCusProductPermiType
      this.backData.licTypeCode = res.data.codCusPermittype
      this.backData.useTo = res.data.codCusPurpose
      this.backData.noDangFlag = [
        {
          id: '0', text: '否'
        },
        {
          id: '1', text: '是'
        }
      ]
      this.backData.dangPackType = [
        {
          id: '1', text: '一类'
        },
        {
          id: '2', text: '二类'
        },
        {
          id: '3', text: '三类'
        }
      ]
      this.backData.edocCode = res.data.codCusEdoctype
      this.backData.billType = [
        {
          id: '1', text: '普通备案清单'
        },
        {
          id: '2', text: '先进区后报关'
        },
        {
          id: '3', text: '分送集报备案清单'
        },
        {
          id: '4', text: '分送集报报关单'
        }
      ]

      let seq = this.seqNo || this.$route.query.seqNo
      if (!seq && this.userInfo.copGbCode) {
        this.fromData.agentCodeScc = this.userInfo.copGbCode
        request({
          url: '/entry/entry/entrycusent/getRegCoCgacAndName?copGbCode=' + this.fromData.agentCodeScc,
          method: 'get'
        }).then(res => {
          this.fromData.agentCode = res.data.regCoCgac
          this.fromData.unitInspCode = res.data.intlRegNum
          this.fromData.agentName = res.data.entName
        }).catch((e) => {
          this.fromData.agentCode = ''
          this.fromData.unitInspCode = ''
          this.fromData.agentName = ''
        })
      } else if (seq) {
        _this.elmLoading = true
        request({
          url: '/entry/customs/cb/querycusdeclare?seqNo=' + seq,
          method: 'get'
        }).then(res => {
          _this.oid = res.data.entryHead.oid
          _this.elmLoading = false
          _this.boxData = res.data.entryContainer
          _this.coreData = res.data.licenseDocusList
          _this.sonData = res.data.entryList
          // _this.fromData = Object.assign({}, res.data.entryHead)
          _this.fromData.ieFlag = res.data.entryHead.ieFlag || 'I'
          _this.fromData.customMaster = _this.changeStr(res.data.entryHead.customMaster || '', 'customMaster')
          _this.fromData.chkStatus = res.data.entryHead.chkStatus || ''
          _this.fromData.cusCiqNo = res.data.entryHead.cusCiqNo || ''
          _this.fromData.seqNo = res.data.entryHead.seqNo || ''
          _this.fromData.realSeqNo = res.data.entryHead.realSeqNo || ''
          _this.fromData.preEntryId = res.data.entryHead.preEntryId || ''
          _this.fromData.entryId = res.data.entryHead.entryId || ''
          _this.fromData.iePort = _this.changeStr(res.data.entryHead.iePort || '', 'iePort')
          _this.fromData.manualNo = res.data.entryHead.manualNo || ''
          _this.fromData.contrNo = res.data.entryHead.contrNo || ''
          _this.fromData.ieDate = res.data.entryHead.ieDate || ''
          _this.fromData.dclTime = res.data.entryHead.dclTime || ''
          _this.fromData.tradeCode = res.data.entryHead.tradeCode || ''
          _this.fromData.tradeCodeScc = res.data.entryHead.tradeCodeScc || ''
          _this.fromData.tradeName = res.data.entryHead.tradeName || ''
          _this.fromData.ownerCode = res.data.entryHead.ownerCode || ''
          _this.fromData.ownerCodeScc = res.data.entryHead.ownerCodeScc || ''
          _this.fromData.ownerName = res.data.entryHead.ownerName || ''
          _this.fromData.agentCode = res.data.entryHead.agentCode || ''
          _this.fromData.agentCodeScc = res.data.entryHead.agentCodeScc || ''
          _this.fromData.agentName = res.data.entryHead.agentName || ''
          _this.fromData.trafMode = _this.changeStr(res.data.entryHead.trafMode || '', 'trafMode')
          _this.fromData.trafName = res.data.entryHead.trafName || ''
          _this.fromData.billNo = res.data.entryHead.billNo || ''
          _this.fromData.tradeMode = _this.changeStr(res.data.entryHead.tradeMode || '', 'tradeMode')
          _this.fromData.cutMode = _this.changeStr(res.data.entryHead.cutMode || '', 'cutMode')
          _this.fromData.licenseNo = res.data.entryHead.licenseNo || ''
          _this.fromData.tradeCountry = _this.changeStr(res.data.entryHead.tradeCountry || '', 'tradeCountry')
          _this.fromData.distinatePort = _this.changeStr(res.data.entryHead.distinatePort || '', 'distinatePort')
          _this.fromData.districtCode = _this.changeStr(res.data.entryHead.districtCode || '', 'districtCode')
          _this.dealType = res.data.entryHead.transMode
          _this.fromData.transMode = _this.changeStr(res.data.entryHead.transMode || '', 'transMode')
          _this.feeMon = parseInt(res.data.entryHead.feeMark)
          _this.fromData.feeMark = _this.changeStr(res.data.entryHead.feeMark || '', 'feeMark')
          _this.fromData.feeRate = res.data.entryHead.feeRate || ''
          _this.fromData.feeCurr = _this.changeStr(res.data.entryHead.feeCurr || '', 'feeCurr')
          _this.proMon = parseInt(res.data.entryHead.insurMark)
          _this.fromData.insurMark = _this.changeStr(res.data.entryHead.insurMark || '', 'insurMark')
          _this.fromData.insurRate = res.data.entryHead.insurRate || ''
          _this.fromData.insurCurr = _this.changeStr(res.data.entryHead.insurCurr || '', 'insurCurr')
          _this.otherMon = parseInt(res.data.entryHead.otherMark)
          _this.fromData.otherMark = _this.changeStr(res.data.entryHead.otherMark || '', 'otherMark')
          _this.fromData.otherRate = res.data.entryHead.otherRate || ''
          _this.fromData.otherCurr = _this.changeStr(res.data.entryHead.otherCurr || '', 'otherCurr')
          _this.fromData.packNo = res.data.entryHead.packNo || ''
          _this.fromData.wrapType = _this.changeStr(res.data.entryHead.wrapType || '', 'wrapType')
          _this.fromData.grossWet = res.data.entryHead.grossWet || ''
          _this.fromData.netWt = res.data.entryHead.netWt || ''
          _this.fromData.tradeAreaCode = _this.changeStr(res.data.entryHead.tradeAreaCode || '', 'tradeAreaCode')
          _this.fromData.promiseItmes = res.data.entryHead.promiseItmes || ''
          _this.fromData.containerNo = res.data.entryHead.containerNo || ''
          _this.fromData.mtpckEndprdMarkcd = res.data.entryHead.mtpckEndprdMarkcd || ''
          _this.fromData.entryType = res.data.entryHead.entryType || ''
          _this.fromData.acmpForm = res.data.entryHead.acmpForm || ''
          _this.fromData.noteS = res.data.entryHead.noteS || ''
          _this.fromData.entryFreeTxt.voyNo = res.data.entryFreeTxt.voyNo
          _this.fromData.entryFreeTxt.relId = res.data.entryFreeTxt.relId
          _this.fromData.entryFreeTxt.relManNo = res.data.entryFreeTxt.relManNo
          _this.fromData.entryFreeTxt.bonNo = res.data.entryFreeTxt.bonNo
          _this.fromData.entryFreeTxt.cusFie = res.data.entryFreeTxt.cusFie
          /* 表头新增字段 */
          _this.fromData.overseasConsignorCode = res.data.entryHead.overseasConsignorCode // 境外收发货人代码-进口
          _this.fromData.overseasConsignorEname = res.data.entryHead.overseasConsignorEname // 境外收发货人英文名称-进口
          _this.fromData.overseasConsigneeCode = res.data.entryHead.overseasConsigneeCode // 境外收发货人代码-出口
          _this.fromData.overseasConsigneeEname = res.data.entryHead.overseasConsigneeEname // 境外收发货人英文名称-出口
          _this.fromData.otherPacks = res.data.otherPack.map(el => {
            el = el.packType
            return el
          }).join(',')
          _this.fromData.entyPortCode = _this.changeStr(res.data.entryHead.entyPortCode || '', 'entyPortCode') // 入境-离境口岸
          _this.fromData.goodsPlace = res.data.entryHead.goodsPlace // 货物存放点
          _this.fromData.distinatePort = _this.changeStr(res.data.entryHead.distinatePort || '', 'distinatePort') // 经停港-指运港
          _this.fromData.despPortCode = _this.changeStr(res.data.entryHead.despPortCode || '', 'despPortCode') // 启运港
          _this.fromData.markNo = res.data.entryHead.markNo // 标记唛码的文字描述
          _this.fromData.entryType = _this.changeStr(res.data.entryHead.entryType || '', 'entryType') // 报关单类型
          _this.fromData.type = res.data.entryHead.type // 单据类型
          _this.fromData.chkSurety = res.data.entryHead.chkSurety // 担保验放
          _this.fromData.orgCode = _this.changeStr(res.data.entryHead.orgCode || '', 'orgCode') // 检验检疫受理机关
          _this.fromData.vsaOrgCode = _this.changeStr(res.data.entryHead.vsaOrgCode || '', 'vsaOrgCode') // 领证机关
          _this.fromData.inspOrgCode = _this.changeStr(res.data.entryHead.inspOrgCode || '', 'inspOrgCode') // 口岸检疫机关
          _this.fromData.despDate = res.data.entryHead.despDate // 启运日期
          _this.fromData.bLNo = res.data.entryHead.bLNo // B/L号
          _this.fromData.purpOrgCode = _this.changeStr(res.data.entryHead.purpOrgCode || '', 'purpOrgCode') // 目的地检验检疫机关
          _this.fromData.correlationNo = res.data.entryHead.correlationNo // 关联号码
          _this.fromData.correlationReasonFlag = _this.changeStr(res.data.entryHead.correlationReasonFlag || '', 'correlationReasonFlag') // 关联理由
          _this.fromData.origBoxFlag = _this.changeStr(res.data.entryHead.origBoxFlag || '', 'origBoxFlag') // 原集装箱标识
          _this.fromData.specDeclFlag = res.data.entryHead.specDeclFlag // 特殊业务标识
          _this.fromData.billType = _this.changeStr(res.data.entryHead.billType || '', 'billType') // 备案清单类型
          _this.fromData.inInspCode = res.data.entryHead.inInspCode
          _this.fromData.outInspCode = res.data.entryHead.outInspCode
          _this.fromData.unitInspCode = res.data.entryHead.unitInspCode
          _this.fromData.approveType = res.data.entryHead.approveType
          _this.fromData.approveTime = res.data.entryHead.approveTime
          _this.fromData.approveNote = res.data.entryHead.approveNote
          _this.fromData.approvePer = res.data.entryHead.approvePer
          _this.getSubData()
          setTimeout(() => {
            _this.$refs.customMaster.focus()
          })
        }).catch(e => {
          this.elmLoading = false
        }).finally(()=>{
          this.$nextTick(()=>{
            this.$emit('load')
          })
        })
      }
    })
    let url2 = '/redis/getDictionary?dictionaryValue=MTPCK_TYPECD,ENTRY_TYPE,ELEMENT,ELEMENT_ENJOY,DUTY_MODE'
    request({
      url: url2,
      method: 'get'
    }).then(res => {
      this.backData.entryType = res.data.ENTRY_TYPE
      this.backData.goodType = res.data.ELEMENT
      this.backData.goodEnt = res.data.ELEMENT_ENJOY
    })
  },
  destroyed () {
    document.removeEventListener('keydown', this.$options.customOption.documentKeyDownFn)
  },
  mounted () {
    // 根据字典名获取下拉
    getDictionary(this.dictionaryValue).then(res => {
      this.optionDictionary = res.data
    })
  }
}
</script>
<style lang="scss" scoped>
a:hover {
  color: #007bff;
  text-decoration: none;
}

.no-border {
  border: none !important;
}

.entryBox {
  // margin-bottom: 30px;
  // margin-top: 20px;
  .cont {
    margin-top: 5px;
    background: white;
  }

  .main-table {
    display: block;
  }

  .son-table {
    border: 1px solid rgb(249, 211, 157);
    margin-top: 5px;
  }

  .contr-btn {
    padding: 2px 10px;
  }

  .son-data-box {
    margin-top: 5px;
    border-top: 1px solid rgb(204, 204, 204);
  }

  .container-box {
    overflow: visible;
    padding-right: 15px;
  }

  .cbox-card-card1 {
    border: 1px solid rgb(204, 204, 204);
    margin-top: 70px;
  }

  .altBox {
    padding-left: 20px;
    padding-right: 20px;

    .altMain {
      border-top: 1px solid rgb(204, 204, 204);
      border-left: 1px solid rgb(204, 204, 204);
    }

    .tle {
      font-size: 24px;
      line-height: 64px;
      text-align: center;
      color: rgb(51, 51, 51);
    }
  }

  .goodBox {
    padding-top: 0;
  }
}

.markno-img {
  display: block;
  margin: 0 auto;
  max-width: 100%;
  max-height: 500px;
}

.btn-block {
  width: 100%;
}

.cg-unit {
  display: inline-block;
  margin: 0 20px;
  padding: 12px 20px;
  text-align: center;
  line-height: 1;
  font-size: 14px;
  color: #409eff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
  background: #ecf5ff;
  cursor: pointer;
}

.cg-unit.active,
.cg-unit:hover {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}
</style>
<style lang="scss">
$inputHeigth: 20px;
.entryBox {
  label {
    margin-bottom: 0;
  }

  .main-table {
    border: 1px solid rgb(143, 194, 236);
  }

  .contr-btn,
  .pg-button-box {
    .el-button--medium {
      padding: ($inputHeigth - 18)/2 1.5em !important;
      font-size: 12px;
    }
  }

  .el-button--medium.is-circle {
    padding: 0;
  }

  .el-button--mini {
    padding: 5px 12px;
    /*padding-top: 5px;*/
    /*padding-bottom: 5px;*/
  }

  .el-input--mini .el-input__icon {
    line-height: $inputHeigth;
    font-size: 14px;
    width: 1em;
  }

  .el-form-item {
    margin-bottom: 0;
  }

  .el-form-item__content {
    line-height: 1;

    > .el-input {
      display: block;
    }
  }

  .el-form-item__label {
    border-right: 1px solid rgb(204, 204, 204);
    border-bottom: 1px solid rgb(204, 204, 204);
    background: rgb(250, 250, 250);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    line-height: $inputHeigth - 1;
  }

  .entry-list-box {
    .el-form-item__label {
      border: none;
      line-height: 22px;
    }

    .el-input--mini {
      margin-bottom: 10px;

      .el-input__inner {
        box-sizing: border-box;
        display: block;
        padding: 0 0.5em;
        height: 22px;
        line-height: 22px;
        border: 1px solid rgb(204, 204, 204);
      }
    }
  }

  .el-input--mini {
    .el-input__inner {
      box-sizing: border-box;
      display: block;
      padding: 0 0.5em;
      height: $inputHeigth;
      line-height: $inputHeigth;
      border-radius: 0;
      border-top: none;
      border-left: none;
      border-right: 1px solid rgb(204, 204, 204);
      border-bottom: 1px solid rgb(204, 204, 204);
      background: none;
    }
  }

  .el-input.is-disabled .el-input__inner {
    border-right: 1px solid rgb(204, 204, 204);
    border-bottom: 1px solid rgb(204, 204, 204);
    background: rgb(235, 235, 235);
  }

  .el-input--prefix .el-input__prefix {
    padding-left: 0;
  }

  .el-input__suffix .check-tip {
    color: #e6a23c;
    margin-top: 2px;
    font-size: 14px;
  }

  .check-tooltip {
    color: #e6a23c;
  }

  .el-input--prefix .el-input__inner {
    padding-left: 2em;
  }

  .no-mouse {
    background: rgb(212, 236, 255);
  }

  .el-form-item__error {
    top: 0;
    line-height: $inputHeigth;
    padding: 0;
    left: 100%;
    width: 188px;
    padding-left: 10px;
    background: white;
    z-index: 2;
  }

  .el-autocomplete {
    display: block;
    width: 100%;
    z-index: 1;

    > .el-input {
      display: block;
    }
  }

  .el-form-item.is-error .el-input__inner,
  .el-form-item.is-success .el-input__inner {
    border-color: #ccc;
  }

  .el-form-item.is-error .el-input__inner,
  .el-form-item.is-error .el-input__inner:focus,
  .el-form-item.is-success .el-input__inner,
  .el-form-item.is-success .el-input__inner:focus {
    border-color: #ccc;
  }

  .is-error .el-input__inner {
    background: rgba(237, 70, 70, 0.3);
  }

  .el-radio__label {
    display: none;
  }

  .el-table--mini th,
  .el-table--mini td {
    padding-top: 0;
    padding-bottom: 0;
  }

  .el-dialog {
    .el-button--medium {
      padding-top: 5px;
      padding-bottom: 5px;
      font-size: 12px;
    }

    .el-form-item--mini ~ .el-button--medium.is-circle {
      padding: 0;
    }
  }
}

.pg-form-box {
  border: 1px solid #ccc;
  border-bottom: none;
  border-right: none;
}

.pg-form-box .el-autocomplete {
  width: 100%;
}

.entryBox .pg-form-box .pg-radio-box {
  padding-left: 10px;
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
  padding-top: $inputHeigth - 18px;
  height: $inputHeigth;
  width: 100%;
}

.entryBox .pg-radio-box .el-radio__label {
  display: inline-block;
  font-size: 14px;
  padding-left: 10px;
}

.pg-button-box {
  display: flex;
  align-items: center;
  padding: 4px;
  height: $inputHeigth;
  border-bottom: 1px solid #ccc;
}

.with-line-box {
  display: flex;
  align-items: center;
  height: $inputHeigth;
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
}

.with-r-border {
  border-right: 1px solid #ccc;
}

.with-btn-box {
  position: relative;
}

.with-btn-box button {
  position: absolute;
  z-index: 2;
  top: 50%;
  transform: translateY(-50%);
  right: 4px;
}

.with-btn-fullbox .el-button--medium.is-circle {
  padding: 0 !important;
  width: 16px;
  height: 16px;
}

.with-btn-box input.el-input__inner {
  padding-right: 20px;
}

.with-2-btn-box input.el-input__inner {
  padding-right: 40px;
}

.entryBox .appColumn-class .el-input__inner {
  text-align: center;
  border-right: none;
}

.edoc-upload {
  position: relative;
}

.edoc-upload .el-upload-list {
  position: absolute;
  top: -2px;
  left: 140px;
}

.edoc-upload .el-upload-list li {
  float: left;
}

.error-toleft .el-form-item__error {
  left: -120%;
  border-left: 1px solid #ccc;
}

.fieldDangerTip {
  border: 1px dashed #ed5565;
}
</style>
