<template>
  <nav class="taskbar-nav taskbar-nav--fill">
    <a
      v-for="(item, index) in list"
      :key="index"
      class="taskbar-nav__link"
      :class="active(item.label)"
      @click.prevent="handleActive(item.label)"
    >{{item.text}}</a>
  </nav>
</template>
<script>
export default {
  name: 'TaskbarNav',
  props: {
    value: [String, Number],
    list: {
      type: Array,
      default: () => []
    },
  },
  data () {
    return {
      activeIndex: this.value || '',
    }
  },
  computed: {
    active () {
      return (id) => {
        return id === this.activeIndex ? 'active' : ''
      }
    }
  },
  watch: {
    list (v) {
      if (this.activeIndex === '' && v && v.length > 0) {
        this.activeIndex = v[0].label
      } else {
        this.activeIndex = ''
      }
      this.handleActive(this.activeIndex)
    },
    value (v) {
      this.activeIndex = v
    }
  },
  methods: {
    handleActive (id) {
      this.activeIndex = id
      this.$emit('input', id)
      this.$emit('change', id)
    }
  }
}
</script>

<style lang="scss">
@import "~@/styles/variables.scss";

.taskbar-nav {
  display: flex;
  flex-wrap: wrap;
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;

  & + .taskbar-nav {
    margin-top: 10px;
  }
}

.taskbar-nav__link {
  display: block;
  text-align: center;
  padding: .5em 1em;

  &:hover {
    color: $--color-primary;
  }
}

.taskbar-nav--group {
  .taskbar-nav__link {
    border: 1px solid #ccc;
    background-color: #fff;

    &:first-child {
      border-radius: 5px 0 0 5px;
    }

    &:last-child {
      border-radius: 0 5px 5px 0;
    }

    & + .taskbar-nav__link {
      border-left: 0;
    }
  }

  .taskbar-nav__link.active {
    border-color: transparent;
    color: #fff;
    background-color: $--color-primary;
  }
}

.taskbar-nav--tab {
  .taskbar-nav__link {
    &.active {
      color: $--color-primary;
      border-bottom: 2px solid $--color-primary;
    }
  }
}

.taskbar-nav--fill .taskbar-nav__link {
  flex: 1 1 auto;
}

</style>
