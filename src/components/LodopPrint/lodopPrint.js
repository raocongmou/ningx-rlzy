function addPrintPage (LODOP, css, content, orientation) {
  LODOP.ADD_PRINT_HTM('5mm', '5mm', 'RightMargin:0', 'BottomMargin:0mm', generatePrintPage(css, content, orientation))
}

/**
 * #=lodop打印
 * @param {string} title    - 打印标题
 * @param {string} css      - 样式
 * @param {string} content  - 打印内容（html字符串）
 * @param {boolean} [horizontal]  - 是否横版,默认"false"
 * @param {boolean} [pageSize]    - 是否显示页码，默认"true"
 * @returns {*}
 */
export function lodopPrint (
  {
    title,
    css,
    content,
    horizontal,
    pageSize,
  },
) {
  pageSize = pageSize !== false
  const showMode = horizontal ? 2 : 1
  const orientation = horizontal ? 'landscape' : 'portrait'
  /* eslint-disable no-undef */
  try {
    const LODOP = getLodop()
    if (LODOP) {
      LODOP.PRINT_INIT(title)
      LODOP.SET_PRINT_PAGESIZE(showMode, 0, 0, 'A4')
      LODOP.SET_PRINT_MODE('POS_BASEON_PAPER', true)

      if (showMode === 2) {
        LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1)
        addPrintPage(LODOP, css, content, orientation)
        pageSize && LODOP.ADD_PRINT_TEXT('202mm', '138mm', '200', 'BottomMargin:5mm', '第#页 共&页')
        LODOP.SET_PRINT_STYLEA(0, 'ItemType', 2)
      } else {
        addPrintPage(LODOP, css, content, orientation)
        pageSize && LODOP.ADD_PRINT_TEXT('290mm', '92mm', '200', 'BottomMargin:5mm', '第#页 共&页')
        LODOP.SET_PRINT_STYLEA(0, 'ItemType', 2)
      }
      // LODOP.PRINT_DESIGN()
      return LODOP
    } else {
      return null
    }
  } catch (e) {
    console.log('error==>', e)
  }
}

export function generatePrintPage (css, content, orientation = 'portrait') {
  const tags = 'col|img|base|meta|hr|br'
  content = (content || '').replace(new RegExp(`<(${tags})>`, 'g'), '<$1/>')
  content = content.replace(new RegExp(`<(${tags})(\\s[^<>]*)>`, 'g'), '<$1$2/>')
  let htmlString = `<!DOCTYPE html>
  <html lang="zh-CN" style="width: 100%;margin: 0;padding: 0">
  <head>
    <meta charset="utf-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
    <meta name="renderer" content="webkit"/>
    <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
    <style>${css}</style>
    <style>
    @media print {
      * {
        font-family: "Microsoft YaHei";
      }
    }
    @page {
      size: A4 ${orientation};
      margin: 5mm;
    }
    </style>
  </head>
  <body style="width: 100%; margin: 0;padding: 0;">
    ${content}
  </body>
  </html>`
  htmlString = htmlString.replace(/[\n\r]/g, '')
  return htmlString
}

/**
 * 通过新窗口预览打印页面
 * @param html
 */
export function previewPrintPageByNewWindow (html) {
  const viewWindow = window.open('')
  viewWindow.document.write(html)
  viewWindow.focus()
}
