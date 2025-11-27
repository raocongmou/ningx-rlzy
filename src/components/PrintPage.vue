<template>
  <div class="lodop-print-page" :style="pageStyle">
    <div class="lodop-print-page__body" :style="bodyStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PrintPage',
  props: {
    horizontal: Boolean,
    padding: {
      type: Array,
      default: () => [5, 7],
    },
  },
  computed: {
    pageStyle () {
      return this.horizontal
        ? {
          width: '289mm',
          height: '202mm',
          padding: '7mm 5mm',
        }
        : {
          width: '202mm',
          height: '289mm',
          padding: '5mm 7mm',
        }
    },
    bodyStyle () {
      let w
      // let h
      if (this.horizontal) {
        // h = 202 - (7 * 2)
        w = 287
      } else {
        // h = 289 - (5 * 2)
        w = 200
      }
      // eslint-disable-next-line
      let pY, pX
      if (this.horizontal) {
        pY = this.padding[1]
        pX = this.padding[0]
      } else {
        pY = this.padding[0]
        pX = this.padding[1]
      }
      return {
        padding: `2mm ${pX}mm 0 ${pX}mm`,
        width: `${w}mm`,
        height: `auto`,
        overflow: 'visible',
        // 'background-color': 'green'
      }
    },
  },
}
</script>
