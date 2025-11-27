import { uniqueId } from './commonFn'

const uploadAction = process.env.UPLOAD_API
const defaultAccept = {
  'image': {
    title: 'Images',
    extensions: 'gif,jpg,jpeg,png,bmp',
    mimeTypes: 'image/gif,image/jpg,image/jpeg,image/png,image/bmp'
  },
  'file': {
    title: 'file',
    extensions: 'gif,jpg,jpeg,png,bmp,txt,pdf,doc,docx,ppt,pptx,zip,rar,xls,xlsx,htm,html',
    // mimeTypes: 'image/gif,image/jpg,image/jpeg,image/png,image/bmp'
  }
}

/**
 *
 * @param {Object} pickBtnEl    指定选择文件的按钮容器
 * @param {object} sendFormEl   发送消息表单Form 元素(用于获取发送目标，实现发送图片预览与进度显示)
 * @returns {object}
 * @constructor
 */
function uploadPhotoInit (pickBtnEl, sendFormEl, options = {}) {
  const defaultOptions = Object.assign({
    type: 'image', // image|file上传图片或者文件
    name: 'file',
    action: uploadAction,
    headers: {},
    data: {},
    dnd: sendFormEl, // 指定Drag And Drop拖拽的容器
    paste: window.document.body, // 通过粘贴来添加截屏的图片
  }, options)

  const WebUploader = window['WebUploader']
  // 缩放倍数
  const ratio = 5
  // 缩略图大小比例
  const thumbnailWidth = 1 / ratio
  const thumbnailHeight = 1 / ratio

  if (!WebUploader) {
    return false
  }

  let callback = {
    fileQueued: function () {
    },
    uploadProgress: function () {
    },
    uploadSuccess: function () {
    },
    uploadError: function () {
    },
    uploadComplete: function () {
    }
  }

  let uploader = WebUploader.create({
    // 选完文件后，是否自动上传。
    auto: true,

    // 文件上传请求的参数表，每次发送都会发送此对象中的参数
    formData: {
      ...defaultOptions.data
    },

    // 设置文件上传域的name
    fileVal: defaultOptions.name,

    // 是否已二进制的流的方式发送文件
    // sendAsBinary: true,

    // 文件接收服务端。
    server: defaultOptions.action,

    // 指定Drag And Drop拖拽的容器
    dnd: defaultOptions.dnd,

    // 指定监听paste事件的容器，此功能为通过粘贴来添加截屏的图片
    paste: defaultOptions.paste,

    // 选择文件的按钮。可选。
    // 内部根据当前运行是创建，可能是input元素，也可能是flash.
    pick: pickBtnEl,

    // 限制单个文件大小10M = 10*1024*1024
    fileSingleSizeLimit: 5 * 1024 * 1024,

    // 只允许选择图片文件。
    accept: defaultOptions.type === 'image' ? defaultAccept.image : defaultAccept.file,

    thumb: {
      // 是否允许放大，如果想要生成小图的时候不失真，此选项应该设置为false.
      allowMagnify: false,
      // 是否允许裁剪。
      crop: false,
    }

  })

  // 添加header
  uploader.on('uploadBeforeSend', function (object, data, headers) {
    Object.assign(headers, defaultOptions.headers)
  })

  // 当文件被加入队列之前触发
  uploader.on('beforeFileQueued', function (file) {
  })

  // 文件拖入时回调
  uploader.on('dndAccept', function (items) {
  })

  // 当有文件添加进来的时-生成预览消息
  uploader.on('fileQueued', function (file) {
    // 附件Json
    let attach = {
      'name': file.name, // 文件名称
      'url': '', // 文件路径
      'type': file.type, // 文件媒体类型
      'ext': file.ext, // 文件扩展名
      'size': file.size, // 文件大小
      'pixel': '0x0', // 图片像素大小(width)x(height), 如：400x300
    }

    // 消息Json
    let msg = {
      id: uniqueId(),
      chatId: sendFormEl.querySelector('.js-field-groupNo').value,
      taskCode: sendFormEl.querySelector('.js-field-taskCode').value,
      type: defaultOptions.type,
      content: attach,
      // 记录状态
      progress: 1
    }

    file.key = msg.id
    file.json = msg // 保存消息json数据

    // 创建缩略图
    // 如果为非图片文件，可以不用调用此方法。
    // thumbnailWidth x thumbnailHeight 为 100 x 100
    uploader.makeThumb(file, function (error, src) {
      if (!error) {
        attach['pixel'] = [file._info.width, file._info.height].join('x') // 获取图片宽高
        msg.content = attach
        msg.thumb = src
      }
      // 回调
      callback.fileQueued(Object.assign({}, msg))
    }, thumbnailWidth, thumbnailHeight)
  })

  // 文件上传过程中创建进度条实时显示。
  uploader.on('uploadProgress', function (file, percentage) {
    file.json.progress = percentage * 100
    // 回调
    callback.uploadProgress(Object.assign({}, file.json))
  })

  // 文件上传成功，给item添加成功class, 用样式标记上传成功。
  uploader.on('uploadSuccess', function (file, response) {
    if (+response.code === 1) {
      const d = response.data
      file.json.thumb = d.fileAddr
      file.json.progress = 100

      const fileInfo = file.json.content

      const content = {
        'name': d.originalFilename, // 文件名称
        'url': d.fileAddr, // 文件路径
        'type': file.type, // 文件媒体类型
        'ext': file.ext, // 文件扩展名
        'size': d.fileSize, // 文件大小
        'pixel': fileInfo.pixel, // 图片像素大小(width)x(height), 如：400x300
      }
      // file.json.content = content
      // 回调
      callback.uploadSuccess(Object.assign({}, file.json), content)
    } else {
      file.json.progress = 0
      callback.uploadError(Object.assign({}, file.json), response)
    }
  })

  // 文件上传失败，显示上传出错。
  uploader.on('uploadError', function (file) {
    // alert('上传失败!')
    file.json.progress = 0
    callback.uploadError(Object.assign({}, file.json))
  })

  // 完成上传完了，成功或者失败，先删除进度条。
  uploader.on('uploadComplete', function (file) {
    /* $( '#'+file.key ).find('.progress').remove(); */
    // 上传完成后从queue移除（可重复上传同一个文件）
    uploader.removeFile(file, true)
  })

  /**
   * 验证文件格式以及文件大小
   */
  uploader.on('error', function (type) {
    switch (type) {
      case 'Q_TYPE_DENIED' :
        alert(`请上传${defaultAccept[defaultOptions.type].extensions}格式文件`)
        break
      case 'Q_EXCEED_SIZE_LIMIT':
        alert('队列中总文件大小不能超过10M')
        break
      case 'F_EXCEED_SIZE':
        alert('文件大小不能超过5M')
        break
      default:
        alert('上传出错！请检查后重新上传！错误代码' + type)
    }
  })

  // 设置回调方法
  function setEvent (eventName, fn) {
    callback[eventName] = fn
  }

  return {
    instance: uploader,
    on: setEvent
  }
}

export default uploadPhotoInit
