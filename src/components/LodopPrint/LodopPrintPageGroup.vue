<template>
  <div
    class="lodop-print-page-group"
    :data-title="title"
    :data-orientation="orientation"
  >
    <slot></slot>
  </div>
</template>

<script>
export default {
  provide () {
    return {
      lodopPrintPageGroupOrientation: this.orientation,
    }
  },
  props: {
    title: String,
    orientation: {
      type: String,
      default: 'portrait', // [portrait, landscape]
    },
  },
}
</script>
