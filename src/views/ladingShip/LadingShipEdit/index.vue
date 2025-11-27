<template>
  <the-page>
    <div class="ie-service-box" v-loading="loading">
      <div class="btn-bar" style="padding: 5px 0">
        <el-button size="mini" @click="handleBack">返回</el-button>
        <el-button type="primary" size="mini" @click="handleSave">保存</el-button>
      </div>
      <div class="x-card-form" v-if="handleType!=='look'">
        <div class="x-card-form__header">
          <span class="tit">箱信息检索</span>
        </div>
        <el-form
          class="x-form-min x-form-min--grid"
          :inline-message="true"
          size="mini"
          label-width="120px">
          <el-row>
            <el-col :span="6">
              <el-form-item label="集装箱号">
                <el-input v-model="formD.container"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="18">
              <el-form-item label="码头">
                <div class="pg-btn-box">
                  <el-radio-group v-model="formD.location" class="el-radio-group--shrink">
                    <el-radio label="CNYTN">盐田</el-radio>
                    <el-radio label="SCT">蛇口</el-radio>
                    <el-radio label="CCT">赤湾</el-radio>
                    <el-radio label="MCT">前海</el-radio>
                    <el-radio label="CNDCB">大铲</el-radio>
                  </el-radio-group>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <x-enterindex-group ref="vcXEnterindexGroup" group="mainForm">
      <el-form
        ref="vcForm"
        :model="formD"
        :rules="formR"
        :disabled="isReadonly"
        :inline-message="true"
        size="mini"
        label-width="120px">
        <!--船信息-->
        <div class="x-card-form">
          <div class="x-card-form__header">
            <span class="tit">船信息</span>
          </div>
          <div class="x-form-min x-form-min--grid">
            <el-row>
              <el-col class="with-btn-box" :span="6">
                <el-form-item label="船名" prop="shipName">
                  <el-input
                            v-model="formD.shipName"
                            v-x-enterindex:mainForm="5"></el-input>
                </el-form-item>
                <el-button type="primary"
                        size="mini"
                        icon="el-icon-more"
                        @click="visibleDialogTrafName=true"
                        circle></el-button>
              </el-col>
              <el-col :span="6">
                <el-form-item label="航次" prop="voyageNum">
                  <el-input v-model="formD.voyageNum" v-x-enterindex:mainForm="6"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="IMO号" prop="imo">
                  <el-input v-model="formD.imo" v-x-enterindex:mainForm="7"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="码头代码" prop="wharfCode">
                  <el-input v-model="formD.wharfCode" v-x-enterindex:mainForm="8"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="船公司(箱主)" prop="boxOwner">
                  <!--
                  <el-input v-model="formD.carrierID" v-x-enterindex:mainForm="10"></el-input>
                  -->
                  <el-select v-model="formD.boxOwner"  v-x-enterindex:mainForm="10" filterable>
                    <el-option v-for="item in selectArrAggr.boxOwner"
                              :key="item.id"
                              :value="item.id">
                              <span style="color:#008CFF">{{item.id}}</span>&nbsp;&nbsp;{{item.text}}
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col class="with-btn-box" :span="6">
                <el-form-item label="卸货港" prop="dischargePort">
                  <!--
                  <el-input v-model="formD.unloadingLocationID"
                            v-x-enterindex:mainForm="10"></el-input>
                  -->
                  <el-select v-model="formD.dischargePort"
                            v-x-enterindex:mainForm="20"
                            remote
                            :remote-method="remoteMethod"
                            filterable>
                    <el-option v-for="item in filtArr"
                              :key="item.id"
                              :value="item.id">
                              <span style="color:#008CFF">{{item.id}}</span>&nbsp;&nbsp;{{item.text}}
                    </el-option>
                  </el-select>
                </el-form-item>
                <!--
                <el-button type="primary"
                        size="mini"
                        icon="el-icon-more"
                        @click="visibleDialogDischargePort=true"
                        circle></el-button>
                -->
              </el-col>
              <el-col :span="6">
                <el-form-item label="截关期(参考)">
                  <!--<el-input v-model="formD.f001" v-x-enterindex:mainForm="10"></el-input>-->
                  <el-date-picker type="date"
                                  @change="dataTimeChange"
                                  v-model="formD.clearanceDate" v-x-enterindex:mainForm="30"></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="备注">
                  <el-input v-model="formD.remark" v-x-enterindex:mainForm="40"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </div>
        <!--提单信息-->
        <div class="x-card-form">
          <div class="x-card-form__header">
            <span class="tit">提单信息</span>
          </div>
          <div class="x-form-min x-form-min--grid">
            <el-row>
              <el-col :span="6">
                <el-form-item label="订舱单号" prop="bookingNo">
                  <el-input v-model="formD.bookingNo" v-x-enterindex:mainForm="50"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="通关方式" prop="declType">
                  <!--
                  <el-input v-model="formD.declType" v-x-enterindex:mainForm="10"></el-input>
                  -->
                  <!--
                  <el-select v-model="formD.declType" v-x-enterindex:mainForm="60">
                    <el-option  v-for="item in selectArrAggr.declType"
                                :value="item.value"
                                :label="item.label"
                                :key="item.value"></el-option>
                  </el-select>
                  -->
                  <XSelect
                      v-model="formD.declType" v-x-enterindex:mainForm="60"
                      :list="selectArrAggr.declType"
                      valueKey = 'value'
                      labelKey = 'label'
                      ></XSelect>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="转关单号" prop="turnNo">
                  <el-input v-model="formD.turnNo" v-x-enterindex:mainForm="70"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="贸易方式" prop="tradeMode">
                  <el-col :span="8">
                    <!--
                    <el-input v-model="formD.f001" v-x-enterindex:mainForm="10"></el-input>
                    -->
                    <el-select v-x-enterindex:mainForm="80" v-model="formD.tradeMode" filterable>
                      <el-option v-for="item in selectArrAggr.tradeMode"
                                :key="item.id"
                                :value="item.id">
                                {{item.id}}&nbsp;&nbsp;{{item.text}}
                      </el-option>
                    </el-select>
                  </el-col>
                  <el-col :span="16">
                    <el-input v-model="tradeModetradeText" disabled ></el-input>
                  </el-col>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="货物总件数" prop="goodsQty">
                  <el-input v-x-enterindex:mainForm="90" disabled v-model="formD.goodsQty"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="包装种类" prop="wrapType">
                  <el-col :span="8">
                    <!--
                    <el-input v-model="formD.f001" v-x-enterindex:mainForm="10"></el-input>
                    -->
                    <el-select v-model="formD.wrapType" v-x-enterindex:mainForm="100" filterable>
                      <el-option v-for="(value, key) in selectArrAggr.wrapType"
                        :key="key" :value="value.id">
                        {{value.id}}&nbsp;&nbsp;{{value.text}}
                      </el-option>
                    </el-select>
                  </el-col>
                  <el-col :span="16">
                    <el-input v-model="wrapTypeText" disabled ></el-input>
                  </el-col>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="货物总毛重(KG)">
                  <el-input v-model="formD.grossWet" disabled v-x-enterindex:mainForm="110" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="主要商品名称" prop="mainGName">
                  <el-input v-model="formD.mainGName" v-x-enterindex:mainForm="120"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-col style="width:120px">
                  <el-form-item label="发货人">
                    <div class="x-slot-label" slot="label">
                      <span class="txt" style="color: #F86666">发货人</span>
                      <XSelect
                        v-model="formD.cnorType"
                        v-x-enterindex:mainForm="130"
                        :list="[{id:'USCI', text: 'USCI(统一代码)'}]"
                        ></XSelect>
                    </div>
                  </el-form-item>
                </el-col>
                <el-row style="margin-left:120px;">
                  <el-form-item prop="cnorCode" label-width="0">
                    <el-input v-model="formD.cnorCode" v-x-enterindex:mainForm="140" ></el-input>
                  </el-form-item>
                </el-row>
              </el-col>
              <el-col :span="6">
                <el-form-item label="发货人名称" prop="cnorName">
                  <el-input v-model="formD.cnorName" v-x-enterindex:mainForm="150" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="发货人地址" prop="consignorAddr">
                  <el-input v-model="formD.consignorAddr" v-x-enterindex:mainForm="160" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-col style="width:120px">
                  <el-form-item label="发货人">
                    <div class="x-slot-label" slot="label">
                      <span class="txt"  style="color: #F86666">发货人</span>
                      <XSelect
                        v-model="formD.cnorContactType"
                        v-x-enterindex:mainForm="170"
                        :list="[{id:'TE', text: '电话'},{id:'FX', text: '传真'},{id:'EM', text: '邮件'}]"
                        ></XSelect>
                    </div>
                  </el-form-item>
                </el-col>
                <el-row  style="margin-left:120px;">
                  <el-form-item label-width="0" prop="cnorNumber">
                    <el-input v-x-enterindex:mainForm="180" v-model="formD.cnorNumber" ></el-input>
                  </el-form-item>
                </el-row>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-col style="width:120px">
                  <el-form-item label="收货人">
                    <div class="x-slot-label" slot="label">
                      <span style="color: #F86666" class="txt">收货人</span>
                      <el-input v-model="formD.cneeType"
                                :disabled="true"
                                aria-placeholder="通讯方式"></el-input>
                    </div>
                  </el-form-item>
                </el-col>
                <el-row  style="margin-left:120px;">
                  <el-form-item label-width="0" prop="cneeCode">
                    <el-input v-model="formD.cneeCode" v-x-enterindex:mainForm="190" ></el-input>
                  </el-form-item>
                </el-row>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收货人名称" prop="cneeName">
                  <el-input v-model="formD.cneeName" v-x-enterindex:mainForm="200"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收货人地址" prop="cneeAddr">
                  <el-input v-model="formD.cneeAddr" v-x-enterindex:mainForm="210" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-col style="width:120px">
                  <el-form-item label="收货人">
                    <div class="x-slot-label" slot="label">
                      <span style="color: #F86666" class="txt">收货人</span>
                      <XSelect
                        v-model="formD.cneeContactType"
                        v-x-enterindex:mainForm="230"
                        :list="[{id:'TE', text: '电话'},{id:'FX', text: '传真'},{id:'EM', text: '邮件'}]"
                        ></XSelect>
                    </div>
                  </el-form-item>
                </el-col>
                <el-row  style="margin-left:120px;">
                  <el-form-item label-width="0" prop="cneeNumber">
                    <el-input v-model="formD.cneeNumber" v-x-enterindex:mainForm="230" ></el-input>
                  </el-form-item>
                </el-row>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="通知人">
                  <div class="x-slot-label" slot="label">
                    <span class="txt">通知人</span>
                    <el-input v-model="formD.notifierType"
                              :disabled="true"
                              aria-placeholder="通讯方式"></el-input>
                  </div>
                  <el-input v-model="formD.notifierCode" v-x-enterindex:mainForm="240"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="通知人名称">
                  <el-input v-model="formD.notifierName" v-x-enterindex:mainForm="250" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="通知人地址">
                  <el-input v-model="formD.notifierAddr" v-x-enterindex:mainForm="260" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="通知人">
                  <div class="x-slot-label" slot="label">
                    <span class="txt">通知人</span>
                    <XSelect
                      v-model="formD.notifierContactType"
                      v-x-enterindex:mainForm="270"
                      :list="[{id:'TE', text: '电话'},{id:'FX', text: '传真'},{id:'EM', text: '邮件'}]"
                      ></XSelect>
                  </div>
                  <el-input v-model="formD.notifierNumber" v-x-enterindex:mainForm="280" ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="通知人国家代码">
                  <el-input v-model="formD.notifierCountry" v-x-enterindex:mainForm="290"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收货人国家代码" prop="cneeCountry">
                  <el-input v-model="formD.cneeCountry" v-x-enterindex:mainForm="300" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="是否危险品">
                  <!--<el-input v-model="formD.undgFlag" v-x-enterindex:mainForm="10"></el-input>-->
                  <!--
                  <XAutocomplete
                      v-model="formD.undgFlag"
                      :list="[{id:'0', text: '否'},{id:'1', text: '是'}]"
                      v-x-enterindex:mainForm="10"></XAutocomplete>
                  -->
                  <XSelect
                      v-model="formD.undgFlag" v-x-enterindex:mainForm="310"
                      :list="[{value: '0', label: '否'}, {value: '1', label: '是'}]"
                      valueKey = 'value'
                      labelKey = 'label'
                  ></XSelect>
                  <!--
                  <el-select v-x-enterindex:mainForm="310" v-model="formD.undgFlag">
                    <el-option value="0" label="否"></el-option>
                    <el-option value="1" label="是"></el-option>
                  </el-select>
                  -->
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="危品联系人姓名">
                  <el-input v-x-enterindex:mainForm="320" v-model="formD.undgContactName" ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="危品联系人电话">
                  <el-input v-x-enterindex:mainForm="330" v-model="formD.undgContactTel" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="发货人AEO编码">
                  <el-input v-x-enterindex:mainForm="340" v-model="formD.cnorAeo" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收货人AEO编码">
                  <el-input v-x-enterindex:mainForm="350" v-model="formD.cneeAeo" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="是否提前申报">
                  <!--
                  <el-input v-model="formD.advDeclare" v-x-enterindex:mainForm="10"></el-input>
                  -->
                  <!--
                  <el-select v-model="formD.advDeclare">
                    <el-option value="0" label="否"></el-option>
                    <el-option value="1" label="是"></el-option>
                  </el-select>
                  -->
                  <XSelect
                      v-model="formD.advDeclare" v-x-enterindex:mainForm="360"
                      :list="[{value: '0', label: '否'}, {value: '1', label: '是'}]"
                      valueKey = 'value'
                      labelKey = 'label'
                  ></XSelect>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24" class="pg-btn-box">
                <el-button type="primary" size="mini" icon="el-icon-d-arrow-right"
                          @click="paneOtherInfo = !paneOtherInfo"></el-button>
              </el-col>
            </el-row>
            <el-row v-if="paneOtherInfo || isReadonly">
              <el-col :span="24">
                <div class="x-card-form lad-alt-box">
                  <div class="x-card-form__header">
                    <span class="tit">箱信息检索</span>
                    <el-form-item style="display: inline-block; margin-left:-100px;">
                      <el-checkbox v-model="selfPayPortFeeText">自建港建安保费</el-checkbox>
                    </el-form-item>
                  </div>
                </div>
              </el-col>
              <el-col :span="6">
                <el-form-item label="运输条款">
                  <!--
                  <el-input v-model="formD.transportClause" v-x-enterindex:mainForm="700"></el-input>
                  -->
                  <el-select v-model="formD.transportClause">
                    <el-option value="11" label="CY-CY"></el-option>
                    <el-option value="10" label="CY-FOR"></el-option>
                    <el-option value="27" label="DOOR TO DOOR"></el-option>
                    <el-option value="30" label="PIER TO PIER"></el-option>
                    <el-option value="28" label="DOOR TO PIER"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="运费支付方式">
                  <!--
                  <el-input v-model="formD.payWays" v-x-enterindex:mainForm="710"></el-input>
                  -->
                  <el-select v-model="formD.payWays">
                    <el-option value="CC" label="到付"></el-option>
                    <el-option value="PP" label="预付"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="转关目的地">
                  <!--
                  <el-input v-model="formD.transferDest" v-x-enterindex:mainForm="720"></el-input>
                  -->
                  <el-select v-model="formD.transferDest" filterable>
                    <el-option v-for="item in selectArrAggr.transferDest"
                              :key="item.value"
                              :value="item.value">
                              {{item.value}}&nbsp;&nbsp;{{item.label}}
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="货物通关状态">
                  <!--
                  <el-input v-model="formD.decStatus" v-x-enterindex:mainForm="{index: 730, next: 10}"></el-input>
                  -->
                  <el-select v-model="formD.decStatus">
                    <el-option value="001" label="进出口货物"></el-option>
                    <el-option value="002" label="国际转运货物"></el-option>
                    <el-option value="004" label="空箱"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-form>
      </x-enterindex-group>
      <ContainerInfo ref="contInfo"></ContainerInfo>

      <GoodsInfo @kg-event="changeKG" ref="goodInfo"></GoodsInfo>
      <!--
      <div class="text-center">
        <el-checkbox>保存收发货人信息</el-checkbox>
      </div>
      -->
      <!--弹出窗口-->
      <DialogDischargePort :visible.sync="visibleDialogDischargePort"></DialogDischargePort>
      <DialogTrafName @child-event="shipSearch" :visible.sync="visibleDialogTrafName"></DialogTrafName>
    </div>
  </the-page>
</template>
<script>
import XEnterindex from '@/directives/x-enterindex'
import DialogDischargePort from './components/DialogDischargePort'
import DialogTrafName from './components/DialogTrafName'
import ContainerInfo from './ContainerInfo'
import GoodsInfo from './GoodsInfo'
import * as api from '@/api/entry/ladingShip'
import { getDataSource } from '@/api/redis'
import { GetQueryString } from '@/utils'

export default {
  name: 'LadingShipEdit',
  components: {
    DialogTrafName,
    DialogDischargePort,
    ContainerInfo,
    GoodsInfo,
  },
  directives: {
    XEnterindex,
  },
  data () {
    const ruleRequired = { required: true, message: '必填选项', trigger: 'blur' }
    const ruleLength = { min: 18, max: 18, message: '请输入18位USCI码', trigger: 'blur' }
    return {
      visibleDialogDischargePort: false,
      visibleDialogTrafName: false,
      tabActive: 'container',
      paneOtherInfo: false,
      loading: false,
      handleType: 'add', // add, edit
      formD: {
        f001: '',
        container: '', // 集装箱号
        location: '', // 码头

        shipName: '', // 船名
        voyageNum: '', // 航次
        imo: '', // IMO
        wharfCode: '', // 码头代码
        boxOwner: '', // 船公司
        dischargePort: '', // 卸货港
        clearanceDate: '', // 截关期
        remark: '', // 备注

        bookingNo: '', // 订舱单号
        declType: '', // 通关方式
        turnNo: '', // 转关单号
        tradeMode: '', // 贸易方式
        goodsQty: '', // 货物总件数
        wrapType: '', // 包装总类
        grossWet: '', // 货物总毛重
        mainGName: '', // 主要商品名称

        cnorType: '', // 发货人类型
        cnorCode: '', // 发货人编码
        cnorName: '', // 发货人名称
        consignorAddr: '', // 发货人地址
        cnorContactType: '', // 发货人通讯方式
        cnorNumber: '', // 发货人号码

        cneeType: '', // 收货人类型
        cneeCode: '', // 收货人编码
        cneeName: '', // 收货人名称
        cneeAddr: '', // 收货人地址
        cneeContactType: '', // 收货人通讯方式
        cneeNumber: '', // 收货人号码

        notifierType: '', // 通知人类型
        notifierCode: '', // 通知人编码
        notifierName: '', // 通知人名称
        notifierAddr: '', // 通知人地址
        notifierContactType: '', // 通知人通讯方式
        notifierNumber: '', // 通知人号码

        notifierCountry: '', // 通知人国家代码
        cneeCountry: '', // 收货人国家代码
        undgFlag: '', // 是否危险品
        undgContactName: '', // 危品联系人姓名
        undgContactTel: '', // 危品联系人电话
        cnorAeo: '', // 发货人AEO编码
        cneeAeo: '', // 收货人AEQ编码
        advDeclare: '', // 是否提前申报

        selfPayPortFee: '', // 自交港建安保费
        transportClause: '', // 运输条款
        payWays: '', // 运费支付方式
        transferDest: '', // 转关目的地
        decStatus: '', // 货物通关状态
      },
      formR: {
        // 船名
        shipName: [ruleRequired],
        voyageNum: [ruleRequired],
        imo: [ruleRequired],
        wharfCode: [ruleRequired],
        boxOwner: [ruleRequired],
        dischargePort: [ruleRequired],
        bookingNo: [ruleRequired],
        declType: [ruleRequired],
        tradeMode: [ruleRequired],
        goodsQty: [ruleRequired],
        wrapType: [ruleRequired],
        grossWet: [ruleRequired],
        mainGName: [ruleRequired],
        cnorName: [ruleRequired],
        consignorAddr: [ruleRequired],
        cnorNumber: [ruleRequired],
        cneeName: [ruleRequired],
        cneeAddr: [ruleRequired],
        cneeNumber: [ruleRequired],
        cneeCountry: [ruleRequired],
        cnorCode: [ruleRequired, ruleLength],
        cneeCode: [ruleRequired],
      },
      cqFormData: {}, // 船期查询
      selectArrAggr: { // 下拉组合
        declType: [
          {
            label: '清关',
            value: 'Q',
          },
          {
            label: '监管仓',
            value: 'J',
          },
          {
            label: '水路转关',
            value: 'Z',
          },
          {
            label: '陆路转关',
            value: 'L',
          }
        ],
        tradeMode: [],
        wrapType: [],
        boxOwner: [],
        transferDest: [
          {
            label: '盐田',
            value: 'CNYTN',
          },
          {
            label: '深圳',
            value: 'CNSNZ',
          },
          {
            label: '蛇口',
            value: 'CNSHK',
          },
        ],
        dischargePort: []
      },
      filtArr: [],
      tradeModetradeText: '',
      wrapTypeText: '',
      selfPayPortFeeText: false
    }
  },
  computed: {
    isReadonly () {
      return this.handleType === 'look'
    },
    sasShipInfo () {
      return {
        shipName: this.formD.shipName,
        voyageNum: this.formD.voyageNum,
        imo: this.formD.imo,
        wharfCode: this.formD.wharfCode,
        boxOwner: this.formD.boxOwner,
        dischargePort: this.formD.dischargePort,
        clearanceDate: this.formD.clearanceDate,
        remark: this.formD.remark
      }
    },
  },
  watch: {
    selfPayPortFeeText (val) {
      this.formD.selfPayPortFee = val ? '1' : '0'
    },
    'formD.location' (val) {
      if (val.length !== '') {
        if (this.formD.container) {
          this.getShipInformation()
        } else {
          this.$message.error('请先输入集装箱号')
          this.formD.location = ''
        }
      }
    },
    'formD.tradeMode' (val) {
      // for (let i = 0; i < this.selectArrAggr.tradeMode.length; i++) {
      //   if (val === this.selectArrAggr.tradeMode[i].id) {
      //     this.tradeModetradeText = this.selectArrAggr.tradeMode[i].text
      //   }
      // }
      this.tradeModetradeText = this.cathText(val, 'tradeMode')
    },
    'formD.wrapType' (val) {
      this.wrapTypeText = this.cathText(val, 'wrapType')
    },
    handleType (val) {
      if (val === 'look' || val === 'edit') {
        this.querySasLading()
      }
    }
  },
  methods: {
    cathText (val, str) {
      for (let i = 0; i < this.selectArrAggr[str].length; i++) {
        if (val === this.selectArrAggr[str][i].id) {
          return this.selectArrAggr[str][i].text
        }
      }
    },
    showDialog (dialogName, next) {
      this[dialogName] = true
    },
    getShipInformation () {
      api.getShipInformation({
        container: this.formD.container,
        location: this.formD.location
      }).then(res => {
        console.log('ship', res)
        if (this.handleType === 'add') {
          this.fillInformation(res.data)
        } else if (this.handleType === 'edit') {
          if (this.formD.shipName === res.data.shipName && this.formD.voyageNum === res.data.journeyID && this.formD.imo === res.data.IMO) {
            this.$refs.contInfo.tableD.push({
              containerId: res.data.container,
              containerSize: res.data.characteristicCode,
              lclFlag: '5',
              lclCount: '0',
              sealNumber: 'M/' + res.data.sealID,
            })
          }
        }
      })
    },
    fillInformation (data) {
      // 返填船信息
      this.formD.shipName = data.shipName
      this.formD.voyageNum = data.journeyID
      this.formD.imo = data.IMO
      this.formD.wharfCode = data.port
      this.formD.boxOwner = data.carrierID
      this.formD.dischargePort = data.unloadingLocationId
      this.$refs.contInfo.tableD[0] = {
        containerId: data.container,
        containerSize: data.characteristicCode,
        lclFlag: '5',
        lclCount: '0',
        sealNumber: 'M/' + data.sealID,
      }
      this.$refs.contInfo.tableD = [...this.$refs.contInfo.tableD]
      this.$refs.goodInfo.contID = data.container
      this.$refs.goodInfo.tableD[0].containerNo = data.container
      this.$refs.goodInfo.tableD = [...this.$refs.goodInfo.tableD]
      // console.log(this.formD.unloadingLocationID)
    },
    dataTimeChange () {
      let _this = this
      setTimeout(function () {
        _this.$refs.vcXEnterindexGroup.toIndex(40)
      }, 200)
    },
    seachCQ () {

    },
    remoteMethod (query) {
      if (query !== '') {
        this.filtArr = this.selectArrAggr.dischargePort.filter(item => {
          return item.text.toLowerCase().indexOf(query.toLowerCase()) > -1
        })
        if (this.filtArr.length > 50) {
          this.filtArr = this.filtArr.slice(0, 50)
        }
      }
    },
    shipSearch (val) {
      console.log('v', val)
      this.formD.shipName = val.vesselEn
      this.formD.voyageNum = val.voyageCode
      this.formD.imo = val.imo
      this.formD.wharfCode = val.location
      this.formD.clearanceDate = val.arrivalDate
    },
    fillDefaultData () {
      // 填入默认数据
      this.formD.declType = 'Q'
      // this.formD.tradeMode = '0110'
      // this.formD.wrapType = 'CT'
      this.formD.cnorType = 'USCI'
      this.formD.cnorContactType = 'TE'
      this.formD.cneeType = '9999'
      this.formD.cneeContactType = 'TE'
      this.formD.notifierType = '9999'
      this.formD.notifierContactType = 'TE'
      this.formD.undgFlag = '0'
      this.formD.advDeclare = '0'
      this.formD.selfPayPortFee = '0'
      this.formD.transportClause = '10'
      this.formD.payWays = 'CC'

      this.formD.cnorCode = '91440000617653845D'
      this.formD.cnorName = '广东新宝电器股份有限公司'
      this.formD.consignorAddr = '佛山顺德'
      this.formD.cnorNumber = '0757-25330250'

      this.formD.cneeCode = '39314640-000-01-18-8'
      this.formD.cneeName = 'Good Cheer LLC'
      this.formD.cneeAddr = '香港九龍尖沙咀漆咸道南17-19號11樓'
      this.formD.cneeNumber = '852-23978533'

      this.formD.cneeCountry = 'HK'
      // this.tradeModetradeText = '一般贸易'
      // this.wrapTypeText = '纸板箱'
    },
    handleSave () {
      this.$refs.vcForm.validate((valid) => {
        console.log(valid)
        if (valid) {
          let contArr = this.$refs.contInfo.sasLadingContainers
          let goodArr = this.$refs.goodInfo.sasLadingGoods
          if (contArr.length === 0) {
            this.$message.error('必须包含一个以上集装箱信息')
            return
          }
          if (goodArr.length === 0) {
            this.$message.error('请完善货物信息')
            return
          }
          let objData = {
            sasLadingContainers: contArr,
            sasLadingGoods: goodArr,
            sasLadingInfo: this.formD,
            sasShipInfo: this.sasShipInfo
          }
          if (this.handleType === 'add') {
            this.loading = true
            api.addSasLading(objData).then(res => {
              // console.log('666', res)
              // this.$message({
              //   message: '删除成功',
              //   type: 'success'
              // })
              this.$message({
                message: '新增成功',
                type: 'success'
              })
              this.$router.replace({
                path: '/entry/LadingShipEdit',
                query: {
                  ...this.$route.query,
                  seqNo: res.data.seqNo,
                  handleType: 'edit'
                },
              })
              this.handleType = 'edit'
              this.loading = false
            })
          } else if (this.handleType === 'edit') {
            this.loading = true
            api.updateSasLading(objData).then(res => {
              this.loading = false
              this.$message({
                message: '保存成功',
                type: 'success'
              })
            })
          }
        } else {
          let _this = this
          var timer = setTimeout(function () {
            _this.$refs.vcForm.clearValidate()
            clearTimeout(timer)
          }, 3000)
        }
      })
    },
    changeKG (str, val) {
      this.formD[str] = val === 0 ? '' : val
    },
    querySasLading () {
      api.querySasLading({ seqNo: GetQueryString('seqNo') }).then(res => {
        console.log('info', res)
        for (let key in res.data.sasLadingInfo) {
          this.formD[key] = res.data.sasLadingInfo[key]
        }
        for (let key in res.data.sasShipInfo) {
          if (key === 'oid') {
            continue
          }
          this.formD[key] = res.data.sasShipInfo[key]
        }
        this.$refs.contInfo.tableD = [...res.data.sasLadingContainers]
        this.$refs.goodInfo.tableD = [...res.data.sasLadingGoods]
        console.log(this.formD)
      })
    },
    handleBack () {
      this.$router.push({
        path: '/entryLadingShipList',
      })
    },
  },
  created () {
    getDataSource('codCusTrade,codCusPackingtype,ytgManifestPackingTypeCode,ytgPortExportCode').then(res => {
      // console.log('1111', res) codCusPackingtype
      this.selectArrAggr.tradeMode = res.data.codCusTrade
      this.selectArrAggr.wrapType = res.data.ytgManifestPackingTypeCode
      this.$refs.goodInfo.wrapType = res.data.ytgManifestPackingTypeCode
      this.selectArrAggr.dischargePort = res.data.ytgPortExportCode
      this.filtArr = this.selectArrAggr.dischargePort.slice(0, 50)
      this.handleType = GetQueryString('handleType')
      if (this.handleType === 'add') {
        this.fillDefaultData()
      }
    })
    api.queryShipCompany().then(res => {
      // console.log('queryShipCompany', res)
      this.selectArrAggr.boxOwner = res.data
    })
  }
}
</script>
<style lang="scss">
.ie-service-box {
  max-width: 1200px;
  margin: 20px auto;
}
.x-card-form.lad-alt-box {
  border: none;
  margin-bottom: 0;
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
}
</style>
