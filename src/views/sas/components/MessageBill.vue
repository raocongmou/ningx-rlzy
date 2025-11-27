<!-- 通知单 -->
<template>
  <div class="bill--box">
    <!-- 按钮 -->
    <el-row v-if="!isTemplate" style="text-align: right; padding-bottom: 10px;">
      <span class="label-span">选择初始值模板</span>
      <x-filter-select v-model="templateId" size="mini" :hiddenId="true" :disabled="docType !== 'add'"
                       :list="templateOption" style="width: 160px;"></x-filter-select>
      <el-button type="primary" size="mini" :disabled="!oid" @click="handleSetTemplate">设为初始值模板</el-button>
      <el-button type="primary" size="mini" :disabled="!oid" @click="handlePurchaseRequisitions()"> 报关申请预览</el-button>
      <el-button type="primary" size="mini" :disabled="!oid" @click="dialogCkBillVisible = true">核注清单表头预览</el-button>
      <el-button type="primary" size="mini" :disabled="!oid" @click="dialogEntryVisible = true">报关单表头预览</el-button>
    </el-row>
    <!-- 进出口资料表体 -->
    <el-form ref="msgForm" :model="form" size="mini" @validate="handleValidate" :rules="isTemplate?{}:rules"
             :disabled="docType === 'view'">
      <el-row>
        <el-col :span="6">
          <el-form-item ref="decDocNo" label="资料编号" label-width="108px"
                        prop="decDocNo">
            <el-input v-model.trim="form.decDocNo" maxlength="64"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="监管方式" label-width="108px" ref="supvModecd" prop="supvModecd">
            <x-filter-select v-model="form.supvModecd" size="mini" :disabled="hasBodyData"
                             :list="codCusTradeList"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="料件/成品标志" label-width="108px" ref="mtpckEndprdMarkcd" prop="mtpckEndprdMarkcd">
            <x-filter-select v-model="form.mtpckEndprdMarkcd" size="mini" :disabled="mtpckEndprdMarkcdDisabled"
                             :list="optionDictionary.MTPCK_TYPECD"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="归并方式" label-width="108px" ref="orgFlag" prop="orgFlag">
            <x-filter-select v-model="form.orgFlag" size="mini" :list="optionDictionary.ORG_FLAG"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="清关代理" label-width="108px" ref="agentCode" prop="agentCode">
            <x-filter-select v-model="form.agentCode" size="mini" :list="copEntInfoList"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="预计到港日期" label-width="108px" prop="portDate">
            <el-date-picker
              v-model="form.portDate"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime" :disabled="docType === 'view'">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :label=" iEFlag === 'I'?'运抵国内港口':'指运港'" label-width="108px">
            <x-filter-select v-model="form.distinatePort" size="mini"
                              :list="optionDataSource.codCusPortlinNew"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6" v-if="iEFlag === 'I'">
          <el-form-item label="国外启运港" ref="despPortCode" label-width="108px">
            <x-filter-select v-model="form.despPortCode" :disabled="isView" size="mini"
                              :list="optionDataSource.codCusPortlinNew"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="iEFlag === 'I'?6:12">
          <el-form-item :label="iEFlag === 'I'?'境外发货人':'境外收货人'" ref="overseasCCode" label-width="96px"
                        prop="overseasCCode">
            <el-input v-model.trim="form.overseasCCode" maxlength="10"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item style="width: 100%" ref="overseasCEname" class="no-label" prop="overseasCEname">
            <el-input v-model.trim="form.overseasCEname" maxlength="100" placeholder="企业英文名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item :label="iEFlag === 'I'?'境外发货人地址':'境外收货人地址'" ref="overseasDr" label-width="108px">
            <el-input v-model.trim="form.overseasDr" maxlength="500"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :label="iEFlag === 'I'?'国际货运代理':'运输代理'" label-width="108px">
            <el-input v-model.trim="form.cargoName" maxlength="100"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="指派关务人员" label-width="108px" ref="customsPer" prop="customsPer">
            <x-filter-select
              size="mini" v-model="form.customsPer" :list="personArr"
            ></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row class="border-row">
        <el-col :span="24">
          <el-form-item label="项目名称" label-width="108px" ref="proName" prop="proName">
            <el-input v-model.trim="form.proName" maxlength="125"></el-input>
          </el-form-item>
        </el-col>

      </el-row>
      <el-collapse>
        <el-collapse-item title="更多信息" name="1" v-if="false">
          <el-row style="margin-top: 1px;">
            <el-col :span="6">
              <el-form-item label="复核状态" label-width="108px">
                <x-filter-select v-model="form.checkType" size="mini" disabled
                                :list="optionDictionary.REVIEW_STATUS"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="已审批" label-width="108px">
                <x-filter-select v-model="form.isauditing" size="mini" disabled
                                :list="optionDictionary.ISAUDITING"></x-filter-select>
              </el-form-item>
            </el-col>
          <el-col :span="6">
            <el-form-item :label="this.docTypecd ==='1'?'账册编号':'手册编号'" label-width="96px" ref="putrecNo"
                          :prop="isGernalTrade?'':'putrecNo'">
              <x-filter-select v-model="form.putrecNo" size="mini" :hiddenId="true" :disabled="isGernalTrade"
                              :list="emlNoList"></x-filter-select>
            </el-form-item>
          </el-col>
            <el-col :span="6">
              <el-form-item label="申报地海关" label-width="96px" ref="dclPlcCuscd">
                <x-filter-select v-model="form.dclPlcCuscd" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusCustomsfec"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item :label=" iEFlag === 'I'?'进境关别':'出境关别'" label-width="96px" ref="impexpPortcd">
                <x-filter-select v-model="form.impexpPortcd" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusCustomsrel"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item :label=" iEFlag === 'I'?'入境口岸':'离境口岸'" ref="entyPortCode" label-width="108px">
                <x-filter-select v-model="form.entyPortCode" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusDomesticPort"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="贸易国(地区)" label-width="108px" ref="tradeAreaCode">
                <x-filter-select v-model="form.tradeAreaCode" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusCountryNew"></x-filter-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="进出口日期" label-width="96px" ref="iEDate">
                <el-date-picker
                    :disabled="isView"
                    v-model="form.iEDate"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    type="datetime"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="许可证号" label-width="96px">
                <el-input v-model.trim="form.licenseNo" maxlength="100"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6" v-if="iEFlag === 'I'">
              <el-form-item label="提运单号" label-width="108px">
                <el-input v-model.trim="form.billNo" maxlength="32" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="运输方式" label-width="96px">
                <x-filter-select v-model="form.trspModecd" size="mini"
                                 :list="optionDataSource.codCusTransf"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="运输工具名称" label-width="96px">
                <el-input v-model.trim="form.trafName" maxlength="512"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="iEFlag === 'I'?6:12">
              <el-form-item label="航次号" label-width="108px">
                <el-input v-model.trim="form.voyageNo" maxlength="32"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6" v-if="iEFlag === 'I'">
              <el-form-item label="合同协议号" label-width="108px">
                <el-input v-model.trim="form.contrNo" maxlength="32" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6" v-if="iEFlag === 'E'">
              <el-form-item label="合同协议号" label-width="96px">
                <el-input v-model.trim="form.contrNo" maxlength="32" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item :label=" iEFlag === 'I'?'启运国':'运抵国'" label-width="96px">
                <x-filter-select v-model="form.tradeCountry" size="mini"
                                 :list="optionDataSource.codCusCountry"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="征免性质" label-width="108px" ref="cutMode">
                <x-filter-select v-model="form.cutMode" :disabled="isView" size="mini"
                                 :list="optionDataSource.codCusLevytype"></x-filter-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="成交方式" label-width="96px" ref="transMode">
                <x-filter-select v-model="form.transMode" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusTrans"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="包装种类" label-width="96px" ref="wrapType">
                <x-filter-select v-model="form.wrapType" size="mini" :disabled="isView"
                                 :list="optionDataSource.codCusPackingtype"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="iEFlag === 'I'?6:12">
              <el-form-item v-if="iEFlag === 'I'" label="货物存放地点" label-width="108px" ref="goodsPlace">
                <el-input v-model.trim="form.goodsPlace" maxlength="100" :disabled="isView"></el-input>
              </el-form-item>
              <el-form-item v-else label="提运单号" label-width="108px">
                <el-input v-model.trim="form.billNo" maxlength="32"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6" v-if="iEFlag === 'I'">
              <el-form-item label="实际操作人员" label-width="108px">
                <el-input v-model.trim="form.middelMan" maxlength="100"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="报关标志" label-width="96px" prop="dclcusFlag">
                <x-filter-select v-model="form.dclcusFlag" size="mini"
                                 :list="optionDictionary.DCLCUS_FLAG"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="报关类型" label-width="96px" prop="dclcusTypecd">
                <x-filter-select v-model="form.dclcusTypecd" size="mini" clearable
                                 :list="optionDictionary.DCLCUS_TYPECD"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="自报自缴" label-width="108px">
                <x-filter-select v-model="form.isType" size="mini" :disabled="isView"
                                 :list="optionDictionary.IS_TYPE"></x-filter-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="报关单类型" label-width="108px" ref="entryType">
                <el-select v-model="form.entryType" :disabled="isView" clearable>
                  <el-option label="有纸报关" value="O"></el-option>
                  <el-option label="无纸报关" value="W"></el-option>
                  <el-option label="有纸带清单报关" value="L"></el-option>
                  <el-option label="无纸带清单报关" value="D"></el-option>
                  <el-option label="通关无纸化" value="M"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="清单备注" label-width="96px">
                <el-input v-model.trim="form.rmk" maxlength="400" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="报关单备注" label-width="108px">
                <el-input v-model.trim="form.noteS" maxlength="400" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-collapse-item>
        <el-collapse-item title="订单信息" v-show="billTableVisible">
          <table-card
              class="noBox noHeader"
              border
              ref="billTablecard"
              stripe
              size="small"
              noAutoLoad
              height="auto"
              labelWidth="80px"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              :columns="orderColumns"
              :getList="fetchData">
          </table-card>
        </el-collapse-item>
      </el-collapse>
    </el-form>
    <el-dialog title="核注清单表头" :visible.sync="dialogCkBillVisible" width="1140px">
      <el-form class="bill--box" ref="ckForm" size="mini" disabled>
        <el-row>
          <el-col :span="6">
            <el-form-item label="清单编号" label-width="96px">
              <el-input v-model.trim="form.bondInvtNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="清单内部编号" label-width="128px">
              <el-select v-model.trim="form.etpsInnerInvtNo" placeholder=""></el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item :label="iEFlag === 'I'?'进境关别':'出境关别'" label-width="96px">
              <x-filter-select v-model="form.impexpPortcd" size="mini"
                               :list="optionDataSource.codCusCustomsrel"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="主管海关" label-width="112px">
              <x-filter-select v-model="form.dclPlcCuscd" size="mini"
                               :list="optionDataSource.codCusCustomsfec"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="经营单位" label-width="96px">
              <el-input v-model.trim="form.tradeCodeScc" placeholder="18位企业信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="" style="width: 128px;" class="no-label">
              <el-input v-model.trim="form.tradeCode" placeholder="10位企业代码"></el-input>
            </el-form-item>
            <el-form-item label="" style="width: calc(100% - 128px);" class="no-label">
              <el-input v-model.trim="form.tradeName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="账册编号" label-width="96px">
              <el-select v-model.trim="form.putrecNo">
                <el-option v-for="item in emlNoList" :label="item.text" :key="item.id" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="料件成品标志" label-width="112px">
              <x-filter-select v-model="form.mtpckEndprdMarkcd" size="mini"
                               :list="optionDictionary.MTPCK_TYPECD"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'收货人':'发货人'" label-width="96px">
              <el-input maxlength="18" minlength="18" v-model.trim="form.ownerCodeScc"
                        placeholder="18位企业信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="" style="width: 129px;" class="no-label">
              <el-input v-model.trim="form.ownerCode" placeholder="10位企业代码"></el-input>
            </el-form-item>
            <el-form-item label="" style="width: calc(100% - 129px);" class="no-label">
              <el-input v-model.trim="form.ownerName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="监管方式" label-width="96px">
              <x-filter-select v-model="form.supvModecd" size="mini" :list="codCusTradeList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item :label=" iEFlag === 'I'?'启运国':'运抵国'" label-width="112px">
              <x-filter-select v-model="form.tradeCountry" size="mini"
                               :list="optionDataSource.codCusCountry"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="录入单位" label-width="96px">
              <el-input v-model.trim="form.inputEtpsSccd" placeholder="18位企业信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="" style="width: 129px;" class="no-label">
              <el-input v-model.trim="form.inputCopNo" placeholder="10位企业代码"></el-input>
            </el-form-item>
            <el-form-item label="" style="width: calc(100% - 129px);" class="no-label">
              <el-input v-model.trim="form.inputCopName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="录入日期" label-width="96px">
              <el-date-picker
                  v-model="form.decTime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  type="datetime">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="运输方式" label-width="112px">
              <x-filter-select v-model="form.trspModecd" size="mini"
                               :list="optionDataSource.codCusTransf"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="报关标志" label-width="96px">
              <x-filter-select v-model="form.dclcusFlag" size="mini"
                               :list="optionDictionary.DCLCUS_FLAG"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报关类型" label-width="128px">
              <x-filter-select v-model="form.dclcusTypecd" size="mini" clearable
                               :list="optionDictionary.DCLCUS_TYPECD"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="报关单类型" label-width="96px">
              <x-filter-select v-model="form.decType" size="mini"
                               :list="optionDictionary.DOC_DEC_TYPE"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="报关单编号" label-width="112px">
              <el-input v-model.trim="form.name" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" label-width="96px">
              <el-input v-model.trim="form.rmk" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="报关单表头" :visible.sync="dialogEntryVisible" width="1140px">
      <el-form class="bill--box" ref="ckForm" size="mini" disabled>
        <el-row>
          <el-col :span="6">
            <el-form-item label="预录入编号" label-width="96px">
              <el-input v-model.trim="form.preEntryId" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="报关单统一编号" label-width="112px">
              <el-input v-model.trim="form.name" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'进境关别':'出境关别'" label-width="96px">
              <x-filter-select v-model="form.impexpPortcd" size="mini"
                               :list="optionDataSource.codCusCustomsrel"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报地海关" label-width="112px">
              <x-filter-select v-model="form.dclPlcCuscd" size="mini"
                               :list="optionDataSource.codCusCustomsrel"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="海关编号" label-width="96px">
              <el-input v-model.trim="form.name" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案号" label-width="112px">
              <el-input v-model.trim="form.putrecNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报日期" label-width="96px">
              <el-date-picker
                  v-model="form.dDate"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  type="datetime">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="进出口日期" label-width="112px">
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
            <el-form-item :label="iEFlag === 'I'?'境内收货人':'境内发货人'" label-width="96px">
              <el-input v-model.trim="form.tradeCodeScc" placeholder="18位信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="">
              <el-input style="border-left: none;" v-model.trim="form.tradeName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label=" iEFlag === 'I'?'入境口岸':'离境口岸'" label-width="96px">
              <x-filter-select v-model="form.entyPortCode" size="mini"
                               :list="optionDataSource.codCusDomesticPort"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同协议号" label-width="112px">
              <el-input v-model.trim="form.contrNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'境外发货人':'境外收货人'" label-width="96px">
              <el-input v-model.trim="form.overseasCCode" placeholder="AEO 代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="">
              <el-input style="border-left: none;" v-model.trim="form.overseasCEname" placeholder="外文企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="运输方式" label-width="96px">
              <x-filter-select v-model="form.trspModecd" size="mini"
                               :list="optionDataSource.codCusTransf"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="监管方式" label-width="112px">
              <x-filter-select v-model="form.supvModecd" size="mini" :list="codCusTradeList"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'消费使用单位':'生产销售单位'" label-width="96px">
              <el-input v-model.trim="form.ownerCodeScc" placeholder="18位信用代码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="" style="width: 112px;" class="no-label">
              <el-input v-model.trim="form.ownerCode" placeholder="10位企业代码"></el-input>
            </el-form-item>
            <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
              <el-input v-model.trim="form.ownerName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="运输工具名称" label-width="96px">
              <el-input v-model.trim="form.trafName" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="航次号" label-width="112px">
              <el-input v-model.trim="form.voyageNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="申报单位" label-width="96px">
              <el-input v-model="form.agentCodeScc" size="mini"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="" style="width: 112px;" class="no-label">
              <el-input style="boder-left: none;" v-model.trim="form.agentCode" placeholder="10位企业代码"></el-input>
            </el-form-item>
            <el-form-item label="" style="width: calc(100% - 112px);" class="no-label">
              <el-input style="boder-left: none;" v-model.trim="form.agentName" placeholder="企业名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="提运单号" label-width="96px">
              <el-input v-model.trim="form.billNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免性质" label-width="112px">
              <x-filter-select v-model="form.cutMode" size="mini"
                               :list="optionDataSource.codCusLevytype"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="包装种类" label-width="96px">
              <x-filter-select v-model="form.wrapType" size="mini"
                               :list="optionDataSource.codCusPackingtype"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="许可证号" label-width="112px">
              <el-input v-model.trim="form.licenseNo" size="mini" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="成交方式" label-width="96px">
              <x-filter-select v-model="form.transMode" size="mini"
                               :list="optionDataSource.codCusTrans"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="贸易国(地区)" label-width="112px">
              <x-filter-select ref="EtransMode" size="mini" v-model="form.tradeAreaCode"
                               :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item v-if="iEFlag === 'I'" label="启运港" label-width="96px">
              <x-filter-select v-model="form.despPortCode" size="mini"
                               :list="optionDataSource.codCusPortlinNew"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label=" iEFlag === 'I'?'经停港':'指运港'" :label-width="iEFlag === 'I'?'112px':'96px'">
              <x-filter-select v-model="form.distinatePort" size="mini"
                               :list="optionDataSource.codCusPortlinNew"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="iEFlag === 'I'?12:18">
            <el-form-item label="备注" :label-width="iEFlag === 'I'?'96px':'112px'">
              <el-input v-model.trim="form.noteS" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
// import CheckBillHead from './CheckBillHead'
import * as templateApi from '@/api/sas/docHeadSet'
import { getEmlNoList, getDataSource, getDictionary, getEntInfo } from '@/api/common'
import { selectTotalSasDocPackageList, getPackageList } from '@/api/sas/docPackage'
import * as api from '@/api/sas/docHead'
import { getPushDownReviewr } from '@/api/sas/reviews'

export default {
  components: {
    // CheckBillHead,
  },
  data () {
    return {
      dialogCkBillVisible: false,
      dialogEntryVisible: false,
      dialogTemplateVisible: false,
      isInitialValue: false,
      billTableVisible: false,
      form: {
        agentCode: '',
        agentCodeScc: '',
        agentName: '',
        billNo: '',
        contrNo: '',
        cutMode: '',
        checkType: '',
        dDate: '',
        dclPlcCuscd: '',
        dclcusFlag: '',
        cargoName: '',
        middelMan: '',
        dclcusTypecd: '',
        decDocNo: '',
        decTime: '',
        decType: '',
        despPortCode: '',
        distinatePort: '',
        docInvNo: '',
        docTypecd: '',
        entryType: '',
        entyPortCode: '',
        extendField2CopCode: '',
        goodsPlace: '',
        licenseNo: '',
        iEDate: '',
        iEFlag: '',
        impexpPortcd: '',
        inputCopName: '',
        inputCopNo: '',
        inputEtpsSccd: '',
        inputerCode: '',
        inputerName: '',
        invtDclTime: '',
        isType: '',
        isauditing: '',
        isauditingNm: '',
        mtpckEndprdMarkcd: '',
        natcd: '',
        rmk: '',
        noteS: '',
        oid: '',
        orgFlag: '',
        overseasCCode: '',
        overseasCEname: '',
        ownerAddr: '',
        ownerCode: '',
        ownerCodeScc: '',
        ownerName: '',
        partnerAddr: '',
        partnerCode: '',
        partnerCodeScc: '',
        partnerName: '',
        preEntryId: '',
        putrecNo: '',
        seqNo: '',
        supvModeNm: '',
        supvModecd: '',
        text: '',
        tradeAreaCode: '',
        tradeCode: '',
        tradeCodeScc: '',
        tradeCountry: '',
        tradeName: '',
        trafName: '',
        transMode: '',
        transName: '',
        trspModecd: '',
        voyageNo: '',
        wrapType: '',
        overseasDr: '',
        portDate: '',
        customsPer: ''
      },
      emlNoList: [], // 账册下拉数据
      codCusTradeList: [],
      copEntInfoList: [], // 申报单位下拉数据
      hasBodyData: false, // 表体是否有数据
      templateId: '',
      templateOption: [],
      tableNames: 'codCusDomesticPort,codCusCustomsfec,codCusCountryNew,codCusCustomsrel,codCusTransf,codCusCountry,codCusLevytype,codCusTrans,codCusPackingtype,codCusPortlinNew',
      dictionaryValue: 'MTPCK_TYPECD,ORG_FLAG,ISAUDITING,IS_TYPE,LCL_FLAG,DOC_DEC_TYPE,DCLCUS_FLAG,DCLCUS_TYPECD,REVIEW_STATUS',
      optionDataSource: {},
      optionDictionary: {},
      rules: {
        decDocNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        putrecNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        supvModecd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        mtpckEndprdMarkcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        agentCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        orgFlag: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        partnerCodeScc: [
          { max: 18, min: 18, message: '限定为18位', trigger: 'blur' },
        ]
      },
      templateColumns: [
        { prop: 'name1', label: '模板名称' },
        { prop: 'name2', label: '发货单位名称' },
        { prop: 'name3', label: '进出口岸' },
        { prop: 'name4', label: '主管海关' },
      ],
      actionColumns: [
        { key: 'view', label: '查阅' },
      ],
      orderColumns: [
        {
          prop: 'entPoNo',
          label: '订单编号',
          width: '120px'
        },
        {
          prop: 'gdsType',
          label: '商品种类',
        },
        {
          prop: 'totalDclQty',
          label: '商品总数量',
        },
        {
          prop: 'totalDclTotalAmt',
          label: '商品总金额',
        },
        {
          prop: 'totalGrossWt',
          label: '商品总毛重',
        },
        {
          prop: 'totalNetWt',
          label: '商品总净重',
        },
      ],
      personArr: []
    }
  },
  props: {
    oid: {
      type: String,
      default: ''
    },
    docTypecd: {
      type: String,
      default: ''
    },
    iEFlag: {
      type: String,
      default: ''
    },
    docType: {
      type: String,
      default: 'view'
    },
    isTemplate: {
      type: Boolean,
      default: false
    },
    seqNo: {
      type: String,
      default: ''
    },
    isGernalTrade: {
      type: Boolean,
      default: false
    },
    activeTabName: {
      type: String,
      default: ''
    }
  },
  computed: {
    isView: function () {
      return this.docType === 'view'
    },
    isEdit: function () {
      return this.docType === 'edit'
    },
    mtpckEndprdMarkcdDisabled: function () {
      if (this.hasBodyData) {
        return true
      } else {
        return !this.isGernalTrade
      }
    }
  },
  watch: {
    'form.oid': function (v) {
      if (v && this.docType !== 'view') {
        if (!this.isTemplate) {
          this.$emit('input', 'edit')
        }
      }
    },
    'form.supvModecd': function (v) {
      if (this.isGernalTrade) return
      if (v) {
        let params = {
          iEFlag: this.iEFlag,
          tradeMode: v
        }
        api.getCodDeducCalc(params).then(res => {
          if (res.data) {
            this.form.mtpckEndprdMarkcd = res.data.duObject
          } else {
            this.$message.error('未找到该监管方式下的成品/料件标志信息！')
          }
        })
      } else {
        this.form.mtpckEndprdMarkcd = ''
      }
    },
    form: {
      handler: function (v) {
        if (this.isTemplate) {
          this.$emit('input', this.form)
        }
      },
      immediate: true,
      deep: true
    },
    templateId: function (v) {
      if (v) {
        templateApi.getDocHeadSetInfo(v).then(res => {
          if (res.data) {
            for (let key in this.form) {
              if (key !== 'oid' && key !== 'decTime') {
                this.form[key] = res.data[key]
              }
            }
          }
        })
      } else {
        for (let key in this.form) {
          this.form[key] = ''
        }
      }
    },
    // 监听申报单位代码变化获取单位信息
    'form.agentCode': function (v) {
      if (v && this.docType !== 'view') {
        let params = {
          tradeCode: v
        }
        getEntInfo(params).then(res => {
          if (res.data) {
            const info = res.data
            this.form.agentCodeScc = info.copGbCode
            this.form.agentName = info.entName
          } else {
            this.form.agentCodeScc = ''
            this.form.agentName = ''
            this.$message.error('未获取到企业信息')
          }
        }).catch(e => {
          this.form.agentCodeScc = ''
          this.form.agentName = ''
        })
      } else {
        this.form.agentCodeScc = ''
        this.form.agentName = ''
      }
    },
    // 监听申报单位代码变化获取单位信息
    'form.partnerCode': function (v) {
      if (v && this.docType !== 'view') {
        let params = {
          tradeCode: v
        }
        getEntInfo(params).then(res => {
          if (res.data) {
            const info = res.data
            this.form.partnerCodeScc = info.copGbCode
            this.form.partnerName = info.entName
          } else {
            this.form.partnerCodeScc = ''
            this.form.partnerName = ''
            this.$message.error('未获取到企业信息')
          }
        }).catch(e => {
          this.form.partnerCodeScc = ''
          this.form.partnerName = ''
        })
      } else {
        this.form.partnerCodeScc = ''
        this.form.partnerName = ''
      }
    }
  },
  methods: {
    billTablecardGet () {
      this.$refs.billTablecard.query({ seqNo: this.seqNo }).then(res => {
        if (res.total > 0) {
          this.billTableVisible = true
        }
      })
    },
    // 初始化数据
    initData () {
      let params = {
        iEType: this.iEFlag,
        docTypecd: this.docTypecd,
        // supvModecd: this.isGernalTrade ? '0110' : ''
      }
      if (this.isGernalTrade) {
        params.isFilter = 1
      }
      // 获取模板下拉
      api.getTemplatePullDown(params).then(res => {
        this.templateOption = res.data
      })
      if (!this.isGernalTrade) {
        // 获取账册下拉
        getEmlNoList(this.docTypecd).then(res => {
          this.emlNoList = res.data || []
          if (this.emlNoList.length === 1 && this.docType === 'add') {
            this.form.putrecNo = this.emlNoList[0].id
          }
        })
      }
      // 获取通过进出口标志过滤的监管方式下拉
      if (!this.isGernalTrade) {
        api.getCodCusTradeList(this.iEFlag).then(res => {
          if (res.data) {
            this.codCusTradeList = res.data.codCusTrade || []
          }
        })
      } else {
        api.getGeneralTradePullDown().then(res => {
          this.codCusTradeList = res.data
        })
        // this.codCusTradeList = [{id: '0110', text: '一般贸易'}]
        // this.form.supvModecd = '0110'
      }
      // 获取申报企业下拉
      api.getCopEntInfoList().then(res => {
        if (res.data) {
          this.copEntInfoList = res.data
          if (res.data.length === 1) {
            this.form.agentCodeScc = res.data[0].id
          }
        }
      })
      // 根据表明获取下拉
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      // 根据字典名获取下拉
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
      this.checkBodyData()
    },
    // 暂存
    save () {
      this.form.iEFlag = this.iEFlag
      this.form.docTypecd = this.docTypecd
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          if (this.docType === 'add') {
            api.addSasDocHead(this.form).then(res => {
              this.$message({
                message: '暂存成功',
                type: 'success'
              })
              if (res.data) {
                for (let key in this.form) {
                  this.form[key] = res.data[key]
                }
              }
              this.$emit('formSave', this.form)
            })
          } else if (this.docType === 'edit') {
            api.updateSasDocHead(this.form).then(res => {
              this.$message({
                message: '暂存成功',
                type: 'success'
              })
              this.$emit('formSave', this.form)
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 获取详细数据
    getInfoData () {
      if (!this.isTemplate) {
        api.viewSasDocHead(this.oid).then(res => {
          if (res.data) {
            for (let key in this.form) {
              this.form[key] = res.data[key]
            }
          }
        })
      } else {
        templateApi.getDocHeadSetInfo(this.oid).then(res => {
          if (res.data) {
            for (let key in this.form) {
              this.form[key] = res.data[key]
            }
          }
        })
      }
    },
    // 设置为初始值模板
    handleSetTemplate () {
      this.$prompt('请输入模板编号', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      }).then(({ value }) => {
        let params = {
          id: this.oid,
          decDemoNo: value
        }
        templateApi.insertDocSet(params).then(res => {
          this.$message({
            type: 'success',
            message: '设为模板成功'
          })
        })
      })
    },
    handleCodeChange (fname) {
      if (this.docType !== 'view') {
        let params
        let code = this.form[fname]
        if (fname.indexOf('CodeScc') >= 0) {
          params = {
            copGbCode: code
          }
        } else {
          params = {
            tradeCode: code
          }
        }
        getEntInfo(params).then(res => {
          if (res.data) {
            const info = res.data
            if (fname === 'ownerCodeScc' || fname === 'ownerCode') {
              this.form.ownerCodeScc = info.copGbCode
              this.form.ownerCode = info.tradeCode
              this.form.ownerName = info.entName
              this.form.ownerAddr = info.entAddr
              this.$refs.msgForm.clearValidate(['ownerCodeScc', 'ownerCode', 'ownerName', 'ownerAddr'])
            } else if (fname === 'partnerCodeScc' || fname === 'partnerCode') {
              this.form.partnerCodeScc = info.copGbCode
              this.form.partnerCode = info.tradeCode
              this.form.partnerName = info.entName
              this.form.partnerAddr = info.entAddr
              this.$refs.msgForm.clearValidate(['partnerCodeScc', 'partnerCode', 'partnerName', 'partnerAddr'])
            } else if (fname === 'tradeCodeScc' || fname === 'tradeCode') {
              this.form.tradeCodeScc = info.copGbCode
              this.form.tradeCode = info.tradeCode
              this.form.tradeName = info.entName
              this.$refs.msgForm.clearValidate(['tradeCodeScc', 'tradeCode', 'tradeName'])
            } else if (fname === 'agentCodeScc' || fname === 'agentCode') {
              this.form.agentCodeScc = info.copGbCode
              this.form.agentCode = info.tradeCode
              this.form.agentName = info.entName
              this.$refs.msgForm.clearValidate(['agentCodeScc', 'agentCode', 'agentName'])
            }
          } else {
            this.form.ownerCodeScc = ''
            this.form.ownerCode = ''
            this.form.ownerName = ''
            this.form.ownerAddr = ''
          }
        })
      }
    },
    handleTemplate () {
      this.dialogTemplateVisible = true
    },
    // 订单编号列表
    fetchData: selectTotalSasDocPackageList,
    // 设置默认值
    setDefalutData () {
      this.form.agentCodeScc = this.$store.getters.userInfo.copGbCode
      this.form.agentCode = this.$store.getters.userInfo.inputCopNo
      this.form.agentName = this.$store.getters.userInfo.inputCopName
      this.form.inputEtpsSccd = this.$store.getters.userInfo.copGbCode
      this.form.inputCopNo = this.$store.getters.userInfo.inputCopNo
      this.form.inputCopName = this.$store.getters.userInfo.inputCopName
      // 一般贸易情况进口默认料件、出口默认成品
      if (this.isGernalTrade) {
        this.form.mtpckEndprdMarkcd = this.iEFlag === 'I' ? 'I' : 'E'
      }
    },
    // 检查表体是否有数据
    checkBodyData () {
      if (this.oid) {
        const data = {
          pageNum: 1,
          pageSize: 10,
          seqNo: this.seqNo,
          sort: '',
          sortOrder: '',
        }
        getPackageList(data).then(res => {
          if (res.data) {
            this.hasBodyData = res.data.length > 0
          }
        })
      }
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.msgForm.clearValidate()
        }, 3000)
      }
    },
    handlePurchaseRequisitions () {
      if (this.iEFlag === 'I') {
        this.$router.push({
          path: '/crrc/PurchaseRequisitionsImport/DetailPage',
          query: { url: `id=${this.form.oid}&optype=view&seqNo=${this.form.seqNo}` }
        })
      } else {
        this.$router.push({
          path: '/crrc/PurchaseRequisitionsExport/DetailPage',
          query: { id: this.form.oid }
        })
      }
    }
  },
  created () {
    getPushDownReviewr().then(res => {
      this.personArr = res.data
    })
  },
  mounted () {
    this.$nextTick(function () {
      this.initData()
      if (this.oid && (this.isView || this.isEdit)) {
        this.getInfoData()
      }
      if (this.docType === 'add') {
        let params = {
          iEFlag: this.iEFlag,
          docTypecd: this.docTypecd,
          supvModecd: this.isGernalTrade ? '0110' : ''
        }
        // 加载模板数据
        api.templateJumpAdd(params).then(res => {
          if (res.data) {
            for (let key in this.form) {
              if (key !== 'decTime') {
                this.form[key] = res.data[key]
              }
            }
          } else {
            this.setDefalutData()
          }
        }).catch(e => {
          this.setDefalutData()
        })
      }
      if (this.docType !== 'add') {
        this.$refs.billTablecard.query({ seqNo: this.seqNo }).then(res => {
          if (res.total > 0) {
            this.billTableVisible = true
          }
        })
      }
    })
  },
}
</script>
<style lang="scss" scoped>
.label-span {
  font-size: 14px;
  display: inline-block;
  padding: 0 5px;
}
</style>
