<template>
  <div>
    <div class="container">
      <el-button type="primary" size="small" @click="importExcel">导入Excel</el-button>
      <input
        type="file"
        ref="inputRef"
        accept=".xls,.xlsx"
        class="upload-file"
        @change="readExcel($event)"
      />
    </div>
  </div>
</template>

<script>
import * as XLSX from "xlsx";

export default {
  name: "ImportData",
  data() {
    return {
      exceldata: "a",
      upload_file: "",
      lists: [],
    };
  },
  methods: {
    importExcel(){
      this.$refs.inputRef.click();
    },
    formatDate(numb, format) {
      let time = new Date(
        (numb - 25567) * 24 * 3600000 -
          5 * 60 * 1000 -
          43 * 1000 -
          24 * 3600000 -
          8 * 3600000
      );
      const year = time.getFullYear() + "";
      const month = time.getMonth() + 1 + "";
      let date = time.getDate() + "";
      if (format && format.length === 1) {
        return (
          year +
          format +
          (month < 10 ? "0" + month : month) +
          format +
          (date < 10 ? "0" + date : date)
        );
      }
    },
    submit_form() {
      // 给后端发送请求，更新数据
      console.log("假装给后端发了个请求...");
    },
    readExcel(e) {
      // 读取表格文件
      let that = this;
      const files = e.target.files;
      that.exceldata = files[0].name.toLowerCase();
      if (files.length <= 0) {
        return false;
      } else if (!/\.(xls|xlsx)$/.test(files[0].name.toLowerCase())) {
        that.exceldata = "上传格式不正确，请上传xls或者xlsx格式";
        //this.$message({
        //  message: "上传格式不正确，请上传xls或者xlsx格式",
        // type: "warning"
        //});
        return false;
      } else {
        // 更新获取文件名
        that.upload_file = files[0].name;
      }

      const fileReader = new FileReader();
      fileReader.onload = (ev) => {
        try {
          const data = ev.target.result;
          const workbook = XLSX.read(data, {
            type: "binary",
          });
          console.log(workbook);
          const wsname = workbook.SheetNames[0]; //取第一张表
          delete workbook.Sheets[wsname]["A1"];
          delete workbook.Sheets[wsname]["D1"];
          delete workbook.Sheets[wsname]["F1"];
          delete workbook.Sheets[wsname]["H1"];
          delete workbook.Sheets[wsname]["J1"];
          delete workbook.Sheets[wsname]["L1"];
          delete workbook.Sheets[wsname]["N1"];
          delete workbook.Sheets[wsname]["P1"];
          delete workbook.Sheets[wsname]["R1"];
          delete workbook.Sheets[wsname]["T1"];
          delete workbook.Sheets[wsname]["V1"];
          delete workbook.Sheets[wsname]["X1"];
          delete workbook.Sheets[wsname]["Z1"];
          delete workbook.Sheets[wsname]["AB1"];
          delete workbook.Sheets[wsname]["AD1"];
          delete workbook.Sheets[wsname]["AE1"];
          workbook.Sheets[wsname]["AD2"] = {
            h: "备注1",
            r: "<t>备注1</t>",
            t: "s",
            v: "备注1",
            w: "备注1",
          };
          workbook.Sheets[wsname]["AE2"] = {
            h: "备注2",
            r: "<t>备注2</t>",
            t: "s",
            v: "备注2",
            w: "备注2",
          };
          //that.exceldata=wsname
          const ws = XLSX.utils.sheet_to_json(workbook.Sheets[wsname]); //生成json表格内容
          console.log(ws);
          that.exceldata = ws;
          that.lists = [];
          // 从解析出来的数据中提取相应的数据
          ws.forEach((items, index) => {
            if (index !== 0) {
              let baseDetail = Object.assign({});
              baseDetail.__EMPTY = items["__EMPTY"];
              Object.keys(items).forEach((itens, indey) => {
                if (indey !== 0) {
                  if (typeof items[itens] === "number") {
                    items[itens] = this.formatDate(items[itens], "/");
                  }
                  baseDetail[itens] = items[itens];
                }
              });
              that.lists.push(baseDetail);
            }
          });
          console.log(that.lists);
          that.exceldata = that.lists;
          // 给后端发请求
          this.submit_form();
        } catch (e) {
          return false;
        }
      };
      fileReader.readAsBinaryString(files[0]);
    },
  },
};
</script>

<style scoped>
  .upload-file {
    display: none;
  }
  </style>