<template>
  <dl class="field-item">
    <dt v-if="title" class="tit">{{ title }}</dt>
    <dt v-if="label">{{ label }}：</dt>
    <dd v-if="value">{{ value }}</dd>
  </dl>
</template>

<script>
export default {
  // functional: true,
  props: {
    title: String,
    label: String,
    value: [String, Number]
  }
}
</script>

<style lang="scss" scoped>
.field-item {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;

  &, dt, dd {
    margin: 0;
  }
  dt, dd {
    width: 100%;
  }

  dt {
    padding-right: 6px;
  }
  .tit{
    font-weight: bold;
  }
}
</style>
