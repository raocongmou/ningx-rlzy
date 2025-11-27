var CreatedOKLodop7766 = null, CLodopIsLocal
var protocol = window.location.protocol // https 协议使用不同的端口和下载资源
var baselocation = window.location.origin

// ====判断是否需要 Web打印服务CLodop:===
// ===(不支持插件的浏览器版本需要用它)===
function needCLodop () {
  try {
    var ua = navigator.userAgent
    if (ua.match(/Windows\sPhone/i)) {
      return true
    }
    if (ua.match(/iPhone|iPod|iPad/i)) {
      return true
    }
    if (ua.match(/Android/i)) {
      return true
    }
    if (ua.match(/Edge\D?\d+/i)) {
      return true
    }

    var verTrident = ua.match(/Trident\D?\d+/i)
    var verIE = ua.match(/MSIE\D?\d+/i)
    var verOPR = ua.match(/OPR\D?\d+/i)
    var verFF = ua.match(/Firefox\D?\d+/i)
    var x64 = ua.match(/x64/i)
    if ((!verTrident) && (!verIE) && (x64)) {
      return true
    } else if (verFF) {
      verFF = verFF[0].match(/\d+/)
      if ((verFF[0] >= 41) || (x64)) {
        return true
      }
    } else if (verOPR) {
      verOPR = verOPR[0].match(/\d+/)
      if (verOPR[0] >= 32) {
        return true
      }
    } else if ((!verTrident) && (!verIE)) {
      var verChrome = ua.match(/Chrome\D?\d+/i)
      if (verChrome) {
        verChrome = verChrome[0].match(/\d+/)
        if (verChrome[0] >= 41) {
          return true
        }
      }
    }
    return false
  } catch (err) {
    return true
  }
}

// ====页面引用CLodop云打印必须的JS文件,用双端口(8000和18000）避免其中某个被占用：====
if (needCLodop()) {
  var src1 = protocol === 'https' ? 'http://localhost:8443/CLodopfuncs.js?priority=1' : 'http://localhost:8000/CLodopfuncs.js?priority=1'
  var src2 = protocol === 'https' ? 'http://localhost:8444/CLodopfuncs.js?priority=0' : 'http://localhost:18000/CLodopfuncs.js?priority=0'

  var head = document.head || document.getElementsByTagName('head')[0] || document.documentElement
  var oscript = document.createElement('script')
  oscript.src = src1
  head.insertBefore(oscript, head.firstChild)
  oscript = document.createElement('script')
  oscript.src = src2
  head.insertBefore(oscript, head.firstChild)
  CLodopIsLocal = !!((src1 + src2).match(/\/\/localho|\/\/127.0.0./i))
}

// ====获取LODOP对象的主过程：====
function getLodop (oOBJECT, oEMBED) {
  var fileBaseUrl = baselocation + '/static/libs/lodop/'
  var clodopExeName = protocol === 'https' ? 'CLodop_Setup_for_Win32NT_https_3.080Extend' : 'CLodop_Setup_for_Win32NT_3.080.exe'
  var strHtmInstall = '<br><font color=\'#FF00FF\'>打印控件未安装!点击这里<a style="color: #2573a7" href=\'' + fileBaseUrl + 'install_lodop32.exe\' target=\'_self\'>【执行安装】</a>,安装后请刷新页面或重新进入。</font>'
  var strHtmUpdate = '<br><font color=\'#FF00FF\'>打印控件需要升级!点击这里 <a style="color: #2573a7" href=\'' + fileBaseUrl + 'install_lodop32.exe\' target=\'_self\'>【执行升级】</a>,升级后请重新进入。</font>'
  var strHtm64_Install = '<br><font color=\'#FF00FF\'>打印控件未安装!点击这里<a style="color: #2573a7" href=\'' + fileBaseUrl + 'install_lodop64.exe\' target=\'_self\'>【执行安装】</a>,安装后请刷新页面或重新进入。</font>'
  var strHtm64_Update = '<br><font color=\'#FF00FF\'>打印控件需要升级!点击这里<a style="color: #2573a7" href=\'' + fileBaseUrl + 'install_lodop64.exe\' target=\'_self\'>【执行升级】</a>,升级后请重新进入。</font>'
  var strHtmFireFox = '<br><br><font color=\'#FF00FF\'>（注意：如曾安装过Lodop旧版附件npActiveXPLugin,请在【工具】->【附加组件】->【扩展】中先卸它）</font>'
  var strHtmChrome = '<br><br><font color=\'#FF00FF\'>(如果此前正常，仅因浏览器升级或重安装而出问题，需重新执行以上安装）</font>'
  var strCLodopInstall_1 = '<br><font color=\'#FF00FF\'>Web打印服务CLodop未安装启动，点击这里<a style="color: #2573a7" href=\'' + fileBaseUrl + clodopExeName + '\' target=\'_self\'>【下载执行安装】</a>'
  var strCLodopInstall_2 = '<br>（若此前已安装过，可点这里<a style="color: #2573a7" href=\'CLodop.protocol:setup\' target=\'_self\'>【直接再次启动】</a>）'
  var strCLodopInstall_3 = '，成功后请<a href="javascript:location.reload()">【刷新本页面】</a>。</font>'
  var strCLodopUpdate = '<br><font color=\'#FF00FF\'>Web打印服务CLodop需升级!点击这里<a style="color: #2573a7" href=\'' + fileBaseUrl + clodopExeName + '\' target=\'_self\'>【执行升级】</a>,升级后请<a style="color: #2573a7" href="javascript:location.reload()">【刷新页面】</a>。</font>'
  var LODOP
  try {
    var ua = navigator.userAgent
    var isIE = !!(ua.match(/MSIE/i)) || !!(ua.match(/Trident/i))
    if (needCLodop()) {
      try {
        LODOP = getCLodop()
      } catch (err) {
      }
      if (!LODOP && document.readyState !== 'complete') {
        alert('网页还没下载完毕，请稍等一下再操作.')
        return
      }
      if (!LODOP) {
        setMessageBox(strCLodopInstall_1 + (CLodopIsLocal ? strCLodopInstall_2 : '') + strCLodopInstall_3)
        return
      } else {
        if (CLODOP.CVERSION < '3.0.6.0') {
          setMessageBox(strCLodopUpdate)
        }
        if (oEMBED && oEMBED.parentNode) {
          oEMBED.parentNode.removeChild(oEMBED)
        }
        if (oOBJECT && oOBJECT.parentNode) {
          oOBJECT.parentNode.removeChild(oOBJECT)
        }
      }
    } else {
      var is64IE = isIE && !!(ua.match(/x64/i))
      // =====如果页面有Lodop就直接使用，没有则新建:==========
      if (oOBJECT || oEMBED) {
        if (isIE) {
          LODOP = oOBJECT
        } else {
          LODOP = oEMBED
        }
      } else if (!CreatedOKLodop7766) {
        LODOP = document.createElement('object')
        LODOP.setAttribute('width', 0)
        LODOP.setAttribute('height', 0)
        LODOP.setAttribute('style', 'position:absolute;left:0px;top:-100px;width:0px;height:0px;')
        if (isIE) {
          LODOP.setAttribute('classid', 'clsid:2105C259-1E0C-4534-8141-A753534CB4CA')
        } else {
          LODOP.setAttribute('type', 'application/x-print-lodop')
        }
        document.documentElement.appendChild(LODOP)
        CreatedOKLodop7766 = LODOP
      } else {
        LODOP = CreatedOKLodop7766
      }
      // =====Lodop插件未安装时提示下载地址:==========
      if ((!LODOP) || (!LODOP.VERSION)) {
        if (ua.indexOf('Chrome') >= 0) {
          setMessageBox((is64IE ? strHtm64_Install : strHtmInstall) + strHtmChrome)
        }
        if (ua.indexOf('Firefox') >= 0) {
          setMessageBox((is64IE ? strHtm64_Install : strHtmInstall) + strHtmFireFox)
        }
        return LODOP
      }
    }
    if (LODOP.VERSION < '6.2.2.4') {
      if (!needCLodop()) {
        setMessageBox((is64IE ? strHtm64_Update : strHtmUpdate))
      }
      return LODOP
    }
    // ===如下空白位置适合调用统一功能(如注册语句、语言选择等):==

    LODOP.SET_LICENSES('珠海宏桥高科技有限公司', '8F63D2211510E7F385261178354C3F424FF', '珠海宏橋高科技有限公司', 'D3EE7207A6B4D2A1E54BA2D5578BD16EEB5')
    LODOP.SET_LICENSES('THIRD LICENSE', '', 'Zhuhai Hongqiao High-tech Co., Ltd.', '03A13D4A642F90313E1994652CD3023B485')

    // =======================================================
    return LODOP
  } catch (err) {
    alert('getLodop出错:' + err)
  }
}

function setMessageBox (msgStr) {
  var box = '<div style="position: fixed; left: 0; top:0; width: 100%; height: 100%; z-index: 3000">\n' +
    '      <div style="position: absolute; left: 0; top:0; width: 100%; height: 100%; opacity: .5; background: #000"></div>\n' +
    '      <div style="position: absolute; left: 0; top:0; width: 100%; height: 100%; overflow-y: auto">\n' +
    '        <div style="margin: 15vh auto; max-width: 640px">\n' +
    '          <div style="margin: 0 20px; min-height: 200px; background: #fff; border-radius: 2px; box-shadow: 0 1px 3px rgba(0,0,0,.5); ">\n' +
    '            <div style="padding:20px 20px 0; text-align: right">\n' +
    '              <button class="box-close-btn" type="button" title="关闭" style="border-radius: 20px; border: 1px solid #999; height: 26px; width: 26px; cursor: pointer; line-height: 1; font-size: 16px; outline: none;">X</button>\n' +
    '            </div>\n' +
    '            <div style="padding: 20px">\n' +
    msgStr +
    '            </div>\n' +
    '          </div>\n' +
    '        </div>\n' +
    '      </div>\n' +
    '    </div>'
  var boxObj = document.createElement('div')
  boxObj.innerHTML = box
  boxObj = boxObj.firstChild
  var closeBtn = boxObj.querySelector('.box-close-btn')
  document.body.appendChild(boxObj)

  closeBtn.onclick = function () {
    document.body.removeChild(boxObj)
  }
}
