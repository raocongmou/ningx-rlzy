<template>
  <div>
    <slot :value="value"></slot>
  </div>
</template>
<script>
export default {
  name: 'XScoped',
  // functional: true,
  props: {
    value: [Number, String, Boolean, Object, Array]
  },
  /*
  render (h, context) {
    console.log(h('slot', {
      props: context.props
    }, context.children))
    return h('slot', {
      props: context.props
    }, context.children)
  }
  */
}
</script>
