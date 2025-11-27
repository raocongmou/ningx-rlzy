<template>
  <div class="el-card is-always-shadow admin-box apply-payment">
    <el-form
      style="margin-right: 40px"
      :model="formData"
      label-width="110px"
      label-position="right"
      :rules="formRules"
      ref="formData"
      @validate="handleValidate"
    >
      <div class="page-btn-box">
        <el-button size="small" @click="back()">返回</el-button>
        <el-button
          v-show="
            contrType == 'add' || contrType == 'edit' || contrType == 'copy'
          "
          type="primary"
          size="small"
          @click="submitFormData"
          >保存</el-button
        >
      </div>

      <p class="title">
        <span>付款委托</span>
      </p>
      <div class="infor-box" style="margin-bottom: 20px">
        <el-row class="tem">
          <el-col :span="12">
            <el-form-item prop="createBy" label="创建人">
              <el-input
                v-model="formData.createBy"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="createTime" label="创建时间">
              <el-input
                v-model="formData.createTime"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="tem">
          <el-col :span="12">
            <el-form-item prop="description" label="说明">
              <el-input
                v-model="formData.description"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="docEntry" label="单据号">
              <el-input
                v-model="formData.docEntry"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="tem">
          <el-col :span="12" >
            <el-form-item prop="docNo" label="单据号">
              <el-input
                v-model="formData.docNo"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="docTitle" label="单据题头">
              <el-input
                v-model="formData.docTitle"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row class="tem">
          <el-col :span="12">
            <el-form-item prop="postType" label="岗位类型">
              <el-input
                :value="formData.postType"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="remark" label="备注">
              <el-input
                v-model="formData.remark"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row class="tem">
          <el-col :span="12">
            <el-form-item prop="salaryType" label="薪酬类型">
              <el-input
                :value="formData.salaryType"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="updateBy" label="更新人">
              <el-input
                v-model="formData.updateBy"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row class="tem">
          <el-col :span="12">
            <el-form-item prop="updateTime" label="更新时间">
              <el-input
                :value="formData.updateTime"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="userId" label="用户">
              <el-input
                v-model="formData.userId"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>


        <el-row class="tem">
          <div class="table-box detailForm" style="margin-top: 0px">
            <el-table
              :data="formData.items"
              highlight-current-row
              :show-header="true"
              style="width: 100%"
              ref="detailForm"
              @current-change="currentChange"
            >
              <el-table-column label="付款明细" align="center">
                <template slot="header">
                  <div class="header-div">
                    <span class="text">
                      付款明细
                      <!--  <span class="btn" @click="dialog = true">批量粘贴</span> -->
                      <span class="btn add" @click="addDetail">新增</span>
                      <span class="btn" @click="copyDetail">复制</span>
                      <span class="btn" @click="deleteDetail">删除</span>
                      <span class="btn" @click="clearDetail">清空</span>
                    </span>
                  </div>
                </template>
                <el-table-column
                  v-for="col in detailData.columns"
                  :prop="col.prop"
                  :type="col.type"
                  :label="col.label"
                  :width="col.width"
                  :align="col.align ? col.align : 'center'"
                  :minWidth="col.minWidth || ''"
                  :formatter="col.formatter"
                  :key="col.prop"
                  :disabled="true"
                  class="required"
                />
              </el-table-column>
            </el-table>
            <!--</el-form>-->
          </div>
        </el-row>
        <el-row class="tem">
          <div class="form-wrap" style="margin-top: 0px">
            <div class="title">
              <span
                >附件（注意：上传文件大小不能超过50M，数量不能超过1个）</span
              >
              <el-button type="primary" size="small" @click="handleFileAdd()"
                >增加一行</el-button
              >
            </div>
            <el-table
              :data="formData.fileItems"
              border
              size="small"
              max-height="400px"
            >
              <el-table-column
                type="index"
                label="序号"
                align="center"
                width="100px"
              ></el-table-column>
              <el-table-column
                v-for="col in fileColumns"
                :key="col.prop"
                v-bind="col"
              ></el-table-column>
              <el-table-column label="操作" align="center" width="250px">
                <template slot-scope="scope">
                  <el-upload
                    action="/api/tscp-erp/file/upload/"
                    :show-file-list="false"
                    :limit="9999"
                    :before-upload="beforeFileUpload"
                    :on-success="
                      function (res, file) {
                        return uploadSuccess(res, file, scope.$index);
                      }
                    "
                  >
                    <el-button slot="trigger" size="small" type="primary"
                      >上传</el-button
                    >
                    <el-button
                      style="margin-left: 10px"
                      size="small"
                      type="info"
                      @click="fileDown(scope.$index)"
                      >下载</el-button
                    >
                    <el-button
                      style="margin-left: 10px"
                      size="small"
                      type="danger"
                      @click="fileDel(scope.$index)"
                      >删除</el-button
                    >
                  </el-upload>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-row>
        <!-- 从表 -->
        <el-row class="tem">
          <el-col :span="12">
            <el-form-item label="流水号111：">
              <el-input v-model="formData.docNum" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="制单日期：">
              <el-input v-model="formData.billDate" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="tem">
          <el-col :span="12">
            <el-form-item label="委托方：">
              <el-input v-model="formData.coName" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="受理日期：">
              <el-input
                v-model="formData.receiptDate"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="tem">
          <el-col :span="24" style="height: auto">
            <el-form-item prop="remark" label="备注：">
              <el-input
                :disabled="contrType == 'look'"
                v-model="formData.remark"
                type="textarea"
                :rows="2"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="tem">
          <el-col :span="24">
            <div>说明：（红色字体）打*为必填项。</div>
          </el-col>
        </el-row>
      </div>
    </el-form>

    <el-dialog
      title="确认离开"
      :visible.sync="backVisible"
      :close-on-click-modal="false"
    >
      <div style="text-align: center">
        <i
          class="el-icon-warning"
          style="font-size: 100px; color: red; margin-bottom: 10px"
        ></i>
        <div>单据概要暂未提交数据，是否确认返回？</div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="back('back')" size="small">离 开</el-button>
        <el-button type="primary" @click="backVisible = false" size="small"
          >我再想想</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
// import * as api from '@/api/payment.js'
// import * as commApi from '@/api/table3x.js'
import detailData from "./payDetailData.js";
import { mapGetters } from "vuex";
import { moneyFormat, dateFormat, procFlagFormat } from "@/utils";

export default {
  name: "applyPayment",
  components: {
    // DivEdit
  },
  props: {
    pkId: String | Number,
    contrType: String,
  },
  data() {
    return {
      dialog: false,
      detailData: detailData(this),
      baseDetail: {
        acctCode: "", // 分类
        dueSum: 0, // 付款金额
        bankName: "", // 开户银行
        accountNo: "", // 账号
        payItem: "", // 付款项目
        invoicNo: "", // 发票号
        vendorName: "", // 工厂名称
        payMode: "",
      },
      formData: {
        // // accountSetCode: '',
        // // pkId: null,
        // // docNum: '', // 流水号
        // // payNo: '', // 付款单号
        // // billDate: '', // 录入日期
        // // dueAmount: 0, // 金额
        // // serialCode: '', // 流水号
        // // coName: '', // 委托方
        // // employeeName: '', // 业务员
        // // procFlag: 'D', // 状态
        // // procDate: null,
        // // approvalState: 'D', // 审批状态
        // // rcvCoName: '', // 付款单位
        // // companyNo: '', // 付款单位代码
        // // bankName: '', // 开户行
        // // accountNo: '', // 账号
        // // payType: '一般付款', // 付款方式
        // // payMode: '电汇',
        // // currencyCode: 'RMB', // 币别
        // // exchRate: '1', // 汇率
        // // taxNo: '', // 税号
        // // reltvContrNo: '', // 相关单据号
        // // state: '', // 省
        // // city: '', // 市
        // // remark: '', // 备注
        // // acceptDate: null,
        // // items: [
        // //   {
        // //     pkId: null,
        // //     fpkId: null,
        // //     acctCode: '', // 分类
        // //     dueSum: 0, // 付款金额
        // //     bankName: '', // 开户银行
        // //     accountNo: '', // 账号
        // //     payItem: '', // 付款项目
        // //     invoicNo: '', // 发票号
        // //     remark: '',
        // //     vendorName: '', // 工厂名称
        // //     payMode: '',
        // //   }
        // ],
        // fileItems: []

        createBy: "string",
        createTime: "2021-07-26T05:58:28.813Z",
        description: "string", //说明
        docEntry: "string", //
        docNo: "string", //
        docTitle: "工资标准", //单据题头
        fromDate: "string",
        items: [
          {
            docEntry: "string", //单据号
            grade: "一级", //职级
            id: "string",
            post: "备用字段", //岗位
            remark: "string", //系数
            salary: 0, //薪水
            salaryDescription: "string", //说明
            salaryLevel: 1, //薪等
            salaryScale: "A", //薪档
            scaleDifference: 0, //档差
            serialNo: 0, ///行号
          },
        ],
        oid: "string",
        postType: "string", //岗位类型
        remark: "string", //备注
        salaryType: "string", //薪酬类型
        toDate: "string",
        updateBy: "string",
        updateTime: "2021-07-26T05:58:28.813Z",
        userId: "string",
      },


      table: [],
      columns: [
        {
          align: "center",
          label: "付款项目",
          prop: "payItem",
        },
        {
          label: "金额",
          prop: "dueSum",
          formatter: (row, column, cellVaule, index) => {
            return moneyFormat(cellVaule);
          },
          align: "right",
          headerAlign: "center",
        },
        {
          align: "center",
          label: "发票号",
          prop: "invoicNo",
        },
      ],
      fileColumns: [
        {
          align: "center",
          label: "文件名称",
          prop: "fileName",
          width: "500px",
        },
        {
          align: "center",
          label: "提交人",
          prop: "userName",
        },
        {
          align: "center",
          label: "提交日期",
          prop: "issueDate",
        },
      ],
      dialogVisible: false,
      viewIndex: null,
      vendorByNames: [],
      vendorByNameLoading: false,
      selectData: {
        type: Object,
        default: () => ({
          currencyCodeList: { type: Array, default: () => [] }, // 币别
          payModeList: { type: Array, default: () => [] }, // 付款类型
          costFeeList: { type: Array, default: () => [] }, // 付款项目
        }),
      },
      backVisible: false,
      count: 0,
      formRules: {
        // 字段校验
        // companyNo: [{ required: true, message: '请输入付款单位', trigger: 'change' }, { max: 255, message: '最大输入长度为255字符', trigger: 'blur' }],
        // payMode: [{ required: true, message: '请输入付款方式', trigger: 'change' }, { max: 30, message: '最大输入长度为30字符', trigger: 'blur' }],
        // bankName: [{ required: true, message: '请输入开户行', trigger: 'change' }, { max: 255, message: '最大输入长度为255字符', trigger: 'blur' }],
        // accountNo: [{ required: true, message: '请输入开户行账号', trigger: 'change' }, { max: 50, message: '最大输入长度为50字符', trigger: 'blur' }],
        currencyCode: [
          { required: true, message: "请输入币种", trigger: "change" },
          { max: 3, message: "最大输入长度为3字符", trigger: "blur" },
        ],
        exchRate: [
          { required: true, message: "请输入汇率", trigger: "change" },
        ],
      },
      detailFormRules: {
        payItem: [
          {
            validator: this.validateCommon,
            required: true,
            message: "请输入付款项目",
            trigger: "blur",
          },
          { max: 30, message: "付款项目最大输入长度为30字符", trigger: "blur" },
        ],
        // invoicNo: [{ validator: this.validateCommon, required: true, message: '请输入发票号码', trigger: 'blur' }, { max: 50, message: '发票号码最大输入长度为30字符', trigger: 'blur' }],
      },
    };
  },
  computed: {
    ...mapGetters(["userInfo", "accountSetCode", "consNo", "consName"]),
  },
  created() {
    console.log("userInfo", this.userInfo);
    this.formData.accountSetCode = this.accountSetCode;
    this.formData.coName = this.consName;
    this.formData.serialCode = this.consNo;
    this.formData.userId = this.userInfo.userId;
    this.formData.userName = this.userInfo.realName;
    this.formData.billDate = dateFormat(new Date(), "yyyy-MM-dd");
    // this.getSelectData()
    if (!this.pkId) {
      // this.getDocNumByUserId(this.consNo)
    }
    console.log("id", this.pkId);
    if (this.pkId) {
      this.getPaymentById(this.pkId);
    }
  },
  watch: {
    id(val) {
      console.log("id", this.pkId);
    },
    formData: {
      handler(val) {
        this.count++;
      },
      deep: true,
    },
  },
  methods: {
    back(val) {
      if (val) {
        this.$emit("back");
        return;
      }
      if (this.formData.pkId && this.count > 2) {
        this.backVisible = true;
      } else if (!this.formData.pkId && this.count > 1) {
        this.backVisible = true;
      } else {
        this.$emit("back");
      }
    },
    // async getPaymentById (id) {
    //   const res = await api.getPaymentById({ id })
    //   this.formData = res.data
    //   if (this.contrType === 'copy') {
    //     this.formData.pkId = null
    //     this.formData.userId = this.userInfo.userId
    //     this.formData.userName = this.userInfo.realName
    //     this.formData.billDate = dateFormat(new Date(), 'yyyy-MM-dd')
    //     this.formData.procFlag = 'D'
    //     this.formData.procDate = null
    //     this.formData.acceptDate = null
    //     this.getDocNumByUserId(this.consNo)
    //   }
    //   // if (res.data.companyNo || res.data.rcvCoName) this.findVendorByName(res.data.rcvCoName)
    // },
    // async getDocNumByUserId (consNo) {
    //   const res = await api.getDocNumByUserId({ consNo })
    //   this.formData.docNum = res.data.docNum
    // },
    // async getSelectData () {
    //   const results = await Promise.all([
    //     commApi.findCurrencyCode(),
    //     commApi.findTable3xByRef({ refObj: 'PayMode' }),
    //     commApi.findTable3xByRef({ refObj: 'CostFee' })])
    //   this.selectData = {
    //     currencyCodeList: results[0].data,
    //     payModeList: results[1].data,
    //     costFeeList: results[2].data
    //   }
    // },
    submitFormData() {
      this.$refs.formData.validate((valid) => {
        if (valid && this.validateForm() && this.validateDetail()) {
          console.log(this.formData);
          this.savePayment(this.formData);
        }
      });
    },
    // async savePayment (params) {
    //   await api[params.pkId ? 'updatePayment' : 'insertPayment'](params)
    //   this.$message.success('操作成功')
    //   this.$emit('back')
    // },
    // async findVendorByName (coName) {
    //   if (!coName) {
    //     this.vendorByNames = []
    //     return
    //   }
    //   this.vendorByNameLoading = true
    //   const res = await commApi.findVendorByName({ coName: coName })
    //   if (res.data && res.data.length) this.vendorByNames = res.data
    //   this.vendorByNameLoading = false
    // },
    changeVendor(val) {
      const item = this.vendorByNames.find((item) => item.coNamec === val);
      this.formData.companyNo = item.vendorNo;
      this.formData.bankName = item.bankName;
      this.formData.accountNo = item.accountNo;
      this.formData.taxNo = item.taxNo;
      this.formData.state = item.statee;
      this.formData.city = item.citye;
    },
    newVendor(e) {
      if (e.target.value !== "") {
        this.formData.rcvCoName = e.target.value;
        this.formData.companyNo = "";
      }
    },
    handleValidate() {
      // 自动清除上次遗留校验信息
      let Timer = setTimeout(() => {
        this.$refs.formData &&
          this.$refs.formData.clearValidate &&
          this.$refs.formData.clearValidate();
        clearTimeout(Timer);
      }, 3000);
    },
    handleValidate1() {
      // 自动清除上次遗留校验信息
      let Timer = setTimeout(() => {
        this.$refs.items &&
          this.$refs.items.clearValidate &&
          this.$refs.items.clearValidate();
        clearTimeout(Timer);
      }, 3000);
    },
    addDetail() {
      if (!(this.contrType === "look")) {
        if (!this.formData.items) {
          this.formData.items = [];
        }
        if (this.validateDetail()) {
          let newDetail = Object.assign({}, this.baseDetail);
          this.formData.items.push(newDetail);
        }
      }
    },
    clearDetail() {
      // 清空表格
      if (!(this.contrType === "look")) {
        this.formData.items = [];
        this.formData.dueAmount = 0;
      }
    },
    deleteDetail() {
      // 删除明细
      if (!(this.contrType === "look")) {
        if (
          !this.currentRowKey ||
          Object.keys(this.currentRowKey).length === 0
        ) {
          this.$message.info("请选择要删除的明细");
        } else {
          this.formData.items.splice(
            this.formData.items.indexOf(this.currentRowKey),
            1
          );
        }
        this.computeTotal();
      }
    },
    // 帮我写一个快排序
    sortChange({ column, prop, order }) {
      // 排序
      if (!(this.contrType === "look")) {
        
        this.formData.items = this.sortByProp(this.formData.items, prop, order);
        this.computeTotal();
        
      }
    }
    copyDetail() {
      // 复制
      if (!(this.contrType === "look")) {
        if (
          !this.currentRowKey ||
          Object.keys(this.currentRowKey).length === 0
        ) {
          this.$message.info("请选择要复制的明细");
        } else {
          if (this.validateDetail()) {
            this.formData.items.push(Object.assign({}, this.currentRowKey));
          }
        }
      }
    },
    validateCommon(rule, value, callback) {
      if (!value || value === "") {
        callback(new Error(rule.message || "错误"));
      }
      callback();
    },
    validateForm() {
      // 如果有附件,不检查
      if (this.formData.fileItems.length > 0) {
        return true;
      }
      if (!this.formData.companyNo || this.formData.companyNo === "") {
        this.$message.error("请输入付款单位");
        return false;
      }
      if (!this.formData.payMode || this.formData.payMode === "") {
        this.$message.error("请输入付款方式");
        return false;
      }
      if (!this.formData.bankName || this.formData.bankName === "") {
        this.$message.error("请输入开户行");
        return false;
      }
      if (!this.formData.accountNo || this.formData.accountNo === "") {
        this.$message.error("请输入开户行账号");
        return false;
      }
      return true;
    },
    validateDetail() {
      if (this.formData.items && this.formData.items.length > 0) {
        for (let item of this.formData.items) {
          let ruleKeys = Object.keys(this.detailFormRules);
          for (let fielditem of ruleKeys) {
            if (!item[fielditem] || item[fielditem] === "") {
              this.$message.error(this.detailFormRules[fielditem][0].message);
              return false;
            }
          }
        }
      }
      return true;
    },
    currentChange(currentRow, oldCurrentRow) {
      this.currentRowKey = currentRow;
    },
    computeTotal() {
      if (this.formData.items.length === 0) this.formData.dueAmount = 0;
      else {
        let amount = this.formData.items
          .map((item) => item.dueSum)
          .reduce((total = 0, num) => {
            return total + Number(num);
          });
        this.formData.dueAmount = amount;
      }
    },
    fileDel(row) {
      console.log(row);
      this.$confirm("是否删除附件？")
        .then((_) => {
          this.formData.fileItems.splice(row, 1);
        })
        .catch((_) => {});
    },
    fileDown(row) {
      let uuid = this.formData.fileItems[row].fileId;
      console.log("下载文件", uuid);
      if (uuid !== "") {
        window.location.href = "/api/tscp-erp/file/down/" + uuid;
      }
    },
    async importPayBillInfo(fileUuid) {
      const res = await api.importPayBillInfo({ fileUuid });
      this.formData.items = [];

      for (let item of res.data) {
        let newDetail = Object.assign({}, this.baseDetail);
        newDetail.vendorName = item.vendorName;
        newDetail.payMode = item.payMode;
        newDetail.bankName = item.bankName;
        newDetail.accountNo = item.accountNo;
        newDetail.payItem = item.payItem;
        newDetail.dueSum = item.dueSum;
        newDetail.invoicNo = item.invoicNo;
        this.formData.items.push(newDetail);
      }
      this.computeTotal();
      console.log(res.data);
    },
    beforeFileUpload(file) {
      const isFileSize = file.size / 1024 / 1024 < 50;
      if (!isFileSize) {
        this.$message.error("上传文件大小不能超过50M!");
        return false;
      }
      return true;
    },
    uploadSuccess(response, file, row) {
      console.log("上传成功", row);
      console.log("上传成功", file);
      this.formData.fileItems[row].fileName = response.data[0].fileName;
      this.formData.fileItems[row].fileId = response.data[0].fileId;
      let uuid = response.data[0].fileId;
      if (uuid !== "") {
        this.importPayBillInfo(uuid);
      }
    },

    handleFileAdd() {
      console.log("新增附件");
      if (this.formData.fileItems === undefined) {
        this.formData.fileItems = [];
      }
      if (this.formData.fileItems.length > 0) {
        this.$message.error("上传文件不能超过一个附件!");
        return;
      }
      console.log("新增附件1");
      let objFile = {};
      objFile.fileName = "";
      objFile.fileId = "";
      objFile.objectNo = "PM09";
      objFile.userId = this.formData.userId;
      objFile.userName = this.formData.userName;
      objFile.issueDate = dateFormat(new Date(), "yyyy-MM-dd");

      this.formData.fileItems.push(objFile);
    },
  },
  filters: {
    dateFormats(val) {
      return dateFormat(val);
    },
    moneyFormats(val) {
      return moneyFormat(val);
    },
    procFlagFormats(val) {
      return procFlagFormat(val);
    },
  },
};
</script>

<style lang="scss">
.apply-payment {
  padding-bottom: 10px;
  .page-btn-box {
    position: absolute;
    top: 25px;
    right: 30px;
  }
  /* // .detailForm thead div.cell:before */
  .el-input--medium .el-input__inner {
    height: 40px;
    line-height: 40px;
  }
  .infor-box .el-row {
    height: auto;
  }
  .infor-box .el-input {
    border: none;
  }
  .el-form-item {
    margin: 0;
    .el-form-item__label {
      line-height: 40px;
      border-right: 1px solid #dcdfe6;
    }
  }
  .el-form-item__error {
    /* // position: relative; */
    position: absolute;
    top: 0;
    left: 15px;
    line-height: 30px;
    z-index: 99999;
  }
  .errormsg {
    color: red;
  }
  .detailForm {
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {
          background-color: #e6e6e6;
          .cell {
            height: 40px;
          }
        }
      }
      tr:nth-child(2) {
        th:nth-child(1) {
          .cell:before {
            content: "*";
            color: #f56c6c;
            margin-right: 4px;
          }
        }
        th:nth-child(10) {
          color: #b4202b;
        }
      }
    }
  }
  input {
    border: none;
  }
  .code_td {
    width: 1%;
    text-align: center;
  }
  .el-table__body tr.current-row * {
    background-color: #efee97;
  }
  thead th:first-child {
    padding: 0;
  }
  .el-table--border td:first-child .cell {
    padding: 0px;
  }
  .el-table {
    td,
    .cell {
      font-size: 12px;
      width: 100%;
      padding: 0px;
      white-space: pre-line;
      .el-input {
        width: 100%;
      }
    }
    th {
      /*color: black;*/
    }
    input {
      width: 100%;
      border: none;
      padding-left: 2px;
    }
    .el-input__suffix {
      transition: unset !important;
    }
  }
}
</style>

<style lang="scss" scoped>
.admin-box {
  /* padding: 20px; */
  .title {
    font-size: 16px;
    span {
      padding-left: 1em;
      vertical-align: middle;
    }
  }
  .infor-box {
    margin-top: 10px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    font-size: 14px;
    .tem {
      /*height: 40px;*/
      // line-height: 40px;
      .el-col {
        border-right: 1px solid #dcdfe6;
        border-bottom: 1px solid #dcdfe6;
        /* padding-left: 10px; */
        height: 40px;
        overflow: hidden;
        input {
          border: none;
        }
      }
      div:last-child {
        border-right: none;
      }
      &:hover {
        background: #ecf5ff;
      }
      &:last-child {
        .el-col {
          border-bottom: none;
        }
      }
    }
    .tem:nth-child(even) {
      background: #fafafa;
    }
    .tem:last-child {
      div {
        // border-bottom: none;
      }
    }
    .text-area {
      height: 60px;
      line-height: 60px;
      div {
        height: 60px;
      }
    }
  }
}

.table-box {
  .header-div {
    width: 100%;
    text-align: center;
    .text {
      color: black;
      padding-left: 10px;
      font-size: 14px;
    }
    .btn {
      float: left;
    }
  }
}
.btn {
  line-height: 22px;
  margin-top: 8px;
  font-weight: normal;
  padding: 0px 8px;
  background: #f1f1f1;
  border: 1px solid #c9c9c9;
  cursor: pointer;
  margin-right: 12px;
  font-size: 12px;
  &:hover {
    background: #d5e1f2;
  }
  &.add {
    background: #0078d7;
    color: white;
    &:hover {
      background: #3c65a4;
    }
  }
}
.table-infom {
  /* margin-top: 20px; */
  font-size: 12px;
  table {
    width: 100%;
    border: 1px solid #c9c9c9;
    th {
      line-height: 32px;
      font-weight: bold;
      text-align: center;
      background: #e6e6e6;
      border-bottom: 1px solid #c9c9c9;
    }
    td {
      border-right: 1px solid #c9c9c9;
      border-bottom: 1px solid #c9c9c9;
      line-height: 28px;
    }
    .men-ber {
      width: 130px;
      text-align: center;
      background: #f3f3f3;
      // .btn {
      //   background-color: #0078d7;
      // }
    }
    .men-cer {
      width: 130px;
      text-align: left;
      padding-left: 5px;
      background: #f3f3f3;
    }
  }
}
.serve-radio-group {
  padding-left: 10px;
  .el-radio {
    margin-right: 15px;
    // margin-bottom: 5px;
    // padding: 2px 0;
    .el-radio__label {
      padding-left: 3px;
      // font-size: 12px;
    }
  }
}
</style>
