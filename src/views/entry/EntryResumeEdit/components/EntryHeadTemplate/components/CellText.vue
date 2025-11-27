<template>
  <dl :class="{'print-cell-text':true, 'inline': inline}">
    <dt v-if="label">
      <span class="print-text-tit">{{ label }}</span>
      <span class="print-text-tit-txt">{{ value }}</span>
    </dt>
    <dd style="min-height: 1em"><slot>&nbsp;</slot></dd>
  </dl>
</template>

<script>
export default {
  name: 'TCell',
  props: {
    inline: Boolean,
    label: String,
    value: String
  }
}
</script>
