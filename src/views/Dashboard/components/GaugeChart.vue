<template>
  <div class="gauge-box">
    <canvas id="gauge" class="canvas-gauge" width="230" height="210"></canvas>
  </div>
</template>
<script>
export default {
  name: 'GaugeChart',
  data () {
    return {
      guageCanvas: null,
      option: {
        max: 180,
        min: 0,
        now: 0,
        title: '剩余核销时间',
        colorStyle: ['#DBECFE', '#7ABDFF', '#0775E2'],
        pointerImg: 'pointer1',
        unit: '天',
        defaultDeg: 0
      }
    }
  },
  methods: {
    getRads (deg) {
      return (Math.PI * deg) / 180
    },
    initRender (ctx, gauge, warning) {
      const arc = {
        x: this.guageCanvas.width / 2,
        y: this.guageCanvas.height / 2,
        r: 97
      }
      let w = this.guageCanvas.width
      let h = this.guageCanvas.height
      // 绘制中心底圆
      ctx.beginPath()
      ctx.lineWidth = 0
      ctx.fillStyle = warning ? '#FDE4E8' : gauge.colorStyle[0]
      ctx.arc(w / 2, h / 2, 55, 0, 2 * Math.PI, false)
      ctx.fill()

      // 绘制半圆弧
      ctx.beginPath()
      ctx.lineWidth = 14
      ctx.strokeStyle = warning ? '#FDE4E8' : gauge.colorStyle[0]
      ctx.lineCap = 'round'
      ctx.arc(arc.x, arc.y, arc.r, this.getRads(-180), this.getRads(0))
      ctx.stroke()

      // 绘制静态文字
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.fillStyle = '#666'
      ctx.fillText('0', 18, 130)
      ctx.fillText(gauge.max + '', 212, 130)
      ctx.fillStyle = '#333'
      ctx.fillText(gauge.title, 115, 190)
    },
    gaugeAnimation (ctx, option, aim) {
      let warning = this.option.now < this.option.min // 是否达到预警值
      let nowDeg = (this.option.now / this.option.max) * 180 < 0 ? 0 : (this.option.now / this.option.max) * 180 // 目标角度
      let step = nowDeg / 100
      const arc = {
        x: this.guageCanvas.width / 2,
        y: this.guageCanvas.height / 2,
        r: 97
      }
      let w = this.guageCanvas.width
      let h = this.guageCanvas.height
      if (this.option.defaultDeg <= (nowDeg - step)) {
        this.option.defaultDeg += step
        ctx.clearRect(0, 0, w, h) // 每次先清除画布
        this.initRender(ctx, this.option, warning)
        // 添加渐变色圆弧
        ctx.beginPath()
        ctx.lineWidth = 14
        let gr = ctx.createLinearGradient(7, 105, 203, 105)
        gr.addColorStop(0, warning ? '#FF7A8C' : this.option.colorStyle[1])
        gr.addColorStop(
          this.option.defaultDeg / 180,
          warning ? '#E20726' : this.option.colorStyle[2]
        )
        ctx.strokeStyle = gr
        ctx.lineCap = 'round'
        ctx.arc(
          arc.x,
          arc.y,
          arc.r,
          this.getRads(-180),
          this.getRads(this.option.defaultDeg - 180)
        )
        ctx.stroke()

        // 绘制圆弧上圆点
        ctx.save()
        ctx.beginPath()
        ctx.lineWidth = 0
        ctx.fillStyle = '#fff'
        ctx.translate(115, 105)
        ctx.rotate(this.getRads(this.option.defaultDeg))
        ctx.translate(-115, -105)
        ctx.arc(18, 105, 3, 0, 2 * Math.PI, false)
        ctx.fill()
        ctx.restore()

        // 绘制圆形指针 并旋转
        ctx.save()
        let img = document.getElementById(warning ? 'pointer3' : this.option.pointerImg)
        ctx.translate(115, 105)
        ctx.rotate(this.getRads(this.option.defaultDeg - 43)) // 图片资源相对原点本身有45度旋转;
        ctx.translate(-115, -105)
        ctx.drawImage(img, w / 2 - 48, h / 2 - 48, 90, 90)
        ctx.restore()

        // 显示当前数值
        ctx.font = '30px Arial'
        if (this.option.now > 9999) {
          ctx.font = '20px Arial'
        }
        ctx.fillStyle = '#fff'
        ctx.fillText(this.option.now, w / 2, h / 2 + 5)
        ctx.font = '12px Arial'
        ctx.fillText(this.option.unit, w / 2, h / 2 + 25)
        if (nowDeg === 0) {
          clearInterval(aim)
        }
      } else {
        clearInterval(aim)
      }
    }
  },
  created () {
    this.guageCanvas = document.getElementById('gauge')
  }
}
</script>
