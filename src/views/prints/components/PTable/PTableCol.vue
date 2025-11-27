<template>
  <td class="td" :style="widthStyle">
    <CellText
      v-if="label"
      style="position: relative"
      :label="label"
      :value="value"
      :inline="inline"
    >
      <slot></slot>
    </CellText>
    <div
      v-else
      style="position: relative"
    >
      <slot></slot>
    </div>
  </td>
</template>

<script>
import CellText from '../CellText'

export default {
  name: 'PTableCol',
  components: {
    CellText,
  },
  props: {
    inline: Boolean,
    height: [Number, String],
    width: [Number, String],
    label: String,
    value: String,
  },
  computed: {
    widthStyle () {
      const h = this.height || this.$parent.height
      return { width: this.width + 'mm', height: h + 'mm' }
    },
  },
}
</script>
