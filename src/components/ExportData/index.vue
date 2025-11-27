<!-- <template>
    <el-button 
      size="mini" 
      title="导出Excel"
      icon="el-icon-download"
      @click.native="outExcel"
    />
</template>

<script>
export default {
  name: "ExportData",
  props: {
    sheetList: {
      type: Array,
      default: () => ([])
    },
    tHeader: {
      type: Array,
      default: () => ([])
    },
    filterVal: {
      type: Array,
      default: () => ([])
    },
    multiHeader: {
      type: Array,
      default: () => ([])
    },
    merges: {
      type: Array,
      default: () => ([])
    },
    filename: {
      type: String
    },
    headerStyle: {
      type: Array,
      default: () => ([
        "A1",
        "B1",
        "C1",
        "D1",
        "E1",
        "F1",
        "G1",
        "H1",
        "I1",
        "J1",
        "K1",
        "L1",
        "M1",
        "N1",
        "O1",
        "P1",
        "Q1",
        "R1",
        "S1",
        "T1",
        "U1",
        "V1",
        "W1",
        "X1",
        "Y1",
        "Z1",
      ])
    }
  },
  methods: {
    outExcel() {
        //./export 这个是根据你自己存放export.js文件的路径来写的
      import("./export").then((excel) => {
        const list = this.sheetList; //这个是你循环数据到页面上的的变量名
        const data = this.formatJson(this.filterVal, list);
        excel.export_json_to_excel({
          multiHeader: this.multiHeader,
          header: this.tHeader,
          merges: this.merges,
          data,
          filename: this.filename,
          headerStyle: this.headerStyle,
          autoWidth: this.autoWidth,
          bookType: this.bookType, 
        });
      });
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) =>
        filterVal.map((j) => {
          if (j === "timestamp") {
            return v[j];
          } else {
            return v[j];
          }
        })
      );
    },
  },
};
</script> -->

<template>
  <el-button 
    v-if="isShowExportBtn"
    size="mini" 
    title="导出Excel"
    icon="el-icon-download"
    :type="type"
    @click.native="outExcel"
  />
  <el-button 
    v-else
    :size="size" 
    title="导出Excel"
    :class="activeName !== 'yes' ? 'export-excel' : ''"
    :type="type"
    @click.native="outExcel"
  >
  导出
  </el-button>
</template>

<script>
export default {
name: "ExportData",
props: {
  activeName: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: ""
  },
  size: {
    type: String,
    default: "mini"
  },
  sheetList: {
    type: Array,
    default: () => ([])
  },
  tHeader: {
    type: Array, 
    default: () => ([])
  },
  filterVal: {
    type: Array,
    default: () => ([])
  },
  multiHeader: {
    type: Array,
    default: () => ([])
  },
  merges: {
    type: Array,
    default: () => ([])
  },
  filename: {
    type: String
  },
  headerStyle: {
    type: Array,
    default: () => ([])
  },
  isShowExportBtn: {
    type: Boolean,
    default: true
  },
  textStyle: {
    type: Array,
    default: () => ([])
  },
  // 表头样式收集数据
  tHeaderStyle: {
    type: Array,
    default: () => ([])
  },
  // 静态列样式控制
  staticColumnsFunc: {
    type: Function,
  },
  // 标题最后一个单元格边框bug
  // lastMergeStyle: {
  //   type: String,
  // },
  // 标题最后一个单元格边框bug
  isSettingFirst: {
    type: Boolean,
    default: true
  },
  removeCellBorder: {
    type: Array,
    default: () => ([])
  }
},
methods: {
  outExcel() {
    if(!this.isShowExportBtn) {
      this.$emit("getExportData") 
    }
      //./export 这个是根据你自己存放export.js文件的路径来写的
    import("./export").then((excel) => {
      const list = this.sheetList; //这个是你循环数据到页面上的的变量名
      const data = this.formatJson(this.filterVal, list);
      excel.export_json_to_excel({
        multiHeader: this.multiHeader,
        header: this.tHeader,
        merges: this.merges,
        headerStyle: this.headerStyle,
        data,
        filename: this.filename,
        autoWidth: this.autoWidth,
        autoHight: this.autoHight,
        bookType: this.bookType, 
        textStyle: this.textStyle,
        tHeaderStyle: this.tHeaderStyle,
        staticColumnsFunc: this.staticColumnsFunc,
        // lastMergeStyle: this.lastMergeStyle,
        isSettingFirst: this.isSettingFirst,
        removeCellBorder: this.removeCellBorder,
      });
    });
  },
  formatJson(filterVal, jsonData) {
    return jsonData.map((v) =>
      filterVal.map((j) => {
        if (j === "timestamp") {
          return v[j];
        } else {
          return v[j];
        }
      })
    );
  },
},
};
</script>
<style scoped>
.export-excel {
margin-left: 10px;
}
</style>