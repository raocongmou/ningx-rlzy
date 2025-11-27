// import { saveAs } from "file-saver";
// // import * as XLSX from "xlsx";
// import * as XLSX from "xlsx-style";

// function generateArray(table) {
//   var out = [];
//   var rows = table.querySelectorAll("tr");
//   var ranges = [];
//   for (var R = 0; R < rows.length; ++R) {
//     var outRow = [];
//     var row = rows[R];
//     var columns = row.querySelectorAll("td");
//     for (var C = 0; C < columns.length; ++C) {
//       var cell = columns[C];
//       var colspan = cell.getAttribute("colspan");
//       var rowspan = cell.getAttribute("rowspan");
//       var cellValue = cell.innerText;
//       if (cellValue !== "" && cellValue == +cellValue) cellValue = +cellValue;

//       ranges.forEach(function(range) {
//         if (
//           R >= range.s.r &&
//           R <= range.e.r &&
//           outRow.length >= range.s.c &&
//           outRow.length <= range.e.c
//         ) {
//           for (var i = 0; i <= range.e.c - range.s.c; ++i) outRow.push(null);
//         }
//       });

//       if (rowspan || colspan) {
//         rowspan = rowspan || 1;
//         colspan = colspan || 1;
//         ranges.push({
//           s: {
//             r: R,
//             c: outRow.length
//           },
//           e: {
//             r: R + rowspan - 1,
//             c: outRow.length + colspan - 1
//           }
//         });
//       }

//       outRow.push(cellValue !== "" ? cellValue : null);

//       if (colspan) for (var k = 0; k < colspan - 1; ++k) outRow.push(null);
//     }
//     out.push(outRow);
//   }
//   return [out, ranges];
// }

// function datenum(v, date1904) {
//   if (date1904) v += 1462;
//   var epoch = Date.parse(v);
//   return (epoch - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1000);
// }

// function sheet_from_array_of_arrays(data, opts) {
//   var ws = {};
//   var range = {
//     s: {
//       c: 10000000,
//       r: 10000000
//     },
//     e: {
//       c: 0,
//       r: 0
//     }
//   };
//   for (var R = 0; R != data.length; ++R) {
//     for (var C = 0; C != data[R].length; ++C) {
//       if (range.s.r > R) range.s.r = R;
//       if (range.s.c > C) range.s.c = C;
//       if (range.e.r < R) range.e.r = R;
//       if (range.e.c < C) range.e.c = C;
//       var cell = {
//         v: data[R][C]
//       };
//       if (cell.v == null) continue;
//       var cell_ref = XLSX.utils.encode_cell({
//         c: C,
//         r: R
//       });

//       if (typeof cell.v === "number") cell.t = "n";
//       else if (typeof cell.v === "boolean") cell.t = "b";
//       else if (cell.v instanceof Date) {
//         cell.t = "n";
//         cell.z = XLSX.SSF._table[14];
//         cell.v = datenum(cell.v);
//       } else cell.t = "s";

//       ws[cell_ref] = cell;
//     }
//   }
//   if (range.s.c < 10000000) ws["!ref"] = XLSX.utils.encode_range(range);
//   return ws;
// }

// function Workbook() {
//   if (!(this instanceof Workbook)) return new Workbook();
//   this.SheetNames = [];
//   this.Sheets = {};
// }

// function s2ab(s) {
//   var buf = new ArrayBuffer(s.length);
//   var view = new Uint8Array(buf);
//   for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xff;
//   return buf;
// }

// export function export_table_to_excel(id) {
//   var theTable = document.getElementById(id);
//   var oo = generateArray(theTable);
//   var ranges = oo[1];

//   var data = oo[0];
//   var ws_name = "SheetJS";

//   var wb = new Workbook(),
//     ws = sheet_from_array_of_arrays(data);

//   ws["!merges"] = ranges;

//   wb.SheetNames.push(ws_name);
//   wb.Sheets[ws_name] = ws;

//   var wbout = XLSX.write(wb, {
//     bookType: "xlsx",
//     bookSST: false,
//     type: "binary"
//   });

//   saveAs(
//     new Blob([s2ab(wbout)], {
//       type: "application/octet-stream"
//     }),
//     "test.xlsx"
//   );
// }

// export function export_json_to_excel(
//   {
//     multiHeader = [],
//     header,
//     data,
//     filename,
//     merges = [],
//     headerStyle = [],
//     autoWidth = true,
//     bookType = "xlsx"
//   } = {}
// ) {
//   console.log("header", header);
//   /* original data */
//   filename = filename || "excel下载";
//   data = [...data];
//   data.unshift(header);

//   for (let i = multiHeader.length - 1; i > -1; i--) {
//     data.unshift(multiHeader[i]);
//   }

//   var ws_name = "SheetJS";
//   var wb = new Workbook(),
//     ws = sheet_from_array_of_arrays(data);

//   if (merges.length > 0) {
//     if (!ws["!merges"]) ws["!merges"] = [];
//     merges.forEach(item => {
//       ws["!merges"].push(XLSX.utils.decode_range(item));
//     });
//   }

//   if (autoWidth) {
//     /*设置worksheet每列的最大宽度*/
//     const colWidth = data.map(row => {
//       console.log("row", row);
//       row.map(val => {
//         /*先判断是否为null/undefined*/
//         if (val == null) {
//           return {
//             wch: 10
//           };
//         } else if (val.toString().charCodeAt(0) > 255) {
//           /*再判断是否为中文*/
//           return {
//             wch: val.toString().length * 2
//           };
//         } else {
//           return {
//             wch: val.toString().length
//           };
//         }
//       });
//     });
//     /*以第一行为初始值*/
//     let result = colWidth[0];

//     for (let i = 1; i < colWidth.length; i++) {
//       if (colWidth[i] !== undefined) {
//         for (let j = 0; j < colWidth[i].length; j++) {
//           if (result[j]["wch"] < colWidth[i][j]["wch"]) {
//             result[j]["wch"] = colWidth[i][j]["wch"];
//           }
//         }
//       }
//     }

//     ws["!cols"] = result;
//   }

//   /* add worksheet to workbook */
//   wb.SheetNames.push(ws_name);
//   wb.Sheets[ws_name] = ws;
//   var dataInfo = wb.Sheets[wb.SheetNames[0]];
//   var tableTitleFont = {
//     font: {
//       bold: true
//     },
//     alignment: {
//       horizontal: "center",
//       vertical: "center"
//     }
//   };
//   for (var i = 0; i < headerStyle.length; i++) {
//     if (dataInfo[headerStyle[i]]) {
//       dataInfo[headerStyle[i]].s = tableTitleFont;
//     }
//   }

//   var wbout = XLSX.write(wb, {
//     bookType: bookType,
//     bookSST: false,
//     type: "binary"
//   });
//   saveAs(
//     new Blob([s2ab(wbout)], {
//       type: "application/octet-stream"
//     }),
//     `${filename}.${bookType}`
//   );
// }

/* eslint-disable */
import { saveAs } from "file-saver";
// import * as XLSX from "xlsx";
import * as XLSX from "xlsx-style";
// import XSU from "@/utils/xlsxStyle.utils";

function generateArray(table) {
  var out = [];
  var rows = table.querySelectorAll("tr");
  var ranges = [];
  for (var R = 0; R < rows.length; ++R) {
    var outRow = [];
    var row = rows[R];
    var columns = row.querySelectorAll("td");
    for (var C = 0; C < columns.length; ++C) {
      var cell = columns[C];
      var colspan = cell.getAttribute("colspan");
      var rowspan = cell.getAttribute("rowspan");
      var cellValue = cell.innerText;
      if (cellValue !== "" && cellValue == +cellValue) cellValue = +cellValue;

      //Skip ranges
      ranges.forEach(function(range) {
        if (
          R >= range.s.r &&
          R <= range.e.r &&
          outRow.length >= range.s.c &&
          outRow.length <= range.e.c
        ) {
          for (var i = 0; i <= range.e.c - range.s.c; ++i) outRow.push(null);
        }
      });

      //Handle Row Span
      if (rowspan || colspan) {
        rowspan = rowspan || 1;
        colspan = colspan || 1;
        ranges.push({
          s: {
            r: R,
            c: outRow.length
          },
          e: {
            r: R + rowspan - 1,
            c: outRow.length + colspan - 1
          }
        });
      }

      //Handle Value
      outRow.push(cellValue !== "" ? cellValue : null);

      //Handle Colspan
      if (colspan) for (var k = 0; k < colspan - 1; ++k) outRow.push(null);
    }
    out.push(outRow);
  }
  return [out, ranges];
}

function datenum(v, date1904) {
  if (date1904) v += 1462;
  var epoch = Date.parse(v);
  return (epoch - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1000);
}

function sheet_from_array_of_arrays(data, opts) {
  var ws = {};
  var range = {
    s: {
      c: 10000000,
      r: 10000000
    },
    e: {
      c: 0,
      r: 0
    }
  };
  for (var R = 0; R != data.length; ++R) {
    for (var C = 0; C != data[R].length; ++C) {
      if (range.s.r > R) range.s.r = R;
      if (range.s.c > C) range.s.c = C;
      if (range.e.r < R) range.e.r = R;
      if (range.e.c < C) range.e.c = C;
      var cell = {
        v: data[R][C]
      };
      // if (cell.v == null) continue;
      if (cell.v == null) cell.v = "";
      var cell_ref = XLSX.utils.encode_cell({
        c: C,
        r: R
      });

      if (typeof cell.v === "number") cell.t = "n";
      else if (typeof cell.v === "boolean") cell.t = "b";
      else if (cell.v instanceof Date) {
        cell.t = "n";
        cell.z = XLSX.SSF._table[14];
        cell.v = datenum(cell.v);
      } else cell.t = "s";

      ws[cell_ref] = cell;
    }
  }
  if (range.s.c < 10000000) ws["!ref"] = XLSX.utils.encode_range(range);
  return ws;
}

function Workbook() {
  if (!(this instanceof Workbook)) return new Workbook();
  this.SheetNames = [];
  this.Sheets = {};
}

function s2ab(s) {
  var buf = new ArrayBuffer(s.length);
  var view = new Uint8Array(buf);
  for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xff;
  return buf;
}

export function export_table_to_excel(id) {
  var theTable = document.getElementById(id);
  var oo = generateArray(theTable);
  var ranges = oo[1];

  /* original data */
  var data = oo[0];
  var ws_name = "SheetJS";

  var wb = new Workbook(),
    ws = sheet_from_array_of_arrays(data);

  /* add ranges to worksheet */
  // ws['!cols'] = ['apple', 'banan'];
  ws["!merges"] = ranges;

  /* add worksheet to workbook */
  wb.SheetNames.push(ws_name);
  wb.Sheets[ws_name] = ws;

  var wbout = XLSX.write(wb, {
    bookType: "xlsx",
    bookSST: false,
    type: "binary"
  });

  saveAs(
    new Blob([s2ab(wbout)], {
      type: "application/octet-stream"
    }),
    "test.xlsx"
  );
}
export function export_json_to_excel(
  {
    multiHeader = [],
    header,
    data,
    filename,
    merges = [],
    autoWidth = true,
    autoHight = true,
    isSettingFirst = true, //默认第一行设置默认宽度
    bookType = "xlsx",
    textStyle,
    tHeaderStyle,
    staticColumnsFunc,
    // lastMergeStyle,
    removeCellBorder = []
  } = {}
) {
  /* original data */
  filename = filename || "excel-list";
  data = [...data];
  data.unshift(header);
  textStyle = [...textStyle];
  tHeaderStyle = [...tHeaderStyle];

  for (let i = multiHeader.length - 1; i > -1; i--) {
    data.unshift(multiHeader[i]);
  }
  var ws_name = "SheetJS";
  var wb = new Workbook(),
    ws = sheet_from_array_of_arrays(data);
  if (merges.length > 0) {
    if (!ws["!merges"]) ws["!merges"] = [];
    merges.forEach(item => {
      ws["!merges"].push(XLSX.utils.decode_range(item));
    });
  }
  // 目前没法使用，原因不详
  // ws["!freeze"] = {
  //   xSplit: "1", ySplit: "1",
  //   topLeftCell: "A1", activePane: "bottomRight", state: "frozen" }
  console.log("isSettingFirst", isSettingFirst);
  if (autoWidth) {
    /*设置worksheet每列的最大宽度*/
    const colWidth = data.map(row =>
      row.map((val, index) => {
        /*先判断是否为null/undefined*/
        if (val == null) {
          return {
            wch: 10
          };
        } else if (index === 0 && isSettingFirst) {
          return {
            wch: val.toString().length
          };
        } else if (val.toString().charCodeAt(0) > 255) {
          /*再判断是否为中文*/
          return {
            wch: val.toString().length * 3
          };
        } else {
          return {
            wch: val.toString().length * 2
          };
        }
      })
    );
    console.log("colWidth", colWidth);
    /*以第一行为初始值*/
    let result = colWidth[0];
    for (let i = 1; i < colWidth.length; i++) {
      for (let j = 0; j < colWidth[i].length; j++) {
        if (result[j]["wch"] < colWidth[i][j]["wch"]) {
          result[j]["wch"] = colWidth[i][j]["wch"];
        }
      }
    }
    console.log("result", result);
    ws["!cols"] = result;
  }
  if (autoHight) {
    /*设置worksheet每行的最大高度*/
    const rowWidth = data.map((row, index) => {
      if (index === 0) {
        return {
          hch: 20
          // hch: 40
        };
      } else {
        return {
          hch: 20
        };
      }
    });
    ws["!rows"] = rowWidth;
  }
  /* add worksheet to workbook */
  wb.SheetNames.push(ws_name);
  wb.Sheets[ws_name] = ws;
  var dataInfo = wb.Sheets[wb.SheetNames[0]];
  // Object.keys(dataInfo).forEach(key => {
  //   if(key !== '!cols' && key !== '!merges' && key !== '!ref') {
  //     staticColumnsStyle.forEach(item => {
  //       // 例:只能匹配A字母开头以一个或多个数字结尾的字符串
  //       // 此处避免A1B1这种情况
  //       let reg = new RegExp("^" + item + "[0-9]+$")
  //       if(key.indexOf(item)> -1 && reg.test(key)) {
  //         dataInfo[key].s = textStyle[1];
  //         if(tHeaderStyle.includes(key)) {
  //           dataInfo[key].s = textStyle[2];
  //         }
  //       } else {
  //         if(key !== '!ref') {
  //           if(tHeaderStyle.includes(key)) {
  //             dataInfo[key].s = textStyle[2];
  //           } else {
  //             dataInfo[key].s = textStyle[0];
  //           }
  //         }
  //       }
  //     })
  //   }
  // })
  // 最终的实现
  // 实现思想
  // 将动态或的判断语句通过一个props通信传递过来
  // 避免多个页面逻辑冲突

  Object.keys(dataInfo).forEach(key => {
    if (
      key !== "!cols" &&
      key !== "!merges" &&
      key !== "!freeze" &&
      key !== "!rows" &&
      key !== "!ref" &&
      staticColumnsFunc(key)
    ) {
      dataInfo[key].s = textStyle[1];
      if (tHeaderStyle.includes(key)) {
        dataInfo[key].s = textStyle[2];
      }
    } else {
      if (
        key !== "!ref" &&
        key !== "!cols" &&
        key !== "!freeze" &&
        key !== "!merges" &&
        key !== "!rows"
      ) {
        if (tHeaderStyle.includes(key)) {
          dataInfo[key].s = textStyle[2];
        } else {
          dataInfo[key].s = textStyle[0];
        }
      }
    }
  });
  // dataInfo[lastMergeStyle].s = textStyle[4];
  // merges.forEach(merge => {
  //   dataInfo[merge.split(":")[0]].s = textStyle[2];
  // });
  // removeCellBorder.forEach(item => {
  //   dataInfo[item].s = textStyle[5];
  // });
  // dataInfo["A1"].s = textStyle[3];
  var wbout = XLSX.write(wb, {
    bookType: bookType,
    bookSST: false,
    type: "binary"
  });
  saveAs(
    new Blob([s2ab(wbout)], {
      type: "application/octet-stream"
    }),
    `${filename}.${bookType}`
  );
}
