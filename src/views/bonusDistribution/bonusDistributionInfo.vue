<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>业务部门考核{{ infoTitle }}</span>
        <div>
          <el-button
              type="primary"
              size="small"
              @click="addAuditMemo"
              :disabled="isConfirmDisabled"
              v-if="optype === 'Audit'">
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
              :disabled="applyDisabled"
              v-if="isShowApplyBtn"
              size="small"
              @click="commitApply">
              申请审批
            </el-button>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="120px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="年份" prop="year1">
              <el-input v-model="infoForm.year1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="月份" prop="month1">
              <el-input v-model="infoForm.month1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="部门名称" prop="deptId">
              <el-select v-model="infoForm.deptId" @change="changeDept">
                <el-option :label="option.fullName" :value="option.deptId"
                  v-for="(option, index) in this.selectData.deptList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="创建人员" prop="createName">
              <el-input v-model="infoForm.createName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="创建时间" prop="createTime">
              <el-input v-model="infoForm.createTime" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="修改时间" prop="updateTime">
              <el-input v-model="infoForm.updateTime" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label="修改人员" prop="updateName">
              <el-input v-model="infoForm.updateName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="备注" prop="docTitle">
              <el-input v-model="infoForm.docTitle"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2'
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue'
            : this.infoForm.auditStatus === 'N' ? 'font-color-red'
            : ''"
            :span="8">
            <el-form-item label="审批状态" prop="auditStatus">
              <el-select v-model="infoForm.auditStatus">
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" v-model="infoForm.auditDate" type="date" disabled>
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
      <div class="table-box detailForm">
        <div class="ex-btn-bar">
          <el-button type="primary" size="mini" @click="addDetail">新增</el-button>
          <el-button type="primary" size="mini" @click="copyDetail">复制</el-button>
          <el-button type="primary" size="mini" @click="deleteDetail">删除</el-button>
          <!-- <upload-file class="ex-up-btn" ref="uploadEnterprise" :fileList="uploadData.fileList"
            @getFileData="getFileDataEnterprise" :uploadLabel="uploadData.uploadLabel"
            :uploadAcion="uploadData.uploadAcion" :requestData="uploadData.uploadParams"
            :beforeAvatarUpload="beforeAvatarUploadEmployeeBonus" :showFileList="uploadData.showFileList">
            <span slot="uploadbar"></span>
          </upload-file> -->
          <el-button type="primary" size="mini" @click="calculateDetail">重新计算</el-button>
        </div>
        <el-table
          border
          :data="this.newItems"
          highlight-current-row
          :show-header="true"
          :summary-method="getSummaries"
          show-summary
          ref="detailForm"
          @current-change="currentChange">
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table>
      </div>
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
                  <el-input type="textarea" v-model="auditForm.auditMemo" @change="auditMemoChange" maxlength="500">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-dialog>
      </div>
      <!-- 审批情况 -->
      <div class="el-dialog-div3">
        <el-dialog :visible.sync="auditProcessDialog" width="200px">
          <!-- <el-button @click="backAuditProcess" type="defalut" size="small">返回</el-button> -->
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
          actionColumnWidth="80"
          :columns="auditMemoColumns"
          :getList="fetchDataAuditMemo"
          />
        </el-dialog>
      </div>
  </div>
</template>
<script>
  import * as api from "@/api/hr/hrBonusDistributionController.js";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import UploadFile from "@/components/UploadFile/index";
    import { getEmployeeListByDept } from "@/api/hr/hrEmployeeController";
  import { getDeptNameList } from "@/api/hr/hrDepartmentController";
  import detailData from "./bonusDistributionDetailData.js";
  import { mapGetters } from "vuex";
  import { dateFormat,moneyFormat,rMoneyFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import changeAuditStatus from './changeAuditStatus';
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";

  const noEmpty = { required: true, message: "此项不能为空", trigger: "blur" };
  export default {
    name: "bonusDistributionInfo",
    components: {
      UploadFile,
    },
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "add",
      },
    },
    data() {
      return {
        noEmpty,
        dialogMannagerVisible: false,
        detailData: detailData(this),
        uploadData: {
          // 上传文件参数配置
          fileList: [], // 上传的excel文件
          uploadLabel: "导入奖金",
          uploadAcion: "/api/ccp-system/upload/filePub/excel", // 智能导入的url路径
          showFileList: false, // 是否显示上传文件,
          uploadParams: {
            type: 2, // 1 船期价格导入  2 往来企业客户导入 3.。。。
          },
        },
        auditMemo: "",
        auditProcessDialog: false,
        auditMemoDialog: false,
        // 审批意见
        auditForm: {
          auditMemo: ""
        },
        form: {
          docEntry: "",
          docType: "",
        },
        infoForm: {
          deptId: "", //部门id
          deptName: "", //部门名称
          docEntry: "", //单据号
          docNo: "", //单据号
          docTitle: "", //备注
          month1: null, //月度
          year1: null, //年度
          createBy: "", //创建人
          createName: "", //创建人
          createTime: "", //创建时间
          updateName: "", //更新人名称
          updateBy: "", //更新人
          updateTime: "", //更新时间
          auditBy: "", //审批人
          auditName: "", //审批人
          auditDate: "", //审批时间
          auditStatus: "D", //审批状态
          fromDate: "",
          toDate: "",
          oid: "",
          userId: "",
          items: [],
        },
        newItems: [],
        deptByNames: [],
        deptNameByNameLoading: false,
        ownerByNames: [],
        ownerByNames: false,
        infoType: this.optype,
        reviewrStatusList: [],
        personArr: [],
        reviewrTypeList: [],
        rules: {
        },
        selectData: {
          type: Object,
          defalut: () => ({
            deptList: { type: Array, default: () => [] }, //单据类型
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          }),
        },
        baseDetail: {
          id: null,
          docEntry: "",
          serialNo: null,
          employeeId: "",
          employeeCode: "",
          employeeName: "",
          profit: null,
          bonus: null,
          bonusAssigned: null,
          thisBonus: null,
          bonusAdvance: null,
          realBonus: null,
          post: "",
          deptId: "",
          deptName: "",
          companyId: "",
          companyName: "",
          groupId: '',
          groupCode: '',
          groupName: '',
          crossDept: '',
          remark: "",
        },
        itemDetail: {
          bonus: null ,
          bonusAdvance: '' ,
          bonusAssigned: '' ,
          companyId: '' ,
          companyName: '' ,
          crossDept: null ,
          deptId: '' ,
          deptName: '' ,
          docEntry: '' ,
          employeeCode: '',
          employeeId: '' ,
          employeeName: '' ,
          groupCode: null ,
          groupId: null ,
          groupName: null ,
          id: '' ,
          post: '' ,
          profit: '',
          realBonus: '' ,
          remark: '',
          serialNo: null,
          thisBonus: ''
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
        isAction: true,
        count: 0
      };
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
      },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S";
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
        if (this.infoType === "Add" || this.infoType === "audit") {
          return false;
        } else {
          return true;
        }
      },
    },
    watch: {
      infoForm: {
        handler(newVal, oldVal) {
          if(newVal !== oldVal) {
            this.count++;
          }
        },
        immediate: false,
        deep: true
      }
    },
    created() {
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.auditStatus = "D";
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.updateTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.getSelectData();
    },
    mounted() {
      this.getData();
    },
    methods: {
      // 获取审批情况列表数据
      fetchDataAuditMemo: getfileTaskList,
      cellStyles: cellStyle,
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'bonusDistribution',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工' + this.infoForm.employeeName + '的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo);
            }).catch(() => { })
        }
      },
      //否认
      async doBack() {
        const res = await getUserTaskInfo({
          docType: 'bonusDistribution',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否驳回员工' + this.infoForm.employeeName + '的申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id, this.auditMemo)
            }).catch(() => { })
        }
      },
      // 确认API
      async doAudit(id, auditMemo) {
        if (id) {
          const res = await api.fileAudit({
            id,
            auditMemo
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
      async noConfirmClick(id, auditMemo) {
        if (id) {
          const res = await api.fileAuditFail({
            id,
            auditMemo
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
      // 申请审批
      async commitApply() {
        if(this.isAction === false) {
          return;
        }
        // if(this.count > 1) {
        //   this.$alert("您当前页面的内容有改变，请您先保存再操作！", "提示", {
        //     type: "warning",
        //     confirmButtonText: "好的!"
        //   });
        //   return
        // }
        this.isAction = false;
        const res = await api.fileApply({ docEntry: this.infoForm.docEntry });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code == 1) {
          this.$message.success('申请' + res.message);
        }
        this.isAction = true;
      },
      addAuditProcess() {
        this.form.docType = "bonusDistribution";
        this.form.docEntry = this.infoForm.docEntry;
        this.auditProcessDialog = true;
      },
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      //小计
      getSummaries(params) {
        const { columns, data } = params;
        const sums = [];
        columns.forEach((columns, index) => {
          if (index === 0) {
            sums[index] = `小计`;
            return;
          }
          const values_values = data.map(item =>{
            if (columns.property !== "employeeCode" && columns.property !== "employeeName" && columns.property !== "remark") {
              return Number(item[columns.property].replace(/,/g, ""))
            }
          });
          if (values_values.every((value) => !isNaN(value))) {
            // if (columns.property === "bonus" || columns.property === "thisBonus" || columns.property === "profit" || columns.property === "bonusAssigned" || columns.property === "bonusAdvance") {
            sums[index] = values_values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return Number(prev) + Number(curr);
              } else {
                return Number(prev);
              }
            }, 0);
            sums[index] += 0;
            sums[index] = moneyFormat(sums[index].toFixed(2));
            // } else {
            //   sums[index] = null;
            // }
          }
        });
        return sums;
      },
      // 修改、查阅获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          api.getBonusDistributionInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              for (let i=0; i< this.infoForm.items.length; i++ ) {
              //  this.infoForm.items[i].bonus = moneyFormat(this.infoForm.items[i].bonus);
              //  this.infoForm.items[i].bonusAdvance = moneyFormat(this.infoForm.items[i].bonusAdvance);
              //  this.infoForm.items[i].bonusAssigned = moneyFormat(this.infoForm.items[i].bonusAssigned);
              //  this.infoForm.items[i].thisBonus = moneyFormat(this.infoForm.items[i].thisBonus);
              //  this.infoForm.items[i].profit = moneyFormat(this.infoForm.items[i].profit);
              // 生成显示的记录
                let newItem = Object.assign({}, this.itemDetail);
                newItem.employeeId = this.infoForm.items[i].employeeId;
                newItem.employeeCode = this.infoForm.items[i].employeeCode;
                newItem.employeeName = this.infoForm.items[i].employeeName;
                newItem.profit = moneyFormat(this.infoForm.items[i].profit);
                newItem.bonus = moneyFormat(this.infoForm.items[i].bonus);
                newItem.bonusAssigned = moneyFormat(this.infoForm.items[i].bonusAssigned);
                newItem.thisBonus = moneyFormat(this.infoForm.items[i].thisBonus);
                newItem.bonusAdvance = moneyFormat(this.infoForm.items[i].bonusAdvance);
                newItem.employeeId = this.infoForm.items[i].employeeId;
                newItem.deptId = this.infoForm.items[i].deptId;
                newItem.deptName = this.infoForm.items[i].deptName;
                newItem.companyId = this.infoForm.items[i].companyId;
                newItem.groupId = this.infoForm.items[i].groupId
                newItem.groupCode = this.infoForm.items[i].groupCode
                newItem.groupName = this.infoForm.items[i].groupName
                newItem.crossDept = this.infoForm.items[i].crossDept
                this.newItems.push(newItem);
              }
            }
          });
        }
      },
      // 表头保存
      handleSave() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === "Add") {
                  // 新增保存
                  this.infoForm.createTime = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
//                  api.addBonusDistribution(this.infoForm).then((res) => {
                  api.batImport(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "edit";
                      this.oid = res.data.oid;
                    }
                    this.isAction = true;
                  });
                } else if (this.infoType === "Update") {
                  // 修改表头保存
                  this.infoForm.updateTime = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  this.infoForm.items = [];
                  // for (let i=0; i< this.infoForm.items.length; i++ ) {
                  //  this.infoForm.items[i].bonus = Number(this.infoForm.items[i].bonus.replace(/,/g, ""));
                  //  this.infoForm.items[i].bonusAdvance = Number(this.infoForm.items[i].bonusAdvance.replace(/,/g, ""));
                  //  this.infoForm.items[i].bonusAssigned = Number(this.infoForm.items[i].bonusAssigned.replace(/,/g, ""));
                  //  this.infoForm.items[i].thisBonus = Number(this.infoForm.items[i].thisBonus.replace(/,/g, ""));
                  //  this.infoForm.items[i].profit = Number(this.infoForm.items[i].profit.replace(/,/g, ""));
                  // }
                  for (let i=0; i< this.newItems.length; i++ ) {

                    let newDetail = Object.assign({}, this.baseDetail);
                    newDetail.employeeId = this.newItems[i].employeeId;
                    newDetail.employeeCode = this.newItems[i].employeeCode;
                    newDetail.employeeName = this.newItems[i].employeeName;
                    newDetail.profit = rMoneyFormat(this.newItems[i].profit);
                    newDetail.bonus = rMoneyFormat(this.newItems[i].bonus);
                    newDetail.bonusAssigned = rMoneyFormat(this.newItems[i].bonusAssigned);
                    newDetail.thisBonus = rMoneyFormat(this.newItems[i].thisBonus);
                    newDetail.bonusAdvance = rMoneyFormat(this.newItems[i].bonusAdvance);
                    newDetail.employeeId = this.newItems[i].employeeId;
                    newDetail.deptId = this.newItems[i].deptId;
                    newDetail.deptName = this.newItems[i].deptName;
                    newDetail.companyId = this.newItems[i].companyId;
                    newDetail.groupId = this.newItems[i].groupId
                    newDetail.groupCode = this.newItems[i].groupCode
                    newDetail.groupName = this.newItems[i].groupName
                    newDetail.crossDept = this.newItems[i].crossDept
                    this.infoForm.items.push(newDetail);

                  }
                  api.updateBonusDistribution(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "修改成功",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      // for (let i=0; i< this.infoForm.items.length; i++ ) {
                      //  this.infoForm.items[i].bonus = moneyFormat(this.infoForm.items[i].bonus);
                      //  this.infoForm.items[i].bonusAdvance = moneyFormat(this.infoForm.items[i].bonusAdvance);
                      //  this.infoForm.items[i].bonusAssigned = moneyFormat(this.infoForm.items[i].bonusAssigned);
                      //  this.infoForm.items[i].thisBonus = moneyFormat(this.infoForm.items[i].thisBonus);
                      //  this.infoForm.items[i].profit = moneyFormat(this.infoForm.items[i].profit);
                      //}
                    }
                    this.isAction = true;
                  });
                }
              }
            })
          })
          this.isAction = true;
      },
      async findDeptByName(deptName) {
        if (!deptName) {
          this.deptByNames = [];
          return;
        }
        this.deptByNameLoading = true;
        const res = await getDeptNameList({});
        if (res.data && res.data.length) this.deptByNames = res.data;
        this.deptByNameLoading = false;
      },
      changeDept(val) {
        const item = this.selectData.deptList.find((item) => item.deptId === val);
        this.infoForm.deptName = item.deptName;

        // 带入明细到从表
        let deptId = val
        this.getEmployeeData(deptId)

      },
      // changeUserType(val) {
      //   this.userByNames = []
      //   this.infoForm.userId = ''
      //   this.infoForm.userName = ''
      // },
      async findOwnerByName(ownerName) {
        if (!ownerName) {
          this.ownerByNames = [];
          return;
        }
        this.ownerByNameLoading = true;
        const res = await api.getOwnerListByName({
          ownerName: ownerName,
          ownerType: this.infoForm.ownerType,
        });
        if (res.data && res.data.length) this.ownerByNames = res.data;
        this.ownerByNameLoading = false;
      },
      // changeOwner(val) {
      //   const item = this.ownerByNames.find(item => item.groupName === val)
      //   this.infoForm.ownerId = item.groupId
      // },
      // changeOwnerType(val) {
      //   this.ownerByNames = []
      //   this.infoForm.ownerId = ''
      //   this.infoForm.ownerName = ''
      // },
      // changeDocType(val) {
      //   const item = this.selectData.docTypeList.find(item => item.codeId === val)
      //   this.infoForm.docTitle = item.codeValue
      // },
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList(),
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ]);
        this.selectData = {
          deptList: results[0].data,
          auditStatusList: results[1].data
        };
      },
      addDetail() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.items) {
            this.infoForm.items = [];
          }
          if (this.validateDetail()) {
            let newDetail = Object.assign({}, this.baseDetail);
            this.infoForm.items.push(newDetail);
          }
        }
      },
      clearDetail() {
        // 清空表格
        if (!(this.infoType === "View")) {
          this.infoForm.items = [];
        }
      },
      deleteDetail() {
        // 删除明细
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$message.info("请选择要删除的明细");
          } else {
            this.infoForm.items.splice(
              this.infoForm.items.indexOf(this.currentRowKey),
              1
            );
          }
          this.computeTotal();
        }
      },
      copyDetail() {
        // 复制
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$message.info("请选择要复制的明细");
          } else {
            if (this.validateDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.items.push(obj);
            }
          }
        }
      },
      calculateDetail() {
        // 重新计算
        // 转换数据
        this.infoForm.items = [];
        for (let i=0; i< this.newItems.length; i++ ) {

          let newDetail = Object.assign({}, this.baseDetail);
          newDetail.employeeId = this.newItems[i].employeeId;
          newDetail.employeeCode = this.newItems[i].employeeCode;
          newDetail.employeeName = this.newItems[i].employeeName;
          newDetail.profit = rMoneyFormat(this.newItems[i].profit);
          newDetail.bonus = rMoneyFormat(this.newItems[i].bonus);
          newDetail.bonusAssigned = rMoneyFormat(this.newItems[i].bonusAssigned);
          newDetail.thisBonus = rMoneyFormat(this.newItems[i].thisBonus);
          newDetail.bonusAdvance = rMoneyFormat(this.newItems[i].bonusAdvance);
          newDetail.employeeId = this.newItems[i].employeeId;
          newDetail.deptId = this.newItems[i].deptId;
          newDetail.deptName = this.newItems[i].deptName;
          newDetail.companyId = this.newItems[i].companyId;
          newDetail.groupId = this.newItems[i].groupId
          newDetail.groupCode = this.newItems[i].groupCode
          newDetail.groupName = this.newItems[i].groupName
          newDetail.crossDept = this.newItems[i].crossDept
          this.infoForm.items.push(newDetail);

        }
        api.calculateBonusDistribution(this.infoForm).then((res) => {
          if (res.data) {
            this.infoForm.items = res.data.items;
            // 转回newItems
            this.newItems = [];
            for (let item of res.data.items) {

              let newItem = Object.assign({}, this.itemDetail);
              newItem.employeeId = item.employeeId;
              newItem.employeeCode = item.employeeCode;
              newItem.employeeName = item.employeeName;
              newItem.profit = moneyFormat(item.profit);
              newItem.bonus = moneyFormat(item.bonus);
              newItem.bonusAssigned = moneyFormat(item.bonusAssigned);
              newItem.thisBonus = moneyFormat(item.thisBonus);
              newItem.bonusAdvance = moneyFormat(item.bonusAdvance);
              newItem.employeeId = item.employeeId;
              newItem.deptId = item.deptId;
              newItem.deptName = item.deptName;
              newItem.companyId = item.companyId;
              newItem.groupId = item.groupId
              newItem.groupCode = item.groupCode
              newItem.groupName = item.groupName
              newItem.crossDept = item.crossDept
              this.newItems.push(newItem);
            }

          }
          this.$message.info("重新计算完成");
        });
      },
      validateCommon(rule, value, callback) {
        if (!value || value === "") {
          callback(new Error(rule.message || "错误"));
        }
        callback();
      },
      validateDetail() {
        if (this.infoForm.items && this.infoForm.items.length > 0) {
          for (let item of this.infoForm.items) {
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
      beforeAvatarUploadEmployeeBonus(file) {
        this.showErrorEnterprise = false;
        this.errorMsg = "";
        let result = this.$refs.uploadEnterprise.defaultBeforeAvatarUpload(file);
        return result;
      },
      getEmployeeData(deptId) {
        getEmployeeListByDept({deptId: deptId}).then((res) => {
          if (res.code === 1) {
            this.infoForm.items = [];

            for (let item of res.data) {
              let newDetail = Object.assign({}, this.baseDetail)
              newDetail.employeeId = item.employeeId;
              newDetail.employeeCode = item.employeeCode;
              newDetail.employeeName = item.employeeName;
              // newDetail.deptId = item.deptId;
//              newDetail.deptName = item.deptName;
//              newDetail.companyId = item.companyId;
              this.infoForm.items.push(newDetail);
            }
          }
        });
      },
      getFileDataEnterprise(data) {
        // 成功上传往来企业后处理,调用excel处理接口

        this.filePathEnterprise = data.fileUrl || "";
        this.$message.info("正在处理数据，请稍候");
        let paramsData = {};
        paramsData.filePath = this.filePathEnterprise;
        api.importBonusDistribution(paramsData).then((res) => {
          this.errorMsg = res.message;
          this.showErrorEnterprise = true;
          if (res.code === 1) {
            // this.searchEvent()
             this.infoForm.items = [];

            for (let item of res.data) {
              // for (let i=0; i< this.infoForm.items.length; i++ ) {
              //  if (item.employeeName === this.infoForm.items[i].employeeName) {
              //     this.infoForm.items[i].profit = item.profit
              //     this.infoForm.items[i].bonus = item.bonus
              //     this.infoForm.items[i].bonusAssigned = item.bonusAssigned
              //     this.infoForm.items[i].thisBonus = item.thisBonus
              //     this.infoForm.items[i].profit = Number(item.profit.replace(/,/g, ""));
              //          // res.data.items[i].profit = Number(res.data.items[i].profit.replace(/,/g, ""));
              //  }
              // }

              let newDetail = Object.assign({}, this.baseDetail);
              newDetail.employeeId = item.employeeId;
              newDetail.employeeCode = item.employeeCode;
              newDetail.employeeName = item.employeeName;
              newDetail.profit = item.profit;
              newDetail.bonus = item.bonus;
              newDetail.bonusAssigned = item.bonusAssigned;
              newDetail.thisBonus = item.thisBonus;
              newDetail.bonusAdvance = item.bonusAdvance;
              newDetail.employeeId = item.employeeId;
              newDetail.deptId = item.deptId;
              newDetail.deptName = item.deptName;
              newDetail.companyId = item.companyId;
              newDetail.groupId = item.groupId
              newDetail.groupCode = item.groupCode
              newDetail.groupName = item.groupName
              newDetail.crossDept = item.crossDept
              this.infoForm.items.push(newDetail);
            }
          }
        });
      },
      searchEvent(data) {
        if (data) {
          this.$refs.tableCard.form = data || {};
        }
        this.$refs.tableCard.fetchData(data || {});
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow;
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      },
    },
    mounted() {
      // let p1 = getDictionary('REVIEW_SETTING_STATUS')
      // let p2 = getSelectReviewrTypeList()
      // Promise.all([p1, p2]).then(res => {
      //  this.reviewrStatusList = res[0].data['REVIEW_SETTING_STATUS']
      //  this.reviewrTypeList = res[1].data
      //  this.$nextTick(function () {
      this.getData();
      //  })
      // })
      // if (this.personArr.length === 0) {
      //  getPushDownReviewr().then(res => {
      //    this.personArr = res.data
      //  })
      // }
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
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
          .el-row {
            .el-col {
              .el-form-item {
                margin-top: 30px;

                .el-form-item__label {
                  width: 70px !important;
                  line-height: 20px !important;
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
    /* 设置单元格的样式 */
    .el-table {

      tbody.has-gutter {
        tr {
          td:nth-child(3),
          td:nth-child(4),
          td:nth-child(5),
          td:nth-child(6),
          td:nth-child(7) {

            .cell {
              text-align: right !important;
              margin: 0 15px !important;
              font-weight: 600;
            }
          }

          td:nth-child(1),
          td:nth-child(2) {

            .cell {
              text-align: center !important;
              font-weight: 600;
            }
          }
        }
      }
      tbody {
        .el-table__row {
          td {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  height: 30px !important;
                  line-height: 30px !important;
                }
              }
            }
          }
        }
        tr {

          td:nth-child(3),
          td:nth-child(4),
          td:nth-child(5),
          td:nth-child(6),
          td:nth-child(7) {

            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: right !important;
                }
              }
            }
          }

          td:nth-child(1),
          td:nth-child(2) {

            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: center !important;
                }
              }
            }
          }
        }
      }
    }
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
      color: #409eff;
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

  .table-box {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        padding-left: 300px;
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
    background: #409EFF;
    color: #fff;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin-right: 12px;
    font-size: 12px;

    &:hover {
      background: #d5e1f2;
    }

    &.add {
      background: #409eff;
      color: white;

      &:hover {
        background: #3c65a4;
      }
    }
  }

  .table-infom {
    margin-top: 20px;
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
      }

      .men-cer {
        width: 130px;
        text-align: left;
        padding-left: 5px;
        background: #f3f3f3;
      }
    }
  }
</style>

<style lang="scss">
  /* .el-input__inner,
   .el-input--medium .el-input__inner,
   .el-input--small .el-input__inner {
    height: 25px !important;
    line-height: 25px !important;
  } */
  .detailForm {

    /* .el-table_header {
      thead {
        &.cell {
          &:before {
            content: "*";
            color: red;
            margin-right: 6px;
          }
        }
      }
    } */
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {

          /* background-color: #e6e6e6; */
          .cell {}
        }
      }

      tr:nth-child(2) {

        th:nth-child(1),
        th:nth-child(2),
        th:nth-child(3),
        th:nth-child(4),
        th:nth-child(5) {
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
</style>
