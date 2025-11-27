/**
 * 文件图标
 */
// getFileIconByExt
const fileIconList = {
  'doc': 'attach-icon-doc.svg',
  'docx': 'attach-icon-docx.svg',
  'htm': 'attach-icon-htm.svg',
  'html': 'attach-icon-html.svg',
  'jpeg': 'attach-icon-jpeg.svg',
  'jpg': 'attach-icon-jpg.svg',
  'pdf': 'attach-icon-pdf.svg',
  'png': 'attach-icon-png.svg',
  'ppt': 'attach-icon-ppt.svg',
  'pptx': 'attach-icon-pptx.svg',
  'txt': 'attach-icon-txt.svg',
  'xls': 'attach-icon-xls.svg',
  'xlsx': 'attach-icon-xlsx.svg',
}
const otherFile = 'attach-icon-file.svg'
const serverUrl = '/static/img'

export default function (extName) {
  return `${serverUrl}/${(fileIconList[extName] || otherFile)}`
}
