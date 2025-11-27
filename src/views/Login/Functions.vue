<template>
  <div class="function-page">
    <div class="function-header"></div>
    <div class="functions-box">
      <el-row class="panel-group" :gutter="40">
        <el-col :xs="12" :sm="12" :lg="12" class="card-panel-col" v-for="item in fData" :key="item.projectCode">
          <div class='card-panel' @click="handleInitMainPage(item.projectCode)">
            <div :class="['card-panel-icon-wrapper', 'icon-'+item.icon]">
              <svg-icon :icon-class="item.icon" class-name="card-panel-icon"/>
            </div>
            <div class="card-panel-description">
              <div class="card-panel-text">{{ item.projectName }}</div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import Cookies from 'js-cookie'
import store from '@/store'
import router, { resetRouter } from '@/router'

export default {
  data () {
    return {
      iconClass: {
        'BLS-NEMS': 'ship',
        'BLS-NPTS': 'form',
        'BLS-TEMS': 'tool',
        'BLS-BWS': 'car',
        'BLS-CIQ': 'tool',
        'BLS-GUA': 'tool',
        'BLS-PMS': 'tool',
        'CIQ': 'tool',
        'DEV': 'tool',
      },
      fData: []
    }
  },
  created () {
    resetRouter()
    this.$store.getters.projects.forEach(item => {
      if (item.data.length > 0) {
        let fItem = {
          projectCode: item.projectCode,
          projectName: item.projectName,
          icon: this.iconClass[item.projectCode] || ''
        }
        let groupBy = Cookies.get('groupBy')
        if (groupBy) {
          if (groupBy.indexOf(item.projectCode) > -1) {
            this.fData.push(fItem)
          }
        } else {
          this.fData.push(fItem)
        }
      }
    })
  },
  methods: {
    handleInitMainPage (code) {
      this.$store.dispatch('tagsView/delAllViews')
      this.$store.commit('permission/SET_MENU_KEY', code)
      this.$store.dispatch('permission/getTargetRoutes').then(res => {
        if (res) {
          resetRouter()
          router.addRoutes(res)
          this.$router.push('/')
        }
      })
    }
  },
  beforeRouteEnter (to, from, next) {
  // console.log(store.getters.projects)
    if (store.getters.projects.length <= 1 && from.path === '/login') {
      next({ path: '/', replace: true })
    } else {
     next()
    }
  },
}
</script>

<style lang="scss" scoped>
.functions-box {
  width: 800px;
  margin: 0 auto;
}

.panel-group {
  margin-top: 48px;

  .card-panel-col {
    margin-bottom: 32px;
  }

  .card-panel {
    height: 108px;
    cursor: pointer;
    font-size: 12px;
    position: relative;
    overflow: hidden;
    color: #666;
    background: #fff;
    box-shadow: 4px 4px 40px rgba(0, 0, 0, .05);
    border-color: rgba(0, 0, 0, .05);

    &:hover {
      .card-panel-icon-wrapper {
        color: #fff;
      }

      .icon-ship {
        background: #40c9c6;
      }

      .icon-tool {
        background: #36a3f7;
      }

      .icon-car {
        background: #f4516c;
      }

      .icon-form {
        background: #f4516c;
      }

      .icon-shoppingCard {
        background: #34bfa3
      }
    }

    .icon-ship {
      color: #40c9c6;
    }

    .icon-tool {
      color: #36a3f7;
    }

    .icon-form {
      color: #f4516c
    }

    .icon-car {
      color: #f4516c;
    }

    .icon-shoppingCard {
      color: #34bfa3
    }

    .card-panel-icon-wrapper {
      float: left;
      margin: 14px 0 0 14px;
      padding: 16px;
      transition: all 0.38s ease-out;
      border-radius: 6px;
    }

    .card-panel-icon {
      float: left;
      font-size: 48px;
    }

    .card-panel-description {
      float: right;
      font-weight: bold;
      margin: 26px;
      margin-left: 0px;

      .card-panel-text {
        line-height: 18px;
        color: rgba(0, 0, 0, 0.45);
        font-size: 16px;
        margin-bottom: 12px;
      }

      .card-panel-num {
        font-size: 20px;
      }
    }
  }
}
</style>
