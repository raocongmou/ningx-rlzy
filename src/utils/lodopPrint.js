import cdn from '@/utils/cdn'

const LODOP_FUNCS = process.env.BASE_URL + `static/libs/lodop/LodopFuncs.js`
let isLodopLoad = false
cdn(LODOP_FUNCS).then(() => {
  isLodopLoad = true
})

/**
 * #=lodop打印
 * @param {string} title    - 打印标题
 * @param {string} css      - 样式
 * @param {string} content  - 打印内容（html字符串）
 * @param {number} [showMode]  - 1:竖版(默认)，2：横版
 * @param {boolean} [pageSize] - 是否显示页码，默认"true"
 * @param {boolean} [singleTable] - 是否单表打印，默认"false"
 * @returns {*}
 */
export function initPrint (
  {
    title,
    css,
    content,
    showMode,
    pageSize,
    singleTable
  },
) {
  showMode = showMode || 1
  pageSize = pageSize !== false
  if (!isLodopLoad) {
    alert('打印控件没有加载完成,请刷新一下页面再试试')
  }
  /* eslint-disable no-undef */
  const LODOP = getLodop()
  if (LODOP) {
    let prnHtml = `<!DOCTYPE html>
    <html lang="zh-CN" style="width: 100%;margin: 0;padding: 0">
    <head>
      <meta charset="utf-8">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <meta name="renderer" content="webkit">
      <meta name="viewport" content="width=device-width,initial-scale=1.0">
      <style>${css}</style>
    </head>
    <body style="width: 100%; margin: 0;padding: 0;">
      ${content}
    </body>
    </html>`

    // LODOP.PRINT_INIT(title)
    if (showMode === 1) {
      LODOP.PRINT_INITA(0, 0, '210mm', '297mm', title)
    } else {
      LODOP.PRINT_INITA(0, 0, '297mm', '210mm', title)
    }
    LODOP.SET_PRINT_PAGESIZE(showMode, 0, 0, 'A4')
    LODOP.SET_PRINT_MODE('POS_BASEON_PAPER', true)
    if (showMode === 2) {
      LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1)
      if (singleTable) {
        LODOP.ADD_PRINT_TABLE('5mm', '5mm', 'RightMargin:5mm', 'BottomMargin:10mm', prnHtml)
      } else {
        LODOP.ADD_PRINT_HTM('5mm', '5mm', 'RightMargin:5mm', '200mm', prnHtml)
      }
      pageSize && LODOP.ADD_PRINT_TEXT('200mm', '140mm', '200', 'BottomMargin:5mm', '第#页 共&页')
    } else {
      if (singleTable) {
        LODOP.ADD_PRINT_TABLE('5mm', '5mm', 'RightMargin:5mm', 'BottomMargin:10mm', prnHtml)
      } else {
        LODOP.ADD_PRINT_HTM('5mm', '5mm', 'RightMargin:5mm', 'BottomMargin:5mm', prnHtml)
      }
      pageSize && LODOP.ADD_PRINT_TEXT('290mm', '96mm', '200', 'BottomMargin:5mm', '第#页 共&页')
    }
    LODOP.SET_PRINT_STYLEA(0, 'ItemType', 2)
    // LODOP.PRINT_DESIGN();
    return LODOP
  } else {
    return null
  }
}

/**
 * #=lodop导出文件
 * @param {string} title    - 打印标题
 * @param {string} css      - 样式
 * @param {string} content  - 打印内容（html字符串）
 * @returns {*}
 */
export function saveToFile (
  {
    title,
    css,
    content,
    fileName
  },
) {
  const LODOP = getLodop()
  if (LODOP) {
    let prnHtml = `<!DOCTYPE html>
    <html lang="zh-CN" style="width: 100%;margin: 0;padding: 0">
    <head>
      <meta charset="utf-8">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <meta name="renderer" content="webkit">
      <meta name="viewport" content="width=device-width,initial-scale=1.0">
      <style>${css}</style>
    </head>
    <body style="width: 100%; margin: 0;padding: 0;">
      ${content}
    </body>
    </html>`

    LODOP.PRINT_INIT(title)
    LODOP.ADD_PRINT_TABLE(100, 20, 500, 80, prnHtml)
    const fileSuffix = fileName.split('.')[fileName.split('.').length - 1]
    if (fileSuffix === 'xls' || fileSuffix === 'xlsx') {
      LODOP.SET_SAVE_MODE('Orientation', 2)// Excel文件的页面设置：横向打印   1-纵向,2-横向;
      LODOP.SET_SAVE_MODE('PaperSize', 9)// Excel文件的页面设置：纸张大小   9-对应A4
      LODOP.SET_SAVE_MODE('Zoom', 90)// Excel文件的页面设置：缩放比例
      LODOP.SET_SAVE_MODE('CenterHorizontally', true)// Excel文件的页面设置：页面水平居中
      LODOP.SET_SAVE_MODE('CenterVertically', true)// Excel文件的页面设置：页面垂直居中
    }
    // LODOP.PRINT_DESIGN();
    LODOP.SAVE_TO_FILE(fileName)
  } else {
    return null
  }
}

const lodopPrint = {
  initPrint,
  saveToFile
}

export default lodopPrint
