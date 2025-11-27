<template>
  <tr class="tr">
    <slot></slot>
  </tr>
</template>

<script>
export default {
  name: 'PTableRow',
  props: {
    height: [Number, String]
  }
}
</script>
