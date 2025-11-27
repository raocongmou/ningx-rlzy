<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{infoTitle}}-年终述职</span>
        <div>
          <el-button
            type="primary"
            size="small"
            @click="addAuditMemo"
            :disabled="isConfirmDisabled"
            v-if="infoType === 'Audit'"
          >
            审批
          </el-button>
          <el-button
            type="primary"
            size="small"
            :disabled="isAuditProcss"
            @click="addAuditProcess">
            审批情况
          </el-button>
          <el-button
            type="primary"
            size="small"
            :disabled="applyDisabled"
            v-if="isShowApplyBtn"
            @click="commitApply">
            申请审批
          </el-button>
          <el-button v-if="infoType !== 'View' && infoType !== 'Audit'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="70px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName">
              <el-input disabled v-model="infoForm.employeeName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="年度" prop="year1">
              <el-input v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门" prop="deptName">
              <el-input disabled v-model="infoForm.deptName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="岗位类型" prop="type1">
              <el-select disabled v-model="infoForm.type1">
                <el-option
                  :label="option.text"
                  :value="option.id"
                  v-for="option in localDataSource.type1"
                  :key="option.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-input disabled v-model="infoForm.post" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName + '(%)'" prop="managerAuditPercent">
              <el-input
                :disabled="true"
                v-model="infoForm.managerAuditPercent"
                @change="managerAuditPercentChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName" prop="managerAuditScore">
              <el-input
                :disabled="true"
                v-model="infoForm.managerAuditScore"
                @change="managerAuditScoreChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.directName + '签名'" prop="managerAuditSign">
              <el-tooltip :content="infoForm.managerAuditSign" placement="top" effect="light">
                <el-input disabled v-model="infoForm.managerAuditSign"/>
              </el-tooltip>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="总得分" prop="score">
              <el-input v-model="infoForm.score" :disabled="true"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName + '(%)'" prop="checkerAuditPercent">
              <el-input
                :disabled="true"
                v-model="infoForm.checkerAuditPercent"
                @change="checkerAuditPercentChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName" prop="checkerAuditScore">
              <el-input
                :disabled="true"
                v-model="infoForm.checkerAuditScore"
                @change="checkerAuditScoreChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="this.dynicName + '签名'" prop="checkerAuditSign">
              <el-tooltip :content="infoForm.checkerAuditSign" placement="top" effect="light">
                <el-input disabled v-model="infoForm.checkerAuditSign"/>
              </el-tooltip>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="创建人" prop="createName">
              <el-input disabled v-model="infoForm.createName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建时间" prop="createTime">
              <el-date-picker v-model="infoForm.createTime" ref="createTime" autocomplete disabled
                value-format="yyyy-MM-dd" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="更新时间" prop="updateTime">
              <el-date-picker v-model="infoForm.updateTime" ref="updateTime" autocomplete disabled
                value-format="yyyy-MM-dd" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="更新人" prop="updateName">
              <el-input :maxlength="30" placeholder="请输入更新人" disabled v-model="infoForm.updateName" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="自我述职" prop="content">
              <!-- <div id="content"></div> -->
              <!-- <wang-editor></wang-editor> -->
              <el-input type="textarea" v-model="infoForm.content"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>

          <el-col :span="6">
            <el-form-item label="自评" prop="performance">
              <el-checkbox-group
                v-model="performanceLists"
                size="mini"
                @change="performanceChange"
                :max="1">
                <!-- <el-checkbox v-for="(item,index) in performanceLists" :label="item" :key="index">{{item}}</el-checkbox> -->
                <el-checkbox label="胜任">胜任</el-checkbox>
                <el-checkbox label="基本胜任">基本胜任</el-checkbox>
                <el-checkbox label="不胜任">不胜任</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" placeholder="请选择日期时间" v-model="infoForm.auditDate" type="date"
                disabled>
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col
            :span="6"
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2'
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue'
            : this.infoForm.auditStatus === 'N' ? 'font-color-red'
            : ''"
          >
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus">
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24" class="remark">
            <el-form-item label="备注:">
            <!-- <el-form-item label="备注:" prop="remark"> -->
              <div>
                <p>1.评分标准参照绩效考核《1-1单项评分标准》执行</p>
                <p>2.员工如无直接上级，部门经理评分占100%。</p>
              </div>
              <!-- <el-input v-model="infoForm.remark" /> -->
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-boxes detailForm" style="padding-left: 15px; padding-bottom: 12px; padding-right: 15px; background: #fff">
      <div class="header-div" v-if="optype !== 'View'">
        <span class="text">
          <span class="btn add" @click="addDetail">新增</span>
          <span class="btn" @click="copyDetail">复制</span>
          <span class="btn" @click="deleteDetail">删除</span>
          <span class="btn" @click="clearDetail">清空</span>
        </span>
      </div>
      <el-table 
        :data="infoForm.fileItems" 
        highlight-current-row 
        :show-header="true" 
        ref="fileItems" 
        border
        @current-change="currentChange" 
        size="mini" 
        style="width: 100%;"
      >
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
        <el-table-column  
          label="操作"
          width="200px"
          align="center"
        >
          <template slot-scope="scope">
            <el-upload
              action="/api/tscp-filesystem/file/upload/"
              :show-file-list="false"
              :limit="9999"
              :before-upload="beforeFileUpload"
              :on-success=" function(res,file) { return uploadSuccess(scope.$index, res, file) } ">
              <el-button v-if="optype !== 'View'" slot = "trigger" size="small" type="text">上传</el-button>
              &nbsp;&nbsp;
              <el-button 
                @click.native.prevent="viewFile(scope.$index, infoForm.fileItems)"
                type="text"
                size="small">
                预览
              </el-button>
              <el-button 
                @click.native.prevent="downloadFile(scope.$index, infoForm.fileItems)"
                type="text"
                size="small">
                下载
              </el-button>
            </el-upload>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 在线预览pdf/png/jpg/gif等 -->
    <el-dialog
      title="查阅"
      center
      append-to-body
      destroy-on-close
      top="5vh"
      width="80vw"
      :visible.sync="dialogView"
    >
      <file-view v-if="dialogView" :params="rowData"></file-view>
    </el-dialog>
    <!-- 审批意见 -->
    <div class="el-dialog-div2">
      <el-dialog :visible.sync="auditMemoDialog" width="200px">
        <el-button type="primary" size="small" @click="doApply">确认</el-button>
        <el-button type="primary" size="small" @click="doBack">驳回</el-button>
        <el-button @click="backAuditMemo" type="defalut" size="small">返回</el-button>
        <el-form>
          <el-row>
            <el-col :span="24">
              <el-form-item prop="auditMemo" label="审批意见">
                <el-input type="textarea" v-model="auditForm.auditMemo" @change="auditMemoChange" maxlength="500" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item prop="score" label="得分">
                <el-input type="text" v-model="auditForm.score" @change="scoreChange" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
    </div>
    <!-- 审批情况 -->
    <div class="el-dialog-div3">
      <el-dialog :visible.sync="auditProcessDialog" width="200px">
        <table-card
        :cell-style="cellStyles"
        class="x-table-card--normal"
        border
        stripe
        size="small"
        :extraParam="form"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="auditMemoColumns"
        :getList="fetchData"
        />
      </el-dialog>
    </div>
    <dialog-batch-add
      :visible.sync="batchAddVisible"
      :params="paramsForm"
      :optype-son="optype"
      @success="getData()"
    />
  </div>
</template>
<script>
  import FileView from './fileView';
  import DialogBatchAdd from './components/DialogBatchAdd';
  import * as api_hr from '@/api/hr/hrAnnualAssessmentController';
  import detailData from './detailData';
  import { getTime } from '@/utils/getCurrentTime';
  import localDataSource from './localDataSource';
  import { mapGetters } from 'vuex';
  import { cellStyle } from "@/utils/cellStyle";
  import { dateFormat } from '@/utils';
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import changeAuditStatus from './changeAuditStatus';
  import { getEmployeeList as getEmployeeListByName, getEmployeeInfo } from "@/api/hr/hrEmployeeController";
  // import WangEditor from "@/components/WangEditor";
  // import E from 'wangeditor';


  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: 'AnnualAssessmentInfo',
    components: {
      // WangEditor
      DialogBatchAdd,
      FileView
    },
    props: {
      oid: {
        type: String,
        default: ''
      },
      optype: {
        type: String,
        default: 'add'
      }
    },
    data() {
      return {
        dialogView: false,//在线预览弹窗
        paramsForm: {},
        detailFormRules: {
          // type1: [{ validator: this.validateCommon, required: true, message: '请输入类型1', trigger: "blur", type: "string" }, { max: 30, message: '节点序号最大输入长度为50字符' }],
        },
        detailData: detailData(this),
        // 防止按钮连续点击 短时间内多次造成请求触发bug
        isAction: true,
        performanceLists: [],//自评
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          })
        },
        auditMemo: "",
        score: null,
        auditMemoDialog: false,
        auditProcessDialog: false,
        // 复核人数组
        isManager:["综合业务部经理","风控经理","主任","财务经理"],
        isAssistantManager:["综合业务部副经理","风控副经理","副主任",
        // "人力资源高级主管","网络管理高级主管","后勤主管",
        "财务副经理",
        // "资金主管","高级主管","核算主管"
        ],
        userByNameLoading: false,
        userByNames: [],
        noEmpty,
        localDataSource: localDataSource,
        dynicName: "",
        directName: "",
        // 审批意见
        auditForm: {
          auditMemo: "",
          score: null,
        },
        form: {
          docEntry: "",
          docType: ""
        },
        infoForm: {
          applicant: "",
          applyDate: "",
          applyMemo: "",
          auditBy: "",
          auditDate: "",
          auditMemo: "",
          auditName: "",
          auditStatus: "",
          employeeName: "",
          year1: null,
          deptName: "",
          post: "",//岗位
          type1: "",//岗位类型
          checkerAuditPercent: null,//复核人打分占比
          checkerAuditScore: null,//复核人打分
          checkerAuditSign: "",//复核人签名
          content: "",//自我述职
          managerAuditPercent: null,//直接领导打分占比
          managerAuditScore: null,//直接领导打分
          managerAuditSign: "",//直接领导签名
          performance: "",//自评
          remark: "",//备注
          score: null,//总得分
          toDate: "",
          createBy: "",//创建人
          createName: "",
          createTime: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          userId: "",
          deptId: "",
          oid: "",
          docEntry: "",
          docNo: "",
          docTitle: "",//单据题头
          employeeCode: "",
          employeeId: "",
          fromDate: "",
          fileItems: [],
        },
        baseDetail: {
          docEntry: "",
          docType: "",
          fileId: null,
          fileName: "",
          fileUrl: "",
          fileUuid: null,
          fullName: "",
          serialNo: null,
          uploadBy: "",
          uploadDate: "",
          uploadName: ""
        },
        infoType: this.optype,
        rules: {
        },
        auditMemoColumns: [
          {
            prop: "auditName",
            label: "申请/审批人",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "taskName",
            label: "申请/审批流程",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "auditStatus",
            label: "状态",
            minWidth: "110",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请审批"
                : row.auditStatus == "S"
                  ? "已申请"
                  : row.auditStatus == "D1"
                    ? "审批后修改"
                    : row.auditStatus == "UP"
                      ? "上报"
                      : row.auditStatus == "Y"
                        ? "确认"
                        : row.auditStatus == "N"
                          ? "驳回"
                          : "未申请审批";
            },
          },
          {
            prop: "auditDate",
            label: "审批时间",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "actorId",
            label: "节点",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "auditMemo",
            label: "审批意见",
            minWidth: "6000",
            align: "left",
          },

        ],
        stepList: [],
        count: 0,
        // 批量上传
        batchAddVisible: false,
      }
    },
    computed: {
      activeIndex() {
        return this.stepList.length
      },
      // 审批情况
      isAuditProcss() {
        return this.infoForm.auditStatus === "D";
      },
      applyDisabled() {
        if (this.infoForm.auditStatus !== "D" && this.infoForm.auditStatus !== "N") {
          return true;
        } else if(this.infoForm.auditBy === this.userInfo.userId && this.infoForm.auditStatus === "N") {
          return true;
        } else {
          return false;
        }
      },
      isShowApplyBtn() {
        if (this.infoType === "Add" || this.infoType === "Audit") {
          return false;
        } else {
          return true;
        }
      },
      // 驳回或确认按钮必须是申请状态为已申请状态、上报状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S" && this.infoForm.auditStatus !== "UP";
      },
      infoTitle() {
        return { 'Add': '新增', 'Update': '修改', 'View': '查阅', 'Audit': '审批' }[this.infoType] || ''
      },
      ...mapGetters(['userInfo'])
    },
    watch: {
      infoForm: {
        handler(newVal) {
          this.count++;
        },
        deep: true
      }
    },
    created() {
      if(this.infoType == "Add") {
        this.getDeptNameAndPost();
      }
      this.infoForm.auditStatus = "D";
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.computeTotalScore();
      this.form.docEntry = this.oid;
      this.form.docType = "annualAssessment";
      this.getSelectData();
    },
    mounted() {
      this.getData();
      // const editor = new E('#content');
      // editor.create();
    },
    methods: {
      // 上传限制
      beforeFileUpload (file) {
        const isFileSize = file.size / 1024 / 1024 < 50
        if (!isFileSize) {
          this.$message.error('上传文件大小不能超过50M!')
          return false
        }
        return true
      },
      // 上传成功
      uploadSuccess (index, response, file) {
        this.infoForm.fileItems[index].fileName = response.data[0].fileName
        this.infoForm.fileItems[index].docName = response.data[0].fileName
        this.infoForm.fileItems[index].fileUuid = response.data[0].fileId
        this.infoForm.fileItems[index].fileUrl = response.data[0].fileUrl
      },
      // 明细表字段校验
      validateDetail() {
        if (this.infoForm.fileItems && this.infoForm.fileItems.length > 0) {
          for (let item of this.infoForm.fileItems) {
            let ruleKeys = Object.keys(this.detailFormRules)
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === '') {
                this.$message.error(this.detailFormRules[fielditem][0].message)
                return false
              }
            }
          }
        }
        return true
      },
      // 文件上传
      // uploadFile(index, row) {
      //   if(row === {}) {
      //     this.paramsForm = this.infoForm.fileItems[index];
      //   } else {
      //     this.paramsForm = row[index];
      //   }
        
      //   this.batchAddVisible = true;
      // },
      // 文件预览
      viewFile(index, row) {
        if (!row[index].fileName) {
          this.$alert('请先上传文件后查看!')
          return
        }
        this.rowData = row[index]
        this.dialogView = true
      },
      // 文件下载
      downloadFile(index, row) {
        let fileUuid = row[index].fileUuid;
        if (fileUuid !== '') {
          window.location.href = '/api/tscp-filesystem/file/down/' + fileUuid;
        }
      },
      addDetail() {
        // if (!(this.infoType === 'View')) {
        //   if (!this.infoForm.fileItems) {
        //     this.infoForm.fileItems = []
        //   }
        if (this.validateDetail()) {
          this.baseDetail.uploadDate = dateFormat(new Date(), "yyyy-MM-dd");
          // this.baseDetail.uploadDate = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
          this.baseDetail.uploadBy = this.userInfo.userId;
          this.baseDetail.uploadName = this.userInfo.realName;
          this.baseDetail.docEntry = this.infoForm.docEntry;
          let newDetail = Object.assign({}, this.baseDetail)
          this.infoForm.fileItems.push(newDetail)
        }
        // }
      },
      clearDetail() { // 清空表格
        if (!(this.infoType === 'View')) {
          this.infoForm.fileItems = []
        }
      },
      deleteDetail() { // 删除明细
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要删除的明细')
          } else {
            this.infoForm.fileItems.splice(this.infoForm.fileItems.indexOf(this.currentRowKey), 1)
          }
          this.computeTotal()
        }
      },
      copyDetail() { // 复制
        if (!(this.infoType === 'View')) {
          if (!this.currentRowKey || Object.keys(this.currentRowKey).length === 0) {
            this.$message.info('请选择要复制的明细')
          } else {
            if (this.validateDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.fileItems.push(obj);
            }
          }
        }
      },
      fetchData: getfileTaskList,
      cellStyles: cellStyle,
      performanceChange(val) {
        if(val.length == 0) {
          this.infoForm.performance = "";
        } else {
          let performanceText = val.join(",");
          this.infoForm.performance = performanceText;
        }
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow;
      },
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      scoreChange(val) {
        this.score = val;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      addAuditProcess() {
        this.auditProcessDialog = true;
      },
      // 申请审批
      async commitApply() {
        if(this.isAction === false) {
          return;
        }
        // console.log('count', this.count);
        // if(this.count > 0) {
        //   this.$alert("您当前页面的内容有改变，请您先保存再操作！", "提示", {
        //     type: "warning",
        //     confirmButtonText: "好的!"
        //   });
        //   return
        // }
        this.isAction = false;
        const res = await api_hr.fileApply({ docEntry: this.infoForm.docEntry });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code == 1) {
          this.$message.success('申请' + res.message);
        }
        this.isAction = true;
      },
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'annualAssessment',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工' + this.infoForm.employeeName + '的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo, this.score);
            }).catch(() => { })
        }
      },
      //否认
      async doBack() {
        const res = await getUserTaskInfo({
          docType: 'annualAssessment',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否驳回员工' + this.infoForm.employeeName + '的申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id, this.auditMemo, this.score)
            }).catch(() => { })
        }
      },
      // 确认API
      async doAudit(id, auditMemo, score) {
        if (id) {
          const res = await api_hr.fileAudit({
            id,
            auditMemo,
            score
          });
          if (res.code == 1) {
            this.$message.success('提交' + res.message);
          }
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
        }
        this.getData();
      },
      // 驳回API
      async noConfirmClick(id, auditMemo, score) {
        if (id) {
          const res = await api_hr.fileAuditFail({
            id,
            auditMemo,
            score
          });
          if (res.code == 1) {
            this.$message.success('驳回' + res.message);
          }
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
        }
        this.getData();
      },
      async getDeptNameAndPost() {
        console.log("this.userInfo", this.userInfo);
        const { data: res } = await getEmployeeInfo({
          employeeId: this.userInfo.userId
        });
        console.log("res", res);
        if(res) {
        //   res.forEach(async item => {
            this.infoForm.employeeCode = res.employeeCode;
            this.infoForm.employeeName = res.employeeName;
            this.infoForm.employeeId = res.employeeId;
            this.infoForm.deptName = res.deptName;
            this.infoForm.deptId = res.deptId;
            this.infoForm.post = res.post;
            const isManagerRes = this.isManager.find(item2 => {
              return item2 == res.post;
            })
            const isAssistantManagerRes = this.isAssistantManager.find(item3 => {
              return item3 == res.post;
            })
            if(isManagerRes !== undefined) {
              this.dynicName = "总经理室";
              this.directName = "分管领导";
              this.infoForm.type1 = "1";
              const { data: scorePercent1 } = await api_hr.getAnnualAssessmentScorePercent("1");
              this.infoForm.checkerAuditPercent = scorePercent1.checkerAuditPercent;
              this.infoForm.managerAuditPercent = scorePercent1.managerAuditPercent;
            } else if(isAssistantManagerRes !== undefined) {
              this.dynicName = "总经理室";
              this.directName = "部门经理";
              this.infoForm.type1 = "2";
              const { data: scorePercent2 } = await api_hr.getAnnualAssessmentScorePercent("2");
              this.infoForm.checkerAuditPercent = scorePercent2.checkerAuditPercent;
              this.infoForm.managerAuditPercent = scorePercent2.managerAuditPercent;
            } else {
              this.dynicName = "部门经理";
              this.infoForm.type1 = "3";
              this.directName = "直接领导";
              const { data: result } = await api_hr.getAnnualAssessmentScorePercent("3");
              if(res.manager !== null) {
                this.infoForm.managerAuditPercent = result.managerAuditPercent;
                this.infoForm.checkerAuditPercent = result.checkerAuditPercent;
              } else {
                this.infoForm.checkerAuditPercent = 100;
                this.infoForm.managerAuditPercent = 0;
              }
            }
        //   })
        }
      },
      // 监听直接上级领导打分
      managerAuditScoreChange(val) {
        this.infoForm.managerAuditScore = val;
        this.computeTotalScore();
      },
      // 监听直接上级领导打分占比
      managerAuditPercentChange(val) {
        this.infoForm.managerAuditPercent = val;
        this.computeTotalScore();
      },
      // 监听复核人(动态的名称)打分
      checkerAuditScoreChange(val) {
        this.infoForm.checkerAuditScore = val;
        this.computeTotalScore();
      },
      // 监听复核人(动态的名称)打分占比
      checkerAuditPercentChange(val) {
        this.infoForm.checkerAuditPercent = val;
        this.computeTotalScore();
      },
      computeTotalScore() {
        this.infoForm.score = (Number(this.infoForm.managerAuditScore) * Number(this.infoForm.managerAuditPercent) / 100
                            + Number(this.infoForm.checkerAuditScore) * Number(this.infoForm.checkerAuditPercent) / 100).toFixed(2);
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = []
          api_hr.getAnnualAssessmentInfo({ docEntry: this.oid }).then(res => {
            if (res.data) {
              if(res.data.type1 == "1") {
                this.dynicName = "总经理室";
                this.directName = "分管领导";
              } else if(res.data.type1 == "2") {
                this.dynicName = "总经理室";
                this.directName = "部门经理";
              } else if(res.data.type1 == "3") {
                this.dynicName = "部门经理";
                this.directName = "直接领导";
              }
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              let performanceText = this.infoForm.performance;
              if(performanceText) {
                this.performanceLists = performanceText.split(",");
              }
            }
          })
        }
      },
      // 保存
      handleSave() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                // 把带有,的金额转回没,的数字
                // let fileItems = this.infoForm.fileItems;
                // if(fileItems && fileItems !== undefined &&  fileItems.length > 0) {
                //   for (let i=0; i< this.infoForm.items.length; i++ ) {
                //     fileItems[i].planDate = dateFormat(fileItems[i].uploadDate, "yyyy-MM-dd");
                //   }
                // }
                if (this.infoType === 'Add') { // 新增保存
                  this.infoForm['createTime'] = getTime()
                  api_hr.addAnnualAssessment(this.infoForm).then(res => {
                    if (res) {
                      this.$message({
                        type: 'success',
                        message: '新增成功'
                      })
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                      this.infoType = 'Update'
                      this.$emit("commitParentEvent", res.data.docEntry)
                    } else {
                      this.$message({
                        type: 'error',
                        message: '保存失败!'
                      })
                    }
                    this.isAction = true;
                  })
                } else if (this.infoType === 'Update') { // 修改/保存
                  // 初始化 更新时间
                  this.infoForm['updateTime'] = getTime()
                  //初始化 更新人
                  this.infoForm.updateName = this.userInfo.realName;
                  this.infoForm.updateBy = this.userInfo.userId;
                  api_hr.updateAnnualAssessment(this.infoForm).then(res => {
                    if (res.data) {
                      this.$message({
                        type: 'success',
                        message: '修改成功!'
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key]
                      }
                    } else {
                      this.$message({
                        type: 'error',
                        message: '保存失败!'
                      })
                    }
                    this.isAction = true;
                  })
                }
              }
            })
          })
          this.isAction = true;
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate()
      },
      // 返回
      backList() {
        this.$emit('handleCancel', false)
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ])
        this.selectData = {
          auditStatusList: results[0].data
        }
      }
    },
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
    /* 复选框的钩 */
    .el-checkbox__input.is-disabled.is-checked {
      .el-checkbox__inner {
        background-color: #409EFF;
        &::after {
          border-color:#fff;
        }
      }
    }

    /* 自述 */
    .el-checkbox-group {
      .el-checkbox {
        margin-right: 10px;
        .el-checkbox__input {
          .el-checkbox__inner {
            border: 1px solid #000;
          }
        }
      }
    }
    /* 自评 */
    .el-checkbox-group {
      width: 232px;
    }
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
      }
    }
    .formBox.topForm.infoPage {
      .el-form {
        .el-row {
          .el-col {
            .el-form-item {
              .el-form-item__content {
                .el-textarea__inner {
                  height: 200px;
                  text-align: left;
                  border: 1px solid #e6dede;
                  overflow-y: scroll;
                  margin-top: 8px;
                  font-size: 14px;
                }
              }
            }
          }
          .el-col.el-col-24.remark {
            .el-form-item {
              .el-form-item__content {
                div {
                  float: left;
                  width:280px;
                  p {
                    font-size: 12px;
                    line-height: 6px;
                  }
                }
                .el-input.el-input--small {
                  width: 986px;
                  margin-top: 10px;
                }
              }
            }
          }
        }
      }
    }
    /* 责任人样式 */
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
          /* height: 0px; */
          border-bottom: none;
        }

        .el-form {
          .el-row:nth-child(1) {
            .el-col {
              .el-form-item {
                .el-form-item__label {
                  line-height: 20px !important;
                }
              }
            }
          }
          .el-row {
            .el-col {
              .el-form-item {
                margin-top: 30px;

                .el-form-item__label {
                  width: 70px !important;
                }

                .el-form-item__content {
                  margin-left: 70px !important;

                  .el-textarea__inner {
                    border: 1px solid #e6dede !important;
                    text-align: left !important;
                    min-height: 120px !important;
                    overflow-y: scroll !important;
                  }
                }
              }
            }
          }
        }
      }
    }

    .el-form {
      .el-form-item__label {
        width: 118px !important;
        padding: 0 6px 0 0;
      }
      .el-form-item__content {
        margin-left: 118px !important;
      }
    }

    /* .el-col.el-col-18 {
      .el-input {
        width: 1180px !important;
      }
    } */
  }

  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  .infoPage {
    position: relative;
    top: 0;
    left: 0;
    z-index: 9;
  }

  .mannager-btns {
    float: right;
    margin-left: 10px;
  }

  .step-title-div {
    .step-title-span {
      line-height: 24px;
      vertical-align: bottom;
      display: inline-block;
      margin-right: 16px;
    }

    .stepTitle {
      font-size: 16px;
      color: #333;
      margin-right: 10px;
    }

    .stepNodeTitle {
      font-size: 16px;
      color: #409EFF;
      margin-right: 10px;
    }

    .el-button--mini {
      padding: 4px 8px;
    }
  }

  .mannager-box {
    .label-span {
      font-size: 14px;
      display: inline-block;
    }

    .el-link {
      margin-left: 10px;
    }
  }

  .el-divider--horizontal {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .flowStep-box {
    padding: 10px 40px 40px 40px;

    .el-form {
      padding: 0;
    }
  }

  .empty-tip {
    padding: 0 20px 20px 20px;
  }

  .label-div {
    padding: 6px 0;

    p {
      margin: 0;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }

  .table-boxes {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        /* padding-left: 300px; */
        font-size: 14px;
      }

      .btn {
        float: left;
      }
    }
  }

  .btn {
    line-height: 22px;
    font-weight: normal;
    padding: 0px 8px;
    background: #409EFF;
    color: #fff;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin: 2px 12px 2px 0px;
    font-size: 12px;

    &:hover {
      background: #d5e1f2;
    }

    &.add {
      background: #409EFF;
      color: white;

      &:hover {
        background: #3c65a4;
      }
    }
  }
</style>
