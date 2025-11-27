<template>
  <div class="lodop-print">
    <slot></slot>
  </div>
</template>
<script>
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Cdn from '@/utils/cdn'
import { htmlToPdf } from '@/api/entry/print'
import { lodopPrint, generatePrintPage, previewPrintPageByNewWindow } from './lodopPrint'

const LODOP_FUNCS = process.env.BASE_URL + `static/libs/lodop/LodopFuncs.js`

export default {
  name: 'LodopPrint',
  props: {
    title: String,
    printCss: String,
    pageGroupSelector: {
      type: String,
      default: '.lodop-print-page-group',
    },
    pageSelector: {
      type: String,
      default: '.lodop-print-page',
    },
  },
  data () {
    return {
      pages: [],
      LODOPS: [],
    }
  },
  methods: {
    /**
     * 获取要打印的页面
     * @param {number} orient -页面的打印方向(0：所有，1：纵向页面，2：横向页面)
     */
    _getPrintPages (orient = 0) {
      const list = Array.from(this.$el.querySelectorAll(this.pageSelector))
      return orient === 0 ? list : list.filter(el => {
        const isH = el.getAttribute('data-horizontal') === 'true'
        return (orient === 2 && isH) || (orient === 1 && !isH)
      })
    },
    _generatePrintQueue (pages = []) {
      pages = pages.length ? pages : this._getPrintPages()
      const printList = []
      let content = ''
      let horizontal = pages[0] && pages[0].getAttribute('data-horizontal') === 'true'
      let pageSize = pages[0] && pages[0].getAttribute('data-page-size') === 'true'
      let part = 0
      pages.forEach(el => {
        const elContent = el.children[0]
        const isH = el.getAttribute('data-horizontal') === 'true'
        if (horizontal === isH) {
          content += elContent.outerHTML
        } else {
          printList.push({
            title: this.title + (part ? `--part${part + 1}` : ''),
            css: this.printCss,
            content,
            horizontal,
            pageSize,
          })
          content = elContent.outerHTML
          part += 1
        }
        horizontal = isH
        pageSize = el.getAttribute('data-page-size') === 'true'
      })
      printList.push({
        title: this.title + (part ? `--part${part + 1}` : ''),
        css: this.printCss,
        content,
        horizontal,
        pageSize,
      })
      return printList
    },
    _createPrint (action, pages = []) {
      this.LODOPS = []
      const printQueue = this._generatePrintQueue(pages)
      printQueue.forEach(el => {
        const LODOP = lodopPrint(el)
        LODOP && LODOP[action]()
      })
      // this.LODOP.On_Return = this.handleOnReturn
    },
    _px2pm (d) {
      if (/windows|win32/i.test(navigator.userAgent)) {
        return Math.round(d * 25.4 / 96)
      } else {
        return Math.round(d * 25.4 / 72)
      }
    },
    print () {
      this._createPrint('PRINT')
    },
    /**
     * 打印预览(预览打印效果)
     * @param {number} orient -页面的打印方向(1：纵向页面，2：横向页面)
     */
    preview (orient = 1) {
      this._createPrint('PREVIEW', this._getPrintPages(orient))
    },
    /**
     * 打印预览(预览打印效果)
     * @param {number} orient -页面的打印方向(1：纵向页面，2：横向页面)
     */
    previewHtml (orient = 1) {
      const printQueue = this._generatePrintQueue(this._getPrintPages(orient))
      const el = printQueue[0]
      previewPrintPageByNewWindow(generatePrintPage(el.css, el.content, el.horizontal ? 'landscape' : 'portrait'))
    },

    downloadPDF: async function () {
      const pageGroup = Array.from(this.$el.querySelectorAll(this.pageGroupSelector))
      if (pageGroup.length) {
        for (let i = 0; i < pageGroup.length; i++) {
          const pages = Array.from(pageGroup[i].querySelectorAll(this.pageSelector))
          const title = pageGroup[i].getAttribute('data-title')
          const orientation = pageGroup[i].getAttribute('data-orientation')
          // eslint-disable-next-line new-cap
          const pdf = new jsPDF({
            orientation,
          })
          for (let i = 0; i < pages.length; i++) {
            if (i > 0) {
              pdf.addPage()
            }
            const page = pages[i]
            const pageContent = page.children[0]
            const canvas = await html2canvas(pageContent, {
              // foreignObjectRendering: true,
              scale: 2,
            })
            const pageData = canvas.toDataURL('image/jpeg', 1.0)
            pdf.addImage(pageData, 'JPEG', 5, 5, this._px2pm(pageContent.scrollWidth), this._px2pm(pageContent.scrollHeight))
          }
          pdf.save(`${title}.pdf`)
        }
      }
    },
    /**
     * 通过后端接口下载PDF
     * @returns {Promise<void>}
     */
    async downloadPDFByApi (fileName = '') {
      const printQueue = this._generatePrintQueue()
      if (printQueue.length) {
        const htmlStringList = []
        printQueue.forEach(el => {
          htmlStringList.push(generatePrintPage(el.css, el.content, el.horizontal ? 'landscape' : 'portrait'))
        })
        await htmlToPdf({
          htmlString: htmlStringList,
          fileName: fileName,
        })
      }
    },
    handleOnReturn (taskId, value) {
      console.log(taskId, value)
    },
  },
  created () {
    Cdn(LODOP_FUNCS).then(() => {
      console.log('LODOP加载完成')
    })
  },
}
</script>
