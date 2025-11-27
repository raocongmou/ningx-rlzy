<template>
  <div ref="rightPanel" :class="{show: show}" class="rightPanel-container">
    <div ref="elMask" class="rightPanel-background" />
    <div class="rightPanel">
      <div
        class="rightPanel-btns"
        :style="{'top':buttonTop+'px'}"
        draggable="true"
        @dragstart="handleDragstart"
        @dragend="handleDragend"
      >
        <!-- <el-button
          class="handle-button"
          type="primary"
          title="后台任务列表"
          @click="show = !show"
        >
          <i :class="show ? 'el-icon-close' : 'el-icon-s-flag'" />
        </el-button> -->
        <!--        <el-button
                  class="handle-button"
                  title="减免税货物管理预警提示"
                  type="primary"
                  icon="el-icon-message-solid"
                />-->
      </div>
      <div class="rightPanel-items">
        <slot />
      </div>
    </div>
  </div>
</template>

<script>
import { addClass, removeClass } from '@/utils'

let buttonMoveY = 0

export default {
  name: 'RightPanel',
  props: {
    clickNotClose: {
      default: false,
      type: Boolean
    }
  },
  data () {
    return {
      buttonTop: 250,
      show: false
    }
  },
  watch: {
    show (value) {
      if (value && !this.clickNotClose) {
        this.addEventClick()
      }
      if (value) {
        addClass(document.body, 'showRightPanel')
      } else {
        removeClass(document.body, 'showRightPanel')
      }
    }
  },
  mounted () {
    this.insertToBody()
  },
  beforeDestroy () {
    const elx = this.$refs.rightPanel
    elx.remove()
  },
  methods: {
    addEventClick () {
      this.$refs.elMask.addEventListener('click', this.closeSidebar)
    },
    closeSidebar (evt) {
      // const parent = evt.target.closest('.rightPanel')
      // if (!parent) {
      this.show = false
      this.$refs.elMask.removeEventListener('click', this.closeSidebar)
      // }
    },
    insertToBody () {
      const elx = this.$refs.rightPanel
      const body = document.querySelector('body')
      body.insertBefore(elx, body.firstChild)
    },

    handleDrag (e) {
      console.log('handleDrag', e)
    },

    handleDragstart (e) {
      buttonMoveY = e.y
      console.log('handleDragstart', e)
    },

    handleDragend (e) {
      const maxY = e.target.offsetParent.offsetHeight - e.target.offsetHeight
      buttonMoveY = this.buttonTop + e.y - buttonMoveY
      this.buttonTop = buttonMoveY < 0 ? 0 : (buttonMoveY > maxY ? maxY : buttonMoveY)
      console.log('handleDragend', maxY, e)
    }
  }
}
</script>

<style>
.showRightPanel {
  overflow: hidden;
  position: relative;
  /*width: calc(100% - 15px);*/
}
</style>

<style lang="scss" scoped>
.rightPanel-background {
  position: fixed;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity .3s cubic-bezier(.7, .3, .1, 1);
  background: rgba(0, 0, 0, .2);
  z-index: -1;
}

.rightPanel {
  width: 100%;
  max-width: 440px;
  height: 100vh;
  position: fixed;
  top: 0;
  right: 0;
  box-shadow: 0px 0px 15px 0px rgba(0, 0, 0, .05);
  transition: all .25s cubic-bezier(.7, .3, .1, 1);
  transform: translate(100%);
  background: #fff;
  z-index: 40000;
}

.show {
  transition: all .3s cubic-bezier(.7, .3, .1, 1);

  .rightPanel-background {
    z-index: 20000;
    opacity: 1;
    width: 100%;
    height: 100%;
  }

  .rightPanel {
    transform: translate(0);
  }
}

.rightPanel-btns {
  position: absolute;
  left: -48px;
  // pointer-events: auto;
  cursor: pointer;
  transition: top .3s cubic-bezier(.7, .3, .1, 1);
}

.handle-button {
  display: block;
  width: 48px;
  height: 48px;
  padding: 0;
  text-align: center;
  font-size: 24px;
  border-radius: 6px 0 0 6px !important;
  z-index: 0;
  color: #fff;
  line-height: 48px;

  & + .handle-button {
    margin-top: 10px;
    margin-left: 0;
  }

  i {
    font-size: 24px;
    line-height: 48px;
  }
}
</style>
