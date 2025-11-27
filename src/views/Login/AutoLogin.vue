<template>
  <div>
    <x-loader></x-loader>
  </div>
</template>

<script>
import XLoader from '@/components/XLoader'
import Cookies from 'js-cookie'
/* eslint-disable no-undef */
// const RSA = RSAUtils
export default {
  name: 'AutoLogin',
  components: { XLoader },
  data () {
    return {
    }
  },
  methods: {
    GetQueryString (name) {
      let query = window.location.search.substring(1)
      let vars = query.split('&')
      for (let i = 0; i < vars.length; i++) {
        let pair = vars[i].split('=')
        if (pair[0] === name) {
          return pair[1]
        }
      }
      return (false)
    }
  },
  created () {
    this.$store.dispatch('user/resetToken').then(_ => {
      let Gtoken = this.GetQueryString('code')
      let groupBy = this.GetQueryString('groupBy')
      if (groupBy) {
        Cookies.set('groupBy', groupBy)
        if (groupBy.split('|').length > 1) {
          this.$store.commit('permission/SET_MENU_KEY', groupBy.split('|')[0])
        } else {
          this.$store.commit('permission/SET_MENU_KEY', groupBy)
        }
      }
      if (Gtoken) {
        this.$store.commit('user/SET_TOKEN', Gtoken)
        this.$router.push({ path: '/' })
      }
    })
  }
}
</script>
