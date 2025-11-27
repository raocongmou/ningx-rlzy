<template>
  <div
    class="lodop-print-page"
    style="box-sizing: border-box;"
    :data-horizontal="horizontal"
    :data-page-size="pageSize"
    :style="pageStyle">
    <div
      class="lodop-print-page__body"
      style="box-sizing: border-box; position: relative; font-family: 'Microsoft YaHei';color: #000;"
      :class="orientationClass"
      :style="bodyStyle">
      <slot></slot>
      <div
        style="position:absolute; left: 0;right:0; bottom: 0; text-align: center; padding:1mm 8mm 0 0"
        v-if="pageNum"
      >
        页码/页数：{{ pageNum }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LodopPrintPage',
  inject: {
    orientation: {
      from: 'lodopPrintPageGroupOrientation',
      default: 'portrait',
    },
  },
  props: {
    horizontal: {
      type: Boolean,
      default () {
        return this.orientation === 'landscape'
      },
    },
    width: {
      type: Number,
      default: 210,
    },
    height: {
      type: Number,
      default: 297,
    },
    pageSize: {
      type: Boolean,
      default: true,
    },
    pageNum: String,
    padding: {
      type: Array,
      default: () => [5, 7],
    },
    margin: {
      type: Array,
      default: () => [5, 5],
    },
  },
  computed: {
    orientationClass () {
      return this.orientation
    },
    pageStyle () {
      const padding = `${this.margin[0]}mm ${this.margin[1]}mm`
      return this.horizontal
        ? {
          width: this.height + 'mm',
          height: this.width + 'mm',
          padding,
        }
        : {
          width: this.width + 'mm',
          height: this.height + 'mm',
          padding,
        }
    },
    bodyStyle () {
      const tb = this.margin[0] * 2
      const lr = this.margin[1] * 2
      let h = this.horizontal ? this.width - (tb) : this.height - (tb)
      let w = this.horizontal ? this.height - (lr) : this.width - (lr)
      return {
        padding: `${this.padding[0]}mm ${this.padding[1]}mm 0 ${this.padding[1]}mm`,
        width: `${w}mm`,
        minHeight: `${h - 10}mm`,
        height: 'auto',
      }
    },
  },
  create () {
  },
}
</script>
