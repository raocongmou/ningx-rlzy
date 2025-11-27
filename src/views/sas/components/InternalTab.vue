<template>
  <div class="info-tab-item">
    <div class="bill--box">
      <el-form
        ref="form"
        size="mini"
        :disabled="docType === 'view'"
        :model="form"
        :rules="rules"
        @validate="handleValidate"
      >
        <el-row>
          <el-col :span="6">
            <el-form-item label="项号" label-width="100px" prop="itemNo">
              <el-input type="number" maxlength="19" disabled v-model.trim="form.itemNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="报关单份数" ref="decNum" label-width="100px" prop="decNum">
              <el-input :disabled="orgFlag !== '2' || !editablePart" v-model.number="form.decNum"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="报关单序号" ref="decListItemNo" label-width="120px" prop="decListItemNo">
              <el-input :disabled="orgFlag !== '2' || !editablePart" v-model.number="form.decListItemNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="物资编码" label-width="128px" ref="gdsMtno" prop="gdsMtno">
              <x-filter-select @visible-change="handleGdsMtnoBlur" size="mini" hiddenId v-model.trim="form.gdsMtno"
                               disabled
                               :list="gdsMtnoList"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="内部归并序号" label-width="100px" prop="gNo" ref="gNo">
              <el-input disabled v-model.trim="form.gNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案序号" label-width="100px" :prop="isGernalTrade?'':'gdsSeqno'" ref="gdsSeqno">
              <el-input v-model.trim="form.gdsSeqno" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备案料号" label-width="120px" :prop="isGernalTrade?'':'putrecMtno'" ref="putrecMtno">
              <el-input v-model.trim="form.putrecMtno" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" label-width="128px" prop="gdecd" ref="gdecd">
              <el-input v-model.trim="form.gdecd" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="海关监管条件" label-width="100px" prop="controlMa" ref="controlMa">
              <el-input v-model.trim="form.controlMa" maxlength="128" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品名称" label-width="100px" prop="gdsNm" ref="gdsNm">
              <el-input v-model.trim="form.gdsNm" maxlength="512" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" label-width="120px" prop="gdsSpcfModelDesc">
              <el-input v-model.trim="form.gdsSpcfModelDesc" :disabled="!disabledField"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="检验检疫名" label-width="100px" prop="classifyCode">
              <x-filter-select
                v-model.trim="form.classifyCode"
                :class="{inputHighlight: classhighlight}"
                size="mini"
                :disabled="!editablePart"
                :list="codCusCode"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规范申报要素" label-width="120px" prop="normGdsSpcfModelDesc">
              <el-input v-model.trim="form.normGdsSpcfModelDesc" :disabled="!isGernalTrade || !disabledField"
                        :maxlength="255" :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="BOM版本号" label-width="100px" prop="bomUcnsVerno">
              <x-filter-select @visible-change="handleBomUcnsVernoChange" size="mini" hiddenId
                               v-model.trim="form.bomUcnsVerno"
                               :disabled="mtpckEndprdMarkcd === 'I' || !disabledField"
                               :class="{inputHighlight: classhighlight}"
                               :list="bomUcnsVernoList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="工单编号" label-width="100px" prop="workOrderNo">
              <x-filter-select @visible-change="handleWorkOrderNoChange"
                               :disabled="mtpckEndprdMarkcd === 'I' || !disabledField" hiddenId
                               size="mini" :class="{inputHighlight: classhighlight}"
                               v-model="form.workOrderNo" :list="workOrderNoList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="单耗版本号" label-width="120px" prop="ucnsVerno">
              <x-filter-select
                :disabled="mtpckEndprdMarkcd === 'I'||isGernalTrade || !disabledField"
                size="mini"
                v-model.trim="form.ucnsVerno" :list="ucnsVernoList"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免方式" label-width="128px" prop="lvyrlfModecd" ref="lvyrlfModecd">
              <x-filter-select
                v-model="form.lvyrlfModecd"
                :class="{inputHighlight: classhighlight}"
                size="mini" :disabled="!editablePart"
                :list="optionDataSource.codCusLevymode"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="企业计量单位" label-width="100px" prop="entUnitcd" ref="entUnitcd">
              <el-input v-model.trim="form.entUnitcd" maxlength="20" disabled
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报计量单位" label-width="100px" prop="dclUnitcd" ref="dclUnitcd">
              <x-filter-select size="mini" v-model.trim="form.dclUnitcd" :list="optionDataSource.codCusUnit"
                               :disabled="!editablePart"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定计量单位" label-width="120px" prop="lawfUnitcd">
              <x-filter-select size="mini" v-model.trim="form.lawfUnitcd" disabled
                               :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="第二法定计量单位" label-width="128px" prop="secdLawfUnitcd" ref="secdLawfUnitcd">
              <x-filter-select size="mini" v-model.trim="form.secdLawfUnitcd" disabled
                               :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item ref="entQty" label="企业单位数量" label-width="100px" prop="entQty">
              <el-input v-model.trim="form.entQty" disabled type="number"
                        @blur="handleEntQtyBlur" :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报数量" label-width="100px" prop="dclQty" ref="dclQty">
              <el-input @blur="handleDclQtyBlur" @focus="handleSetDclQty" type="number"
                        v-model.trim="form.dclQty" :disabled="!editablePart"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定数量" label-width="120px" prop="lawfQty" ref="lawfQty">
              <el-input type="number" v-model.trim="form.lawfQty" :disabled="!editablePart"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="第二法定数量" label-width="128px" prop="secdLawfQty" ref="secdLawfQty">
              <el-input :disabled="!form.secdLawfUnitcd || !editablePart" type="number"
                        v-model.trim="form.secdLawfQty" :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="企业单价" label-width="100px" prop="dclUprcAmt" ref="dclUprcAmt">
              <el-input
                v-model.trim="form.dclUprcAmt"
                v-x-formatter="'number'"
                ref="dclUprcAmtInput"
                disabled
                :class="{inputHighlight: classhighlight}"
                @blur="handleDclUprcAmtBlur"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业总价" label-width="100px" prop="dclTotalAmt" ref="dclTotalAmt">
              <el-input
                v-model="form.dclTotalAmt"
                v-x-formatter="'number'"
                :class="{inputHighlight: classhighlight}"
                disabled
                @blur="handleDclTotalAmtBlur"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业币制" label-width="120px" prop="entCurr" ref="entCurr">
              <x-filter-select size="mini" v-model.trim="form.entCurr" :class="{inputHighlight: classhighlight}"
                               :list="entCurrList" disabled></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="转换汇率" label-width="128px" prop="currRate" ref="currRate">
              <el-input
                v-model="form.currRate"
                v-x-formatter="'number'"
                :class="{inputHighlight: classhighlight}"
                :disabled="!disabledField"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="申报单价" label-width="100px" prop="dclEntryUprcAmt" ref="dclEntryUprcAmt">
              <el-input
                v-model.trim="form.dclEntryUprcAmt"
                v-x-formatter="'number'"
                :disabled="!disabledField"
                :class="{inputHighlight: classhighlight}"
                @blur="handleDclEntryUprcAmtBlur"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报总价" label-width="100px" prop="dclEntryTotalAmt" ref="dclEntryTotalAmt">
              <el-input
                v-model="form.dclEntryTotalAmt"
                v-x-formatter="'number'"
                :class="{inputHighlight: classhighlight}"
                :disabled="!disabledField"
                @blur="handleDclEntryTotalAmtBlur"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报币制" label-width="120px" prop="dclCurrcd" ref="dclCurrcd">
              <x-filter-select size="mini" v-model.trim="form.dclCurrcd" :class="{inputHighlight: classhighlight}"
                               :list="optionDataSource.codCusCurr" :disabled="!disabledField"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="箱数" label-width="128px" prop="boxNum" ref="boxNum">
              <el-input @blur="handleBoxNumBlur" type="number" v-model.trim="form.boxNum"
                        :disabled="!disabledField" :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="净重" prop="netWt" ref="netWt" label-width="100px">
              <el-input type="number" v-model.trim="form.netWt" :disabled="!disabledField"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="毛重" prop="grossWt" ref="grossWt" label-width="100px">
              <el-input type="number" v-model.trim="form.grossWt" :disabled="!disabledField"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位净重" prop="unitNetWt" ref="unitNetWt" label-width="120px">
              <el-input type="number" v-model.trim="form.unitNetWt" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="originCountry" ref="originCountry" label="原产国" label-width="100px">
              <x-filter-select size="mini" v-model="form.originCountry"
                               :class="{inputHighlight: this.iEFlag === 'E' && classhighlight}"
                               :list="optionDataSource.codCusCountry"
                               :disabled="this.iEFlag === 'I' || !disabledField"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最终目的国" ref="destinationCountry" prop="destinationCountry" label-width="120px">
              <x-filter-select size="mini" v-model="form.destinationCountry"
                               :class="{inputHighlight: this.iEFlag === 'I' && classhighlight}"
                               :list="optionDataSource.codCusCountry"
                               :disabled="this.iEFlag === 'E' || !disabledField"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col v-if="iEFlag === 'I'" :span="6">
            <el-form-item label="原产地区" label-width="100px" prop="origPlaceCode" ref="origPlaceCode">
              <x-filter-select v-model.trim="form.origPlaceCode" size="mini" :class="{inputHighlight: classhighlight}"
                               :list="codCusWorldFirstDistrict" :disabled="!disabledField"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'境内目的地':'境内货源地'" ref="districtCode" label-width="100px"
                          prop="districtCode">
              <x-filter-select size="mini" v-model="form.districtCode" :disabled="!disabledField"
                               :list="optionDataSource.codCusDistrictrel"
                               :class="{inputHighlight: classhighlight}"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="iEFlag === 'I'?'目的地':'产地代码'" ref="destCode" prop="destCode"
                          :label-width="iEFlag === 'I'?'120px':'100px'">
              <x-filter-select size="mini" v-model="form.destCode" :disabled="!disabledField"
                               :list="optionDataSource.codCusChinaregionalism"
                               :class="{inputHighlight: classhighlight}"/>
            </el-form-item>
          </el-col>
          <el-col :span="iEFlag === 'I'?6:12">
            <el-form-item label="包装种类" :label-width="iEFlag === 'I'?'128px':'120px'" ref="wrapType" prop="wrapType">
              <x-filter-select size="mini" v-model="form.wrapType" :disabled="!disabledField"
                               :list="optionDataSource.codCusPackingtype"
                               :class="{inputHighlight: classhighlight}"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="柜号" label-width="100px" prop="containerId" ref="containerId">
              <el-input v-model.trim="form.containerId" maxlength="11" :disabled="!disabledField"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item ref="containerMd" label="包装尺码" label-width="100px" prop="containerMd">
              <x-filter-select size="mini" :disabled="!form.containerId || !disabledField" v-model="form.containerMd"
                               :list="optionDataSource.codStdContaParam"
                               :class="{inputHighlight: form.containerId && classhighlight}"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" label-width="120px" prop="rmk">
              <el-input v-model.trim="form.rmk" maxlength="400" :disabled="!disabledField"
                        :class="{inputHighlight: classhighlight}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-collapse v-model="moreFiledCollpase">
          <el-collapse-item title="更多信息" name="showMoreFiled">
            <el-row v-if="iEFlag === 'I'">
              <el-col :span="6">
                <el-form-item label="箱号" label-width="100px" prop="beginBoxNo">
                  <el-input v-model.trim="form.beginBoxNo" maxlength="100" disabled></el-input>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="6">
                <el-form-item label="结束箱号" label-width="100px" prop="endBoxNo" ref="endBoxNo">
                  <el-input @blur="handleCountBoxNum" v-model.trim="form.endBoxNo" maxlength="100"></el-input>
                </el-form-item>
              </el-col> -->
              <el-col :span="6">
                <el-form-item label="每箱数量" label-width="100px" prop="perBoxQty" ref="perBoxQty">
                  <el-input @blur="handlePerBoxQtyBlur" type="number" :disabled="!disabledField"
                            v-model.trim="form.perBoxQty" :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item ref="perNetWt" label="每箱净重" label-width="100px" prop="perNetWt">
                  <el-input @blur="handlePerNetWt" type="number" :disabled="!disabledField"
                            v-model.trim="form.perNetWt" :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item ref="perGrossWt" label="每箱毛重" label-width="100px" prop="perGrossWt">
                  <el-input @blur="handlePerGrossWtBlur" type="number" :disabled="!disabledField"
                            v-model.trim="form.perGrossWt" :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="拼箱标识" label-width="100px" prop="lclFlag">
                  <x-filter-select size="mini" :disabled="!form.containerId || !disabledField" v-model="form.lclFlag"
                                   :list="optionDictionary.LCL_FLAG"
                                   :class="{inputHighlight: classhighlight}"></x-filter-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="卡板号" label-width="100px" prop="cartonNo">
                  <el-input v-model.trim="form.cartonNo" maxlength="512" :disabled="!disabledField"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="iEFlag === 'I'">
                <el-form-item label="订单编号" label-width="100px" prop="entPoNo">
                  <el-input v-model.trim="form.entPoNo" maxlength="400" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="iEFlag==='I'?6:12">
                <el-form-item label="3C" label-width="100px" prop="threec">
                  <x-filter-select size="mini" :disabled="!disabledField" v-model="form.threec"
                                   :list="optionDictionary.THREEC"
                                   :class="{inputHighlight: classhighlight}"></x-filter-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="品牌" label-width="100px" prop="brand">
                  <x-filter-select size="mini" v-model="form.brand" :list="optionDictionary.BRAND"
                                   :disabled="!disabledField"
                                   :class="{inputHighlight: classhighlight}"></x-filter-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="品牌名称" label-width="100px" prop="brandName">
                  <el-input v-model.trim="form.brandName" maxlength="32" :disabled="!disabledField"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="原始发票号" label-width="100px" prop="overseasCode">
                  <el-input v-model.trim="form.overseasCode" maxlength="255" :disabled="!disabledField"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="供应商代码" label-width="100px" prop="vendorCode">
                  <el-input v-model.trim="form.vendorCode" maxlength="32" :disabled="!disabledField"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="PO单价" label-width="100px" prop="poPrice">
                  <el-input
                    v-model.trim="form.poPrice"
                    v-x-formatter="'number'"
                    :class="{inputHighlight: classhighlight}"
                    maxlength="255"
                    :disabled="!disabledField"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="商检" label-width="100px" prop="commodityInspection">
                  <el-input :disabled="!disabledField" v-model.trim="form.commodityInspection"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="iEFlag === 'E'">
                <el-form-item label="IPPC标识" label-width="100px" prop="ippcNumber">
                  <el-input v-model.trim="form.ippcNumber" maxlength="32" :disabled="!disabledField"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="iEFlag === 'I'">
                <el-form-item label="总体积" label-width="100px" prop="volume">
                  <el-input v-model.trim="form.volume" maxlength="32" type="number" :disabled="!disabledField"
                            :class="{inputHighlight: classhighlight}"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
        </el-collapse>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      style="margin-top: 20px;"
      class="noBox"
      border
      stripe
      size="small"
      v-model="list"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      btnGroup="refresh,search"
      labelWidth="80px"
      :form="searchform"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      :rowClassName="isShangjianStyle"
      header-cell-class-name="text-center"
      :columns="oriData.columns"
      height="auto"
      :deleteList="deleteData"
      :getList="fetchData">
      <template #footer>
        <div>
          总箱数：<b style="padding: 0 1rem">{{ sumResult.sumBoxNum }} </b>
          总净重：<b style="padding: 0 1rem">{{ sumResult.sumNetWt }} </b>
          总毛重：<b style="padding: 0 1rem">{{ sumResult.sumGrossWt }} </b>
          申报总数量：<b style="padding: 0 1rem" v-x-formatter="'number'" v-text="sumResult.sumDclQty + ''"></b>
          申报总金额：<b style="padding: 0 1rem" v-x-formatter="'number'" v-text="sumResult.sumDclEntryTotalAmt + ''"></b>
          企业总数量：<b style="padding: 0 1rem" v-x-formatter="'number'" v-text="sumResult.sumEntQty + ''"></b>
          企业总金额：<b style="padding: 0 1rem" v-x-formatter="'number'" v-text="sumResult.sumDclTotalAmt + ''"></b>
        </div>
      </template>
    </table-card>
    <el-dialog title="数据导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                ref="upload"
                @upLoadCallback="getData"
                accept=".xlsx"
                :uploadAction="uploadAction"
                :data="importParams"
                drag
                placeholder="只能上传xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="复核商品列表" :visible.sync="dialogCkListVisiable" width="900px">
      <table-card
        ref="ckTableCard"
        class="noBox"
        border
        stripe
        size="small"
        :extraParam="tableQuery"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="oriData.ckColumns"
        height="auto"
        :getList="fetchData">
      </table-card>
    </el-dialog>
    <dialog-review-setting-start-list
      :reviewrType="iEFlag === 'I'?'5':'6'"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSubmit"
    />
    <dialog-review-setting-node-list
      :reviewrType="iEFlag === 'I'?'5':'6'"
      :visible.sync="dialogReviewSettingNodeVisible"
      @save="handleReviewSubmit"
    />
    <el-dialog title="校对选择窗口" :visible.sync="dialogApproveVisible" width="500px">
      <el-form ref="approveForm" :model="approveForm" :rules="approveRules">
        <el-row>
          <el-col>
            <el-radio-group v-model="radioApproveType" ref="radioApproveType">
              <el-radio :label=2>通过</el-radio>
              <el-radio :label=3>不通过</el-radio>
            </el-radio-group>
          </el-col>
        </el-row>
        <el-row v-if="radioApproveType===3">
          <el-col>
            <el-form-item label="不通过原因" ref="approveNote" prop="approveNote">
              <el-input type="textarea" rows=3 v-model.trim="approveForm.approveNote" maxlength="255"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div style="text-align: right;">
          <el-button type="primary" @click="approveSave()">确定</el-button>
          <el-button type="primary" @click="dialogApproveVisible=false">取消</el-button>
        </div>
      </el-form>
    </el-dialog>
    <el-dialog title="申报币制转换" :visible.sync="dialogChangeVisible" width="500px">
      <el-form ref="changeForm" :model="changeForm" :rules="changeRules">
        <el-row>
          <el-col>
            <el-form-item label="申报币制" label-width="100px" prop="dclCurrcd">
              <x-filter-select size="mini" v-model.trim="changeForm.dclCurrcd" :class="{inputHighlight: classhighlight}"
                               :list="optionDataSource.codCusCurr" :disabled="!disabledField"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <div style="text-align: right;">
          <el-button type="primary" @click="changeSave()">确定</el-button>
          <el-button type="primary" @click="dialogChangeVisible=false">取消</el-button>
        </div>
      </el-form>
    </el-dialog>

    <!-- 补充归类弹窗 -->
    <el-dialog
      :visible.sync="suppClassifiVisible"
      destroy-on-close
      append-to-body
      width="960px"
      title="补充归类"
    >
      <SuppleClassifica
        v-if="suppClassifiVisible"
        ref="suppleClassifica"
        :params="appreClassForm"
        @success="handleConfimOrderSuccess"
      />
      <template #footer>
        <el-button @click="suppClassifiVisible=false">取消</el-button>
        <el-button type="primary" @click="$refs.suppleClassifica.save()">确认</el-button>
      </template>
    </el-dialog>
    <!-- 发票号复制 -->
    <InternalTabCopyInvoiceCode
      :params="currentInfo"
      :visible.sync="visibleCopyInvoiceCode"
      @success="refresh(); visibleCopyInvoiceCode=false"
    >
    </InternalTabCopyInvoiceCode>
  </div>
</template>
<script>
import XFormatter from '@/directives/x-formatter'
import { objectFill, objectIsChanged, arrayCopy } from '@/utils/commonFn'
import { downloadFile } from '@/utils/download'
import * as api from '@/api/sas/docPackage'
import {
  viewSasDocHead,
  setReview,
  sasDocHeadApprove,
  checkData,
  checkKnowledge,
  supplementRecordInfo
} from '@/api/sas/docHead'
import { getDataSource, getDictionary, getValueByCode } from '@/api/common'
import { getPullDown, getErpPreUcnsDt } from '@/api/erp/erpPreUcnsDt'
import { getEmsCusUcnsDtPullDown } from '@/api/ems/emsCusUcnsDt'
import { getGdsMtnoPullDown } from '@/api/erp/erpMerger'
import { getReviewrSettingTypeList } from '@/api/sas/reviewSetting'
import { getSelectWorkOrderNoList, getErpInternalControlVer } from '@/api/erp/internalControlVer'
import { referralReview } from '@/api/sas/reviewFlow'
import { verificat, validateUpperCase, validatNumber } from '@/utils/validate'
import UploadAttach from '@/components/UploadAttach'
import DialogReviewSettingStartList from '@/views/entry/EntryList/DialogReviewSettingStartList'
import DialogReviewSettingNodeList from '@/views/entry/EntryList/DialogReviewSettingNodeList'
import { entCurrList } from '@/api/erp/erpEntCurr'
import oriData from './data.js'
import SuppleClassifica from './SuppleClassifica'
import InternalTabCopyInvoiceCode from './InternalTabCopyInvoiceCode'

const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  components: {
    UploadAttach,
    DialogReviewSettingStartList,
    DialogReviewSettingNodeList,
    SuppleClassifica,
    InternalTabCopyInvoiceCode
  },
  directives: {
    XFormatter
  },
  props: {
    headId: {
      type: String,
      default: ''
    },
    seqNo: {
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
      type: String
    },
    isauditing: {
      type: String,
      default: ''
    },
    orgFlag: {
      type: String,
      default: ''
    },
    mtpckEndprdMarkcd: {
      type: String,
      default: ''
    },
    emNo: {
      type: String,
      default: ''
    },
    supvModecd: {
      type: String,
      default: ''
    },
    isReviewEdit: {
      type: String,
      default: ''
    },
    // 复核状态
    checkType: {
      type: String,
      default: ''
    },
    // 单据状态
    chkStatus: {
      type: String,
      default: ''
    },
    // 控制[生成报关单]按钮
    generateDocBtnFlag: {
      type: Boolean,
      default: false
    },
    // 是否一般贸易
    isGernalTrade: {
      type: Boolean,
      default: false
    },
    isApprove: {
      type: Boolean,
      default: false
    },
    isApprovePast: {
      type: Boolean,
      default: true
    },
    approveType: {
      type: String,
      default: ''
    },
    editablePart: Boolean,
    isShowType: Boolean,
    highlight: Boolean,
    inputCopNo: String
  },
  computed: {
    disabledField () {
      return this.editablePart
    },
    classhighlight () {
      return this.highlight
    },
    isView: function () {
      return this.infoStatus === 'view'
    },
    isEdit: function () {
      return this.infoStatus === 'edit'
    },
    isAdd: function () {
      return this.infoStatus === 'add'
    },
    ucnsVernoDisabled: function () {
      return this.docTypecd === '2'
    },
    isAuditingDisabled: function () {
      if (this.docType === 'view') {
        return true
      } else if (this.isauditing !== '0') {
        return true
      } else {
        return false
      }
    },
    btnGroup: function () {
      // checkType 1: 提转复核、2：已复核、3：退单
      // chkStatus: 单据状态 9-已复核
      let flag = this.docType === 'view' || !this.editablePart
      let flag1 =
        this.docType === 'view' ||
        this.editablePart ||
        [null, '0', '1', '3'].includes(this.approveType) ||
        ['1', '2'].includes(this.checkType)
      // let flag2 = this.docType === 'view' || this.isApprovePast || this.checkType !== '2' || this.approveType !== '2'
      let arr = [
        { key: 'Save', label: '保存', type: 'primary', disabled: flag },
        // { key: 'Add', label: '新增', type: 'primary', disabled: flag || this.editablePart },
        // { key: 'Delete', label: '删除', type: 'primary', disabled: flag || this.editablePart },
        {
          key: 'Import',
          label: '数据导出/导入',
          type: 'primary',
          isDropDownBtn: true,
          dropdownList: [
            { key: 'Import', label: '导入', disabled: flag },
            { key: 'Export', label: '导出' }
          ]
        },
        { key: 'ImgCollect', label: '料号汇总情况', type: 'primary' },
        {
          key: 'Split',
          label: this.isGernalTrade ? '生成报关单' : '生成核注清单',
          type: 'primary',
          disabled: !this.generateDocBtnFlag // 登录人是货代且单据状态=9-已复核时才显示该按钮
        },
        { key: 'Check', label: '清单生成逻辑校验', type: 'primary', disabled: this.editablePart },
        { key: 'Export2', label: '导出', type: 'primary' },
        {
          key: 'Review',
          label: '提转复核',
          type: 'primary',
          disabled: flag1
        },
        // {
        //   key: 'resetIndex',
        //   label: '顺序重排',
        //   type: 'primary',
        //   isDropDownBtn: true,
        //   disabled: flag || this.orgFlag !== '0' || this.editablePart,
        //   dropdownList: [
        //     { key: '1', label: '按备案序号排序' },
        //     { key: '2', label: '按商检顺序排序' },
        //     { key: '3', label: '按原顺序排序(项号)' }
        //   ]
        // },
        { key: 'Approve', label: '校对', type: 'primary', disabled: flag },
        { key: 'AddPreClass', label: '补充归类', type: 'primary', disabled: flag },
        { key: 'RecordInfo', label: '补充备案信息', type: 'primary', disabled: flag },
        { key: 'Change', label: '申报币制转换', type: 'primary', disabled: flag },
        { key: 'CopyInvoiceCode', label: '发票号复制', type: 'primary', disabled: flag }
      ]
      if (this.isHuilai) {
        arr.push({ key: 'ImportHL', label: '定制数据导入', type: 'primary', disabled: flag })
      }
      if (this.isGernalTrade || (this.docTypecd === '1' && this.iEFlag === 'I')) {
        arr = arr.filter(function (item) {
          return item.key !== 'Check'
        })
      }
      if (!this.reviewrFlag) {
        arr = arr.filter(function (item) {
          return item.key !== 'Review'
        })
      }
      return arr
    },
    BomRequired: function () {
      if (!this.mtpckEndprdMarkcd === 'E') {
        return false
      } else {
        return this.bomRelationVerno === 'N'
      }
    }
  },
  data () {
    // 数量校验
    const ckQty = (rule, value, callback) => {
      const qtyPre = this.dataPrecision ? this.dataPrecision.split('|')[0] : 5
      const qtyRxg = new RegExp('^[1-9]?\\d{0,13}(\\.\\d{0,' + qtyPre + '})?$')
      if (qtyRxg.test(value) || value === null) {
        if (value !== '.') {
          callback()
        } else {
          callback(new Error('不能只有小数点'))
        }
      } else {
        callback(new Error(`整数部分最大14位，小数最大${qtyPre}位，不可输入负数`))
      }
    }
    // 单价校验
    const ckUprcAmt = (rule, value, callback) => {
      const qtyPre = this.dataPrecision ? this.dataPrecision.split('|')[1] : 5
      const qtyRxg = new RegExp('^[1-9]?\\d{0,13}(\\.\\d{0,' + qtyPre + '})?$')
      if (qtyRxg.test(value) || value === null) {
        if (value !== '.') {
          callback()
        } else {
          callback(new Error('不能只有小数点'))
        }
      } else {
        callback(new Error(`整数部分最大14位，小数最大${qtyPre}位，不可输入负数`))
      }
    }
    // 总价校验
    const ckTotalAmt = (rule, value, callback) => {
      const qtyPre = this.dataPrecision ? this.dataPrecision.split('|')[2] : 5
      const qtyRxg = new RegExp('^[1-9]?\\d{0,13}(\\.\\d{0,' + qtyPre + '})?$')
      if (qtyRxg.test(value) || value === null) {
        if (value !== '.') {
          callback()
        } else {
          callback(new Error('不能只有小数点'))
        }
      } else {
        callback(new Error(`整数部分最大14位，小数最大${qtyPre}位，不可输入负数`))
      }
    }
    const ckDec19N5 = { validator: this.$utils.ckDec19N5, trigger: 'blur' }
    const _noIntNumber = (rule, value, callback) => {
      if (value) {
        if (verificat._noIntNumberVer(value)) {
          callback()
        } else {
          callback(new Error('只能为正整数和零'))
        }
      } else {
        callback()
      }
    }
    // 校验每箱数量
    const ckPerBoxQty = (rule, value, callback) => {
      if (this.form.beginBoxNo) {
        if (this.form.perBoxQty) {
          callback()
        } else {
          return callback(new Error('不能为空'))
        }
      } else {
        callback()
      }
    }
    const ckDecNum = (rule, value, callback) => {
      if (this.orgFlag === '2') {
        if (value === '') {
          return callback(new Error('不能为空'))
        } else {
          if (verificat._noIntNumberVer(value)) {
            callback()
          } else {
            return callback(new Error('只能为整数'))
          }
        }
      } else {
        callback()
      }
    }
    const ckDecListItemNo = (rule, value, callback) => {
      if (this.orgFlag === '2') {
        if (value === '') {
          return callback(new Error('不能为空'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    const ckGrossWt = (rule, value, callback) => {
      if (value !== '' && value != null) {
        if ((value - this.form.netWt) < 0) {
          return callback(new Error('毛重不能小于净重'))
        } else {
          callback()
        }
      } else {
        if ((value - this.form.netWt) < 0 && this.checkGrossWt === 'Y') {
          return callback(new Error('毛重不能小于净重'))
        } else {
          callback()
        }
      }
    }
    const ckLawfQty = (rule, value, callback) => {
      if (this.form.lawfUnitcd) {
        if (value) {
          if (value <= 0) {
            return callback(new Error('须大于0'))
          } else {
            callback()
          }
        } else {
          return callback(new Error('不能为空'))
        }
      } else {
        callback()
      }
    }
    const ckSecdLawfQty = (rule, value, callback) => {
      if (this.form.secdLawfUnitcd) {
        if (value) {
          if (value <= 0) {
            return callback(new Error('须大于0'))
          } else {
            callback()
          }
        } else {
          return callback(new Error('不能为空'))
        }
      } else {
        callback()
      }
    }
    // 校验起始箱号
    const ckEndBoxNo = (rule, value, callback) => {
      if (verificat.isNotNull(this.form.beginBoxNo)) {
        if (value) {
          callback()
        } else {
          return callback(new Error('不能为空'))
        }
      } else {
        callback()
      }
    }
    const ckDecListItemNoNum = (rule, value, callback) => {
      if (value || value === 0) {
        if (verificat.NZ_numberVer(value) && value <= 50) {
          callback()
        } else {
          return callback(new Error('只能为1-50的整数'))
        }
      } else {
        callback()
      }
    }
    const ckContainerMd = (rule, value, callback) => {
      if (this.form.containerId) {
        if (value) {
          callback()
        } else {
          return callback(new Error('不能为空'))
        }
      } else {
        callback()
      }
    }
    // 校验柜号
    const ckContainerId = (rule, value, callback) => {
      if (value) {
        if (value.length === 11) {
          let letterSplit = value.slice(0, 4)
          let numSplit = value.slice(4, 11) - 0
          if (!validateUpperCase(letterSplit) || !validatNumber(numSplit)) {
            if (!validateUpperCase(letterSplit)) {
              return callback(new Error('前4位须为大写字母'))
            } else if (!verificat._noIntNumberVer(numSplit)) {
              return callback(new Error('后7位须为数字'))
            } else {
              return callback()
            }
          } else {
            callback()
          }
        } else {
          return callback(new Error('限定长度为11位'))
        }
      } else {
        callback()
      }
    }
    return {
      visibleCopyInvoiceCode: false,
      currentInfo: null,
      radioApproveType: 2,
      isApproveNote: false,
      isApproveValue: false,
      isApprovePastValue: false,
      isHuilai: false,
      dialogImport: false,
      dialogCkListVisiable: false,
      dialogReviewSettingVisible: false,
      dialogReviewSettingNodeVisible: false,
      dialogApproveVisible: false,
      dialogChangeVisible: false,
      isEditIng: false,
      infoDataLoading: false,
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasDocPackageList/list/importExcel',
      infoHasChange: false,
      reviewrFlag: false,
      suppClassifiVisible: false,
      gdsMtnoList: [],
      bomRelationVerno: 'Y', // 内部通知单是否使用BOM与单耗版本号关联
      checkGrossWt: 'Y', // 进出口资料毛重为空时，是否做毛净重重量比较
      docBomSource: '', // 进出口资料BOM版本号来源
      list: [],
      codCusCode: [], // 检验检疫下拉数据
      bomUcnsVernoList: [], // BOM版本号下拉数据
      ucnsVernoList: [], // 单耗版本号下拉数据
      workOrderNoList: [], // 工单编号下拉
      codCusWorldFirstDistrict: [], // 原产国地区
      entCurrList: [], // 企业币制下拉
      searchform: [],
      tableQuery: {
        seqNo: ''
      },
      sumResult: {
        sumBoxNum: 0,
        sumNetWt: 0,
        sumGrossWt: 0,
        sumDclQty: 0,
        sumDclEntryTotalAmt: 0,
        sumEntQty: 0,
        sumDclTotalAmt: 0
      },
      tableNames:
        'codCusWorldFirstDistrict,codCusUnit,codCusDistrictrel,codStdContaParam,codCusCountry,codCusCountry,codCusCurr,codCusLevymode,codCusUserto,codCusPackingtype,codCusChinaregionalism',
      dictionaryValue: 'LCL_FLAG,BRAND,THREEC',
      optionDataSource: {},
      optionDictionary: {},
      moreFiledCollpase: '',
      infoStatus: 'view',
      entSfVal: '', // 企业单位比例因子
      fstSfVal: '', // 法定单位比例
      secdSfVal: '', // 第二单位比例
      wtSfVal: '', // 重量比例因子
      dataPrecision: '', // 数量|单价|总价精度参数
      mergeSplitFileds: [
        'gdecd', 'gdsNm', 'dclCurrcd', 'dclUnitcd', 'originCountry', 'destinationCountry'
      ], // 归并拆分自定义多选
      importParams: {
        seqNo: this.seqNo
      },
      infoItem: {},
      form: {
        oid: '',
        itemNo: '',
        decNum: '',
        decListItemNo: '',
        putrecMtno: '',
        gdsMtno: '',
        gNo: '',
        gdsSeqno: '',
        bomUcnsVerno: '',
        gdecd: '',
        classifyCode: '',
        ucnsVerno: '',
        gdsNm: '',
        gdsSpcfModelDesc: '',
        normGdsSpcfModelDesc: '',
        marks: '',
        beginBoxNo: '',
        endBoxNo: '',
        boxNum: '',
        perBoxQty: '',
        dclQty: '',
        dclUnitcd: '',
        lawfQty: '',
        lawfUnitcd: '',
        secdLawfQty: '',
        secdLawfUnitcd: '',
        entQty: '',
        threec: '',
        brand: '',
        brandName: '',
        overseasCode: '',
        workOrderNo: '',
        entUnitcd: '',
        dclUprcAmt: '',
        dclCurrcd: '',
        dclTotalAmt: '',
        containerId: '',
        containerMd: '',
        perNetWt: '',
        netWt: '',
        perGrossWt: '',
        grossWt: '',
        lvyrlfModecd: '',
        wrapType: '',
        lclFlag: '',
        entUprcAmt: '',
        entRmk: '',
        originCountry: '',
        origPlaceCode: '',
        destinationCountry: '',
        districtCode: '',
        destCode: '',
        cartonNo: '',
        entPoNo: '',
        rmk: '',
        vendorCode: '',
        poPrice: '',
        commodityInspection: '',
        ippcNumber: '',
        isInvCusBsc: '',
        controlMa: '',
        volume: '',
        poGdsSeqNo: '',
        dclEntryUprcAmt: '',
        entCurr: '',
        dclEntryTotalAmt: '',
        currRate: '',
        inputCopNo: '',
        iEFlag: '',
        unitNetWt: ''
      },
      approveForm: {
        seqNo: '',
        approveNote: '',
        approveType: ''
      },
      changeForm: {
        dclCurrcd: '',
        seqNo: ''
      },
      appreClassForm: {
        seqNo: '',
        entPoNo: '',
        mtpckEndprdMarkcd: '',
        poGdsSeqNo: '',
        inputCopNo: '',
        iEFlag: '',
        gdsNm: '',
        gdsSpcfModelDesc: ''
      },
      oriData,
      loading: false,
      rules: {
        gdsMtno: [noEmpty],
        decNum: [
          { validator: ckDecNum, trigger: 'blur' }
        ],
        decListItemNo: [
          { validator: ckDecListItemNo, trigger: 'blur' },
          { validator: ckDecListItemNoNum, trigger: 'blur' }
        ],
        dclQty: [noEmpty, { validator: ckQty, trigger: 'blur' }],
        perBoxQty: [
          { validator: ckPerBoxQty, message: '不能为空', trigger: 'blur' },
          { validator: ckQty, trigger: 'blur' }
        ],
        lawfQty: [noEmpty,
          { validator: ckLawfQty, message: '不能为空', trigger: 'blur' },
          { validator: ckQty, trigger: 'blur' }
        ],
        secdLawfQty: [
          { validator: ckSecdLawfQty, message: '不能为空', trigger: 'blur' },
          { validator: ckQty, trigger: 'blur' }
        ],
        dclUnitcd: [noEmpty],
        dclUprcAmt: [noEmpty, { validator: ckUprcAmt, trigger: 'blur' }],
        endBoxNo: [{ validator: ckEndBoxNo, trigger: 'blur' }],
        perNetWt: [ckDec19N5],
        perGrossWt: [ckDec19N5],
        gdsSeqno: [noEmpty],
        putrecMtno: [noEmpty],
        gNo: [noEmpty],
        gdecd: [noEmpty],
        gdsNm: [noEmpty],
        lvyrlfModecd: [noEmpty],
        entUnitcd: [noEmpty],
        handleSetDclQty: [noEmpty],
        dclTotalAmt: [noEmpty, { validator: ckTotalAmt, trigger: 'blur' }],
        dclCurrcd: [noEmpty],
        gdsSpcfModelDesc: [noEmpty],
        normGdsSpcfModelDesc: [noEmpty],
        wrapType: [noEmpty],
        dclEntryUprcAmt: [noEmpty],
        entCurr: [noEmpty],
        dclEntryTotalAmt: [noEmpty],
        netWt: [noEmpty, ckDec19N5],
        entQty: [noEmpty, { validator: ckQty, trigger: 'blur' }],
        boxNum: [{ validator: _noIntNumber, trigger: 'blur' }],
        grossWt: [{ validator: ckGrossWt, trigger: 'blur' }, ckDec19N5],
        destinationCountry: [noEmpty],
        originCountry: [noEmpty],
        containerMd: [{ validator: ckContainerMd, trigger: 'blur' }],
        containerId: [{ validator: ckContainerId, trigger: 'blur' }],
        bomUcnsVerno: [
          { required: this.BomRequired, message: '此项不能为空', trigger: 'blur' }
        ],
        poPrice: [{ validator: ckUprcAmt, trigger: 'blur' }]
      },
      approveRules: {
        approveNote: [noEmpty]
      },
      changeRules: {
        dclCurrcd: [noEmpty]
      }
    }
  },
  watch: {
    isApprove: {
      handler (val) {
        this.isApproveValue = val
      },
      immediate: true
    },
    isApprovePast: {
      handler (val) {
        this.isApprovePastValue = val
      },
      immediate: true
    },
    list: function (v) {
      this.$emit('handleDataChange', v.length)
      if (v.length === 0) {
        this.sumResult.sumBoxNum = 0
        this.sumResult.sumNetWt = 0
        this.sumResult.sumGrossWt = 0
        this.sumResult.sumDclQty = 0
        this.sumResult.sumDclEntryTotalAmt = 0
        this.sumResult.sumEntQty = 0
        this.sumResult.sumDclTotalAmt = 0
        this.oid = ''
        for (let key in this.form) {
          this.form[key] = ''
        }
        this.infoItem = Object.assign({}, this.form)
      } else {
        this.sumResult.sumBoxNum = v[0].sumBoxNum
        this.sumResult.sumNetWt = v[0].sumNetWt
        this.sumResult.sumGrossWt = v[0].sumGrossWt
        this.sumResult.sumDclQty = v[0].sumDclQty
        this.sumResult.sumDclTotalAmt = v[0].sumDclTotalAmt
        this.sumResult.sumEntQty = v[0].sumEntQty
        this.sumResult.sumDclEntryTotalAmt = v[0].sumDclEntryTotalAmt
        this.form = Object.assign({}, v[0])
        this.infoItem = Object.assign({}, this.form)
      }
    },
    infoHasChange: function (v) {
      this.$refs.tableCard.toolBtnDisabled = v
    },
    orgFlag: function (newV, oldV) {
      if (oldV === '2') {
        this.form.decNum = ''
        this.form.decListItemNo = ''
      }
    },
    dialogImport (v) {
      if (!v) {
        this.$refs.upload.clearFiles()
      }
    },
    'form.dclUnitcd': function (v) {
      if (v && this.form.secdLawfUnitcd && v === this.form.secdLawfUnitcd) {
        this.form.secdLawfQty = this.form.dclQty
        this.$refs.form.clearValidate('secdLawfQty')
      }
    },
    'form.secdLawfUnitcd': function (v) {
      if (!v) {
        this.form.secdLawfQty = ''
      }
    },
    'form.containerId': function (v) {
      if (!v) {
        this.form.lclFlag = ''
      }
    },
    'form.originCountry': function (v) {
      if (v) {
        api.getCodCusWorldFirstDistrictList(v).then(res => {
          if (res.data) {
            this.codCusWorldFirstDistrict = res.data.codCusWorldFirstDistrict || []
          } else {
            this.codCusWorldFirstDistrict = []
          }
        })
      } else {
        this.codCusWorldFirstDistrict = this.optionDataSource.codCusWorldFirstDistrict
      }
    }
  },
  methods: {
    fetchData: api.getPackageList,
    deleteData: api.deletePackageItem,
    checkReviewSetting () {
      // 获取复核类型设定
      let params = {
        reviewrType: this.iEFlag === 'I' ? '5' : '6',
        status: 'A' // 启用状态
      }
      getReviewrSettingTypeList(params).then(res => {
        if (res.code !== 0 && res.total > 0) {
          this.reviewrFlag = true
        } else {
          this.reviewrFlag = false
        }
      }).catch(e => {
        this.reviewrFlag = false
      })
    },
    isShangjianStyle ({ row, rowIndex }) {
      if (row.commodityInspection) {
        return 'special-row'
      }
    },
    handleCheck () {
      api.checkNptsAndSumInvCusDtDclQty(this.headId).then(res => {
        if (res.code === 1) {
          this.$message.success('未检查到风险项')
        }
      })
    },
    // 初始化数据
    initData () {
      // 获取原始料号下拉
      getGdsMtnoPullDown(this.mtpckEndprdMarkcd, this.docTypecd).then(res => {
        if (res.data) {
          this.gdsMtnoList = res.data
        }
      })
      this.getBomUcnsVernoList()
      this.getUcnsVernoList()
      this.getEntCurrList()
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
        if (!this.form.originCountry) {
          this.codCusWorldFirstDistrict = this.optionDataSource.codCusWorldFirstDistrict
        }
      })
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
      // 获取企业参数--内部通知单是否使用BOM与单耗版本号关联
      getValueByCode('bomRelationVerno').then(res => {
        if (res.data) {
          this.bomRelationVerno = res.data.setupValue
        }
      })
      if (this.iEFlag === 'I') {
        getValueByCode('checkGrossWtImp').then(res => {
          if (res.data) {
            this.checkGrossWt = res.data.setupValue
          }
        })
      } else {
        getValueByCode('checkGrossWtExp').then(res => {
          if (res.data) {
            this.checkGrossWt = res.data.setupValue
          }
        })
      }
      getValueByCode('docBomSource').then(res => {
        if (res.data) {
          this.docBomSource = res.data.setupValue
        }
      })
      getValueByCode('dataPrecision').then(res => {
        if (res.data) {
          this.dataPrecision = res.data.setupValue
        }
      })
      console.log('currentRow', this.list[0])
      // this.getCusCode('')
    },
    // 获取bom版本号下拉
    getBomUcnsVernoList () {
      let params = {
        exgDdsMtno: this.form.gdsMtno,
        docTypecd: this.docTypecd
      }
      getPullDown(params).then(res => {
        this.bomUcnsVernoList = res.data
      })
    },
    getData (res) {
      if (this.dialogImport) {
        this.dialogImport = false
      }
      if (res) {
        this.$refs.tableCard.$el.querySelector('[title="刷新"]').id = res.data
      }
      this.$refs.tableCard.query()
    },
    refresh () {
      this.$refs.tableCard.refresh()
    },
    // 获取单耗版本号下拉数据
    getUcnsVernoList () {
      if (this.mtpckEndprdMarkcd === 'E') {
        let params1 = {
          endprdSeqno: this.form.gdsSeqno,
          emsNo: this.emNo,
          docTypecd: this.docTypecd
        }
        getEmsCusUcnsDtPullDown(params1).then(res => {
          this.ucnsVernoList = res.data
          if (res.data.length === 1) {
            this.form.ucnsVerno = res.data[0].id
          }
        })
      }
    },
    // 获取企业币制
    getEntCurrList () {
      const params = {
        bizopEtpsno: this.inputCopNo
      }
      entCurrList(params).then(res => {
        if (res.data) {
          this.entCurrList = res.data || []
        } else {
          this.entCurrList = []
        }
      })
    },
    // 获取单耗版本号
    getUcnsVerno (code) {
      if (this.mtpckEndprdMarkcd !== 'E') return
      if (code) {
        let params = {
          exgDdsMtno: this.form.gdsMtno,
          gNo: this.form.gNo || '',
          ucnsVerno: this.form.bomUcnsVerno,
          docTypecd: this.docTypecd
        }
        getErpPreUcnsDt(params).then(res => {
          if (res.data) {
            this.form.ucnsVerno = res.data.erpVerNo
          }
        })
      } else {
        this.form.ucnsVerno = ''
      }
    },
    // 通过商品编码过滤检验检疫名
    getCusCode (code) {
      api.getCodCusCodeByCode(code).then(res => {
        this.codCusCode = res.data.codCusCode
        if (this.codCusCode.length === 1) {
          if (!this.form.oid) {
            this.form.classifyCode = this.codCusCode[0].id
          }
        }
      })
    },
    revertFormData () {
      objectFill(this.form, this.infoItem)
    },
    hasChanged () {
      return objectIsChanged(this.form, this.infoItem)
    },
    save (success = _ => _) {
      this.handleSave(success)
    },
    // 保存
    handleSave (success = _ => _) {
      this.form.seqNo = this.seqNo
      this.$refs.form.validate((valid, errorFiled) => {
        const moreFileds = ['endBoxNo', 'perBoxQty']
        for (let key in errorFiled) {
          if (moreFileds.indexOf(key) > -1) {
            this.moreFiledCollpase = 'showMoreFiled'
            break
          }
        }
        if (valid) {
          if (this.form.netWt && this.getUnitByNetWt().length) {
            this.$confirm('当申报计量单位/法定计量单位/第二法定计量单位为"千克"且净重不为空时，则该"千克"单位对应的数量应等于净重,按此规则重写数量并保存吗？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '忽略,继续保存',
              type: 'warning'
            }).then(() => {
              this.getUnitByNetWt().forEach(item => {
                this.form[item] = this.form.netWt
              })
              this.saveForm(success)
            }).catch(() => {
              this.saveForm(success)
            })
          } else if (this.getNetWtByUnit()) {
            this.$confirm('当申报计量单位/法定计量单位/第二法定计量单位为"千克"时，净重应等于对应单位的数量,按此规则重写净重并保存吗？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '忽略,继续保存',
              type: 'warning'
            }).then(() => {
              this.form.netWt = this.getNetWtByUnit()
              this.saveForm(success)
            }).catch(() => {
              this.saveForm(success)
            })
          } else {
            this.saveForm(success)
          }
        }
      })
    },
    saveForm (success = _ => _) {
      if (this.form.oid) { // 修改保存
        api.updatePackageList(this.form).then(res => {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.infoStatus = 'view'
          this.infoItem = Object.assign({}, this.form)
          // this.getData()
          this.refresh()
          success()
          this.$emit('save-internalTab')
        })
      } else { // 新增保存
        api.addPackageList(this.form).then(res => {
          this.$message({
            type: 'success',
            message: '新增成功'
          })
          this.infoStatus = 'view'
          this.infoItem = Object.assign({}, this.form)
          this.getData()
          success()
          this.$emit('save-internalTab')
        })
        // this.$refs.billTablecard.query()
      }
    },
    // 新增
    handleAdd () {
      if (this.infoHasChange) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            this.infoStatus = 'add'
            this.getSetInitData()
          })
      } else {
        this.infoStatus = 'add'
        this.getSetInitData()
      }
    },
    handleApprove () {
      this.radioApproveType = 2
      this.approveNote = ''
      this.dialogApproveVisible = true
    },
    // 补充归类
    handleAddPreClass () {
      this.appreClassForm.seqNo = this.seqNo
      this.appreClassForm.entPoNo = this.form.entPoNo
      this.appreClassForm.poGdsSeqNo = this.form.poGdsSeqNo
      this.appreClassForm.mtpckEndprdMarkcd = this.mtpckEndprdMarkcd
      this.appreClassForm.inputCopNo = this.currentInfo.inputCopNo
      this.appreClassForm.iEFlag = this.iEFlag
      this.appreClassForm.gdsNm = this.form.gdsNm
      this.appreClassForm.gdsSpcfModelDesc = this.form.gdsSpcfModelDesc
      this.appreClassForm.gdsMtno = this.form.gdsMtno
      this.appreClassForm.oid = this.form.oid
      this.appreClassForm.itemNo = this.form.itemNo
      api.updatesasPackageList(this.appreClassForm, this.appreClassForm.mtpckEndprdMarkcd).then(res => {
        this.refresh()
      })
      this.$nextTick(() => {
        this.suppClassifiVisible = true
      })
    },
    // 补充备案信息
    handleRecordInfo () {
      this.$confirm('确定补充备案信息？', '补充备案信息', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        supplementRecordInfo(this.seqNo).then(res => {
          if (res.code === 1) {
            this.$message.success('补充备案信息成功')
          } else {
            this.$message.error(res.message)
          }
          this.refresh()
        })
      })
    },
    handleConfimOrderSuccess () {
      this.suppClassifiVisible = false
      this.refresh()
    },
    // 申报币制转换
    handleChange () {
      this.dialogChangeVisible = true
    },
    changeSave () {
      this.$refs.changeForm.validate((valid) => {
        if (valid) {
          this.changeForm.seqNo = this.seqNo
          api.changeCurrency(this.changeForm).then(res => {
            if (res.code === 1) {
              this.$message({
                type: 'success',
                message: '申报币制转换'
              })
              this.dialogChangeVisible = false
              this.getData()
            } else {
              this.$message.error(res.message)
            }
          }).catch(e => {
          })
        }
      })
    },
    // 审阅、退单
    approveSave () {
      this.approveForm.seqNo = this.seqNo
      this.approveForm.approveType = this.radioApproveType
      if (this.radioApproveType === 3) {
        this.$refs.approveForm.validate((valid) => {
          if (valid) {
            this.doSasDocHeadApprove()
          }
        })
      } else {
        this.approveForm.approveNote = ''
        checkData(this.seqNo).then(res => {
          if (res.code === 1) {
            this.doCheckToReview()
          } else if (res.code === 6666) {
            this.dialogApproveVisible = false
            this.$confirm(res.message + '是否继续？', '数据校验', {
              customClass: 'el-message-box--lg',
              confirmButtonText: '继续',
              cancelButtonText: '取消',
              dangerouslyUseHTMLString: true,
              type: 'warning'
            }).then(() => {
              this.doCheckToReview()
            }).catch(() => '')
          }
        }).catch(e => {
        })
      }
    },
    doCheckToReview () {
      setReview(this.seqNo).then(res => {
        if (res.code === 1) {
          this.doSasDocHeadApprove()
        } else {
          this.dialogApproveVisible = false
        }
      }).catch(e => {
      })
    },
    doSasDocHeadApprove () {
      sasDocHeadApprove(this.approveForm).then(res => {
        if (res.code === 1) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.dialogApproveVisible = false
          this.isApproveValue = true
          this.editablePart = false
          this.$emit('refreshTable', this.approveForm)
        } else {
          this.$message({
            type: 'warning',
            message: res.message
          })
        }
      })
    },
    // 新增获取默认初始值
    getSetInitData () {
      let params = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd
      }
      api.getInitData(params).then(res => {
        for (let key in this.form) {
          if (res.data[key]) {
            this.form[key] = res.data[key]
          } else {
            this.form[key] = ''
          }
        }
        if (this.ucnsVernoDisabled) {
          this.form['ucnsVerno'] = '0'
        }
        this.infoItem = Object.assign({}, this.form)
      }).catch(e => {
        for (let key in this.form) {
          this.form[key] = ''
        }
        if (this.ucnsVernoDisabled) {
          this.form['ucnsVerno'] = '0'
        }
        this.infoItem = Object.assign({}, this.form)
        // this.getSelectWorkOrderNoList()
      })
    },
    // 获取工单编号
    getSelectWorkOrderNoList () {
      getSelectWorkOrderNoList(this.docTypecd, this.form.gdsMtno).then(res => {
        this.workOrderNoList = res.data
      })
    },
    // 删除
    handleDelete () {
      if (this.form.oid !== '') {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          api.deletePackageItem(this.form.oid).then(res => {
            this.$message({
              type: 'success',
              message: res.message
            })
            this.getData()
          })
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择删除记录'
        })
      }
    },
    // 导入
    handleImport () {
      this.uploadAction = process.env.VUE_APP_BASE_API + '/sas/sasDocPackageList/list/zcImportExcel'
      if (this.infoHasChange) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            this.dialogImport = true
          })
      } else {
        this.dialogImport = true
      }
    },
    handleSplit () {
      api.checkNptsAndSumInvCusDtDclQty(this.headId).then(res => {
        if (res.code === 1) {
          this.handleCreate()
        } else if (res.code === 2) {
          this.$confirm(res.message, {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            dangerouslyUseHTMLString: true,
            type: 'warning'
          }).then(() => {
            this.handleCreate()
          })
        }
      })
    },
    // 惠来数据导入
    handleImportHL () {
      this.uploadAction = process.env.VUE_APP_BASE_API + '/sas/sasDocPackageList/list/importExcelHL'
      if (this.infoHasChange) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            this.dialogImport = true
          })
      } else {
        this.dialogImport = true
      }
    },
    // 归并拆分清单生成
    handleCreate () {
      let params = {
        seqNo: this.seqNo
      }
      api.checkMergeSplitData(params).then(res => {
        if (res.code === 1) {
          this.$alert(`<span>${res.message || '归并拆分成功'}</span>`, '信息', {
            confirmButtonText: '确定',
            dangerouslyUseHTMLString: true,
            type: 'success'
          })
        } else if (res.code === 1010 || res.code === 1020) {
          this.$confirm(res.message, {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            api.mergeSplitData(params).then(res => {
              if (res.code === 1) {
                this.$alert(`<span>${res.message || '归并拆分成功'}</span>`, '信息', {
                  confirmButtonText: '确定',
                  dangerouslyUseHTMLString: true,
                  type: 'success'
                })
              }
            })
          })
        }
      }).catch(e => {
      })
    },
    // 数据导出
    handleExport () {
      let options = {
        url: process.env.VUE_APP_BASE_API + '/sas/sasDocPackageList/list/zxExportExcel',
        params: {
          seqNo: this.seqNo
        }
      }
      downloadFile(options)
    },
    // 导出
    handleExport2 () {
      let options = {
        url: process.env.VUE_APP_BASE_API + '/sas/sasDocPackageList/list/outputExcel',
        params: {
          seqNo: this.seqNo
        }
      }
      downloadFile(options)
    },
    handleReviewSubmit (row, done) {
      viewSasDocHead(this.headId).then(res => {
        if (res.data) {
          referralReview({
            billNo: res.data.decDocNo, // 业务单编号
            billOid: res.data.oid, // 业务单OID
            decDate: res.data.createTime, // 录入日期
            decName: res.data.middelMan, // 申请人名称
            decUserid: res.data.middelMan, // 申请人ID
            parentoid: row.parentoid, // 流程oid
            nodeOid: row.nodeOid,
            reviewrType: this.iEFlag === 'I' ? '5' : '6', // 复核类型
            reviewrId: row.reviewrId,
            reviewrLevel: row.reviewrLevel
          }).then(() => {
            done()
            this.$message.success('提转复核成功!')
            this.$emit('handleCkType', '1')
          }).catch(() => {
            done(true)
          })
        }
      })
    },
    // 提转复核
    async handleReview () {
      if (!this.seqNo) {
        this.$message.error('单据编号不存在')
        return
      }
      const loading = this.$loading({
        target: document.getElementById('tableCard'),
        text: '正在检查数据...'
      })

      try {
        const resCheck = await checkData(this.seqNo)

        if (resCheck.code === 6666) {
          this.dialogApproveVisible = false
          await this.$confirm(resCheck.message + '，是否继续？', '数据校验', {
            confirmButtonText: '继续',
            cancelButtonText: '取消',
            type: 'warning'
          })
        }

        const resCheck2 = await checkKnowledge(this.seqNo)
        if (resCheck2.code === 6666) {
          this.dialogApproveVisible = false
          await this.$confirm(resCheck2.message, '知识产权预警', {
            confirmButtonText: '继续',
            cancelButtonText: '取消',
            type: 'warning',
            dangerouslyUseHTMLString: true
          })
        }

        const res = await setReview(this.seqNo)
        if (res.code === 1) {
          this.dialogReviewSettingNodeVisible = true
        }

        return res
      } finally {
        loading.close()
      }
    },
    // handleReview () {
    //   if (!this.seqNo) {
    //     this.$message.error('单据编号不存在')
    //     return
    //   }
    //   const loading = this.$loading({
    //     target: document.getElementById('tableCard'),
    //     text: '正在检查数据...'
    //   })
    //   checkData(this.seqNo).then(res => {
    //     if (res.code === 1) {
    //       setReview(this.seqNo).then(res => {
    //         if (res.code === 1) {
    //           loading.close()
    //           // this.dialogReviewSettingVisible = true
    //           this.dialogReviewSettingNodeVisible = true
    //         } else {
    //           loading.close()
    //         }
    //       }).catch(e => {
    //         loading.close()
    //       })
    //     } else if (res.code === 6666) {
    //       this.dialogApproveVisible = false
    //       this.$confirm(res.message + '，是否继续？', '数据校验', {
    //         confirmButtonText: '继续',
    //         cancelButtonText: '取消',
    //         type: 'warning'
    //       }).then(() => {
    //         setReview(this.seqNo).then(res => {
    //           if (res.code === 1) {
    //             loading.close()
    //             // this.dialogReviewSettingVisible = true
    //             this.dialogReviewSettingNodeVisible = true
    //           } else {
    //             loading.close()
    //           }
    //         }).catch(e => {
    //           loading.close()
    //         })
    //       }).catch(() => '')
    //     }
    //   }).catch(e => {
    //   })
    // },
    // 列表选中行变化监听
    handleChangeBefore (row, next, oldRow) {
      this.infoHasChange = false
      for (let key in this.form) {
        if (this.form[key] !== this.infoItem[key]) {
          this.infoHasChange = true
          break
        }
      }
      this.infoHasChange = this.hasChanged()
      let _this = this
      if (_this.infoHasChange && oldRow) {
        if (this.docType === 'view' || this.isauditing !== '0' || this.checkType === '2' || row.oid === this.form.oid) {
          next()
        } else {
          _this.$confirm('数据有修改, 是否保存?', '提示', {
            confirmButtonText: '是',
            cancelButtonText: '否',
            type: 'warning'
          }).then(() => {
            this.infoItem = Object.assign({}, this.form)
            _this.handleSave()
          }).catch(() => {
            next()
          })
        }
      } else {
        next()
      }
    },
    // 列表行点击查阅
    handleRowClick (row) {
      this.currentInfo = row
      this.getInfo(row.oid)
      this.getCusCode(row.gdecd)
    },
    // 获取详细
    getInfo (id) {
      if (id) {
        this.infoStatus = 'view'
        this.infoDataLoading = true
        api.viewPackageItem(id).then(res => {
          if (res.data) {
            for (let key in this.form) {
              if (res.data[key] === null || res.data[key] === undefined) {
                this.form[key] = ''
              } else {
                this.form[key] = res.data[key]
              }
            }
            let _this = this
            setTimeout(function () {
              _this.infoItem = Object.assign({}, _this.form)
              _this.getSelectWorkOrderNoList()
            }, 100)
            this.$refs.form.clearValidate()
            this.infoHasChange = false
            this.$nextTick(() => {
              this.infoDataLoading = false
            })
          }
        }).catch(() => {
          this.infoDataLoading = false
        })
      }
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.form.clearValidate()
        }, 3000)
      }
    },
    // 统一按钮点击
    handleToolBtnClick (key) {
      if (key === '1' || key === '2' || key === '3') { // 顺序重排
        this.resetSasDocPackageList(key)
      } else {
        this['handle' + key]()
      }
    },
    resetSasDocPackageList (orderByType) {
      api.resetSasDocPackageList(this.seqNo, orderByType, this.iEFlag).then(res => {
        this.$message.success('重排成功')
        this.getData()
      })
    },
    // bom版本号 change
    handleBomUcnsVernoChange (eData) {
      if (eData[0]) {
        return false
      }
      // 非一般贸易根据bom版本号获取单耗版本号
      if (!this.isGernalTrade) {
        if (this.form.bomUcnsVerno && this.bomRelationVerno === 'N' && this.mtpckEndprdMarkcd === 'E') {
          if (this.ucnsVernoList.length === 1) {
            this.form.ucnsVerno = this.ucnsVernoList[0].id
          } else {
            return ''
          }
        } else {
          if (this.bomRelationVerno === 'Y') {
            this.getUcnsVerno(this.form.bomUcnsVerno)
          }
        }
      }
    },
    // 原始料号change获取数据
    handleGdsMtnoBlur (eData) {
      if (eData[0]) {
        return false
      }
      this.form.bomUcnsVerno = ''
      this.form.workOrderNo = ''
      this.form.ucnsVerno = ''
      this.getBomUcnsVernoList()
      if (this.form.gdsMtno !== '') {
        if (this.mtpckEndprdMarkcd === 'I' || this.mtpckEndprdMarkcd === 'E') {
          let params = {
            gdsMtno: this.form.gdsMtno,
            docTypecd: this.docTypecd,
            iEFlag: this.iEFlag
          }
          api.getDataErpDictImgExg(this.mtpckEndprdMarkcd, params).then(res => {
            if (res.data) {
              this.form.gNo = res.data.gNo
              this.form.gdecd = res.data.gdecd || ''
              this.form.gdsNm = res.data.gNameEnt
              this.form.entUnitcd = res.data.entUnitcd
              this.form.lawfUnitcd = res.data.lawfUnitcd
              this.form.gdsSpcfModelDesc = res.data.gModelEnt
              this.form.secdLawfUnitcd = res.data.secdLawfUnitcd
              this.form.lvyrlfModecd = res.data.lvyrlfModecd
              this.form.dclCurrcd = res.data.entDclCurrcd
              this.form.commodityInspection = res.data.commodityInspection
              this.form.threec = res.data.threec
              this.entSfVal = res.data.entSfVal
              this.fstSfVal = res.data.fstSfVal
              this.secdSfVal = res.data.secdSfVal
              this.wtSfVal = res.data.wtSfVal
              this.containerMd = res.data.containerMd
              // 根据 “是否使用规范申报规格型号申报” 参数规则获取规范申报规格型号
              getValueByCode('declareParamSetup').then(codeRes => {
                if (codeRes.data) {
                  switch (codeRes.data.setupValue) {
                    case '0':
                      this.form.normGdsSpcfModelDesc = '' // 0-无
                      break
                    case '1':
                      this.form.normGdsSpcfModelDesc = res.data.gdsSpcfModelDesc // 1-料号
                      break
                    case '2':
                      this.form.normGdsSpcfModelDesc = res.data.mergerNormGdsSpcfModelDesc // 2-项号
                  }
                }
              })
              if (this.supvModecd === '0110') {
                this.form.dclUnitcd = res.data.dclUnitcd
              }
              // 过滤检验检疫名
              this.getCusCode(this.form.gdecd)
              this.$refs.form.clearValidate()
              if (!this.form.gNo) {
                this.$message.error('未做归并关系！请检查')
                return
              }
              if (this.supvModecd !== '0110') {
                let query = {}
                if (this.docTypecd === '1') {
                  query = {
                    gNo: this.form.gNo,
                    emsNo: this.emNo
                  }
                } else if (this.docTypecd === '2') {
                  query = {
                    gNo: this.form.gNo,
                    emlNo: this.emNo
                  }
                }
                // 通过内部归并序号+账册编号获取账册对应的备案序号
                api.selectByEmsNoAndGNo(
                  this.docTypecd,
                  this.mtpckEndprdMarkcd,
                  query
                ).then(result => {
                  if (result.data) {
                    if (!this.isGernalTrade) {
                      this.form.gdsSeqno = result.data.gdsSeqno
                      this.form.putrecMtno = result.data.gdsMtno
                    }
                    this.form.dclUnitcd = result.data.dclUnitcd
                    // 更新单耗版本号
                    this.getUcnsVernoList()
                  }
                })
                this.getSelectWorkOrderNoList()
              }
            }
          })
        }
      }
    },
    // 工单编号获取bom版本号
    handleWorkOrderNoChange (eData) {
      if (eData[0]) {
        return false
      }
      if (this.docBomSource === '3') {
        if (this.form.workOrderNo) {
          let params = {
            docTypecd: this.docTypecd,
            workOrderNo: this.form.workOrderNo,
            endprdGdsMtno: this.form.gdsMtno
          }
          getErpInternalControlVer(params).then(res => {
            this.form.bomUcnsVerno = res.data.endprdGdsVerno
          })
        }
      }
    },
    handleCountBoxNum () {
      if (
        verificat._noIntNumberVer(this.form.endBoxNo - 0) &&
        verificat._noIntNumberVer(this.form.beginBoxNo - 0) &&
        this.form.endBoxNo !== '' &&
        this.form.endBoxNo - 0 >= this.form.beginBoxNo - 0
      ) {
        this.form.boxNum = Math.floor(this.form.endBoxNo - 0 - (this.form.beginBoxNo - 0) + 1)
      } else {
        this.form.boxNum = ''
      }
    },
    // 料件汇总跳转
    handleImgCollect () {
      this.$router.push({
        path: '/accountBook/imgCollect',
        query: {
          docTypecd: this.docTypecd,
          iEFlag: this.iEFlag,
          seqNo: this.seqNo,
          supvModecd: this.supvModecd
        }
      })
    },
    handleSetDclQty () {
      if (!this.form.dclQty) {
        if (
          verificat._noIntNumberVer(this.form.boxNum) &&
          this.form.perBoxQty >= 0
        ) {
          this.form.dclQty = this.form.boxNum * this.form.perBoxQty
        }
      } else {
        if (this.fstSfVal) {
          this.form.lawfQty = this.form.dclQty * this.fstSfVal
        }
        if (this.secdSfVal) {
          this.form.secdLawfQty = this.form.dclQty * this.secdSfVal
        }
      }
    },
    // 每箱毛重失去焦点事件
    handlePerGrossWtBlur () {
      if (this.form.perGrossWt && this.form.boxNum > 0 && !this.form.grossWt) {
        this.form.grossWt = (this.form.perGrossWt * this.form.boxNum).toFixed(5) - 0
        this.$refs.form.clearValidate('grossWt')
      }
    },
    // 申报数量失去焦点事件
    handleDclQtyBlur () {
      const v = this.form.dclQty
      if (this.infoHasChange) return
      if (this.form.dclUnitcd && this.form.dclUnitcd === this.form.lawfUnitcd) {
        this.form.lawfQty = v
        this.$refs.form.clearValidate('lawfQty')
      } else {
        if (typeof this.fstSfVal === 'string') {
          this.fstSfVal = this.fstSfVal - 0
        }
        if (this.fstSfVal && v !== '') {
          this.form.lawfQty = (v * this.fstSfVal).toFixed(5) - 0
          this.$refs.form.clearValidate('lawfQty')
        }
      }
      if (this.form.dclUnitcd && this.form.dclUnitcd === this.form.secdLawfUnitcd) {
        this.form.secdLawfQty = v
        this.$refs.form.clearValidate('secdLawfQty')
      } else {
        if (v > 0 && this.secdSfVal) {
          this.form.secdLawfQty = (this.secdSfVal * v).toFixed(5) - 0
          this.$refs.form.clearValidate('secdLawfQty')
        }
      }
      if (v > 0 && this.wtSfVal) {
        if (typeof this.wtSfVal === 'string') {
          this.wtSfVal = this.wtSfVal - 0
        }
        this.form.netWt = v * this.wtSfVal
        this.$refs.form.clearValidate('netWt')
      }
      this.handleDclEntryUprcAmtBlur()
    },
    // 箱数失去焦点事件
    handleBoxNumBlur () {
      const v = this.form.boxNum
      if (v > 0) {
        if (this.form.perNetWt > 0) {
          this.form.netWt = (this.form.perNetWt * this.form.boxNum).toFixed(5) - 0
          this.$refs.form.clearValidate('netWt')
        }
        if (this.form.perGrossWt > 0) {
          this.form.grossWt = (v * this.form.perGrossWt).toFixed(5) - 0
          this.$refs.form.clearValidate('grossWt')
        }
      }
    },
    // 监听每箱数量变化计算每箱净重
    handlePerBoxQtyBlur () {
      const v = this.form.perBoxQty
      if (!this.form.perNetWt) {
        if (v && this.wtSfVal) {
          if (typeof this.wtSfVal === 'string') {
            this.wtSfVal = this.wtSfVal - 0
          }
          this.form.perNetWt = this.wtSfVal * v
          this.$refs.form.clearValidate('perNetWt')
        }
      }
    },
    // 监听每箱净重变化计算净重
    handlePerNetWt () {
      const v = this.form.perNetWt
      if (v > 0 && this.form.boxNum > 0) {
        this.form.netWt = this.form.perNetWt * this.form.boxNum
        this.$refs.form.clearValidate('netWt')
      }
    },
    // 监听企业单位数量变化计算申报数量
    handleEntQtyBlur () {
      if (this.form.entQty) {
        if (typeof this.entSfVal === 'string') {
          this.entSfVal = this.entSfVal - 0
        }
        const qtyPre = this.dataPrecision ? this.dataPrecision.split('|')[0] : 5
        if (this.entSfVal && typeof this.entSfVal === 'number') {
          this.form.dclQty = (this.form.entQty * this.entSfVal).toFixed(qtyPre - 0) - 0
          this.$refs.form.clearValidate('dclQty')
        }
        // 企业单位数量变化计算企业总价
        const totalPre = this.dataPrecision ? this.dataPrecision.split('|')[2] : 2
        if (this.form.entQty && this.form.dclUprcAmt) {
          this.form.dclTotalAmt = (this.form.entQty * this.form.dclUprcAmt).toFixed(totalPre - 0) - 0
          this.$refs.form.clearValidate('dclTotalAmt')
        }
      }
    },
    // 监听企业单价变化计算企业总价
    handleDclUprcAmtBlur () {
      const totalPre = this.dataPrecision ? this.dataPrecision.split('|')[2] : 2
      if (this.form.dclUprcAmt && this.form.entQty) {
        this.form.dclTotalAmt = (this.form.entQty * this.form.dclUprcAmt).toFixed(totalPre - 0) - 0
        this.$refs.form.clearValidate('dclTotalAmt')
      }
    },
    // 监听企业总价变化计算企业单价
    handleDclTotalAmtBlur () {
      const uprcAmtPre = this.dataPrecision ? this.dataPrecision.split('|')[1] : 4
      if (this.form.dclTotalAmt && this.form.entQty) {
        this.form.dclUprcAmt = (this.form.dclTotalAmt / this.form.entQty).toFixed(uprcAmtPre - 0) - 0
        this.$refs.form.clearValidate('dclUprcAmt')
      }
    },
    // 监听申报单价变化计算申报总价
    handleDclEntryUprcAmtBlur () {
      const totalPre = this.dataPrecision ? this.dataPrecision.split('|')[2] : 2
      if (this.form.dclEntryUprcAmt && this.form.dclQty) {
        this.form.dclEntryTotalAmt = (this.form.dclQty * this.form.dclEntryUprcAmt).toFixed(totalPre - 0) - 0
        this.$refs.form.clearValidate('dclEntryTotalAmt')
      }
    },
    // 监听申报总价变化计算申报单价
    handleDclEntryTotalAmtBlur () {
      const uprcAmtPre = this.dataPrecision ? this.dataPrecision.split('|')[1] : 4
      if (this.form.dclEntryTotalAmt && this.form.dclQty) {
        this.form.dclEntryUprcAmt = (this.form.dclEntryTotalAmt / this.form.dclQty).toFixed(uprcAmtPre - 0) - 0
        this.$refs.form.clearValidate('dclEntryUprcAmt')
      }
    },
    // 当申报单位/法定单位/法二单位 为千克提示净重应等于对应单位的数量
    getNetWtByUnit () {
      if (this.form.dclUnitcd === '035' || this.form.lawfUnitcd === '035' || this.form.secdLawfUnitcd === '035') {
        let targetVal = 0
        if (this.form.dclUnitcd === '035' && this.form.dclQty && this.form.netWt !== this.form.dclQty) {
          targetVal = this.form.dclQty
        } else if (this.form.lawfUnitcd === '035' && this.form.lawfQty && this.form.netWt !== this.form.dclQty) {
          targetVal = this.form.lawfQty
        } else if (this.form.secdLawfUnitcd === '035' && this.form.secdLawfQty && this.form.netWt !== this.form.secdLawfQty) {
          targetVal = this.form.secdLawfQty
        }
        return targetVal
      }
    },
    // 当申报单位/法定单位/法二单位为千克时获取需要获取赋值净重的单位数量字段
    getUnitByNetWt () {
      const targetFileds = []
      if (this.form.dclUnitcd === '035' || this.form.lawfUnitcd === '035' || this.form.secdLawfUnitcd === '035') {
        if (this.form.dclUnitcd === '035' && !this.form.dclQty) {
          targetFileds.push('dclQty')
        }
        if (this.form.lawfUnitcd === '035' && !this.form.lawfQty) {
          targetFileds.push('lawfUnitcd')
        }
        if (this.form.secdLawfUnitcd === '035' && !this.form.secdLawfQty) {
          targetFileds.push('secdLawfQty')
        }
      }
      return targetFileds
    },
    // 发票号复制
    handleCopyInvoiceCode () {
      if (this.currentInfo && this.currentInfo.overseasCode) {
        this.visibleCopyInvoiceCode = true
      } else {
        this.$message.warning('请选择有发票号的数据')
      }
    }
  },
  created () {
    this.isHuilai = this.$store.getters.userInfo.inputCopNo === '4424945145'
    this.tableQuery.seqNo = this.seqNo
    this.searchform = arrayCopy(oriData.packageListForm)
    console.log(oriData.packageListForm)
    this.checkReviewSetting()
  },
  mounted () {
    this.$nextTick(function () {
      this.initData()
    })
  },
  activated () {
    this.checkReviewSetting()
  }
}
</script>
<style lang="scss" scoped>
.el-checkbox {
  margin-left: 0;
}

.cklabelw123 {
  .el-checkbox {
    width: 123px;
  }
}

.cklabelw143 {
  .el-checkbox {
    width: 140px;
  }
}

.btns-div {
  margin-top: 10px;
  text-align: right;
}

.ckList {
  list-style: none;
  padding: 0;
  overflow: hidden;
}

.ckList li {
  float: left;
  display: inline-block;
  padding-right: 30px;
  color: #666;
}

.red {
  color: #f56c6c;
}

.tip-p {
  background-color: #e9eade;
  margin: 0;
  padding: 10px;
}
</style>
