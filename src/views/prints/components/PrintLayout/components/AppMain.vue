<template>
  <section class="print-main">
    <div ref="printContent" class="print-content">
      <!--<transition name="fade" mode="out-in">
        <router-view></router-view>
      </transition>-->
      <slot></slot>
    </div>
  </section>
</template>

<script>
import animateScrollTo from 'animated-scroll-to'
import { mapMutations } from 'vuex'

export default {
  name: 'PrintLayoutMain',
  methods: {
    ...mapMutations({
      setCurrent: 'SET_PAGINATION_CURRENT'
    }),
    getPageHeight () {
      const el = this.$refs['printContent']
      const pageList = el.querySelectorAll('.print-page')
      let pageH = 0
      if (pageList.length > 0) {
        pageH = el.getAttribute('pageH')
        if (!pageH) {
          pageH = pageList[0].offsetHeight + 30
          el.setAttribute('pageH', pageH)
        }
      }
      return +pageH
    },
    pageGo (num = 1) {
      const el = this.$refs['printContent']
      const desiredOffset = (num - 1) * this.getPageHeight()
      animateScrollTo(desiredOffset, {
        element: el,
        cancelOnUserAction: false,
        passive: false,
        speed: 1000
      })
    }
  },

  mounted () {
    let prev = 1
    const el = this.$refs['printContent']
    let sto = ''
    const scrollEnd = (callback) => {
      el.addEventListener('scroll', e => {
        if (sto) {
          clearTimeout(sto)
        }
        sto = setTimeout(callback, 250)
      })
    }
    scrollEnd(() => {
      const pageH = this.getPageHeight()
      if (pageH) {
        let curPage = Math.ceil((el.scrollTop + (el.clientHeight / 2)) / +pageH)
        if (curPage !== prev) {
          prev = curPage
          this.setCurrent(curPage)
        }
      }
    })
    this.pageGo()
  }
}
</script>
