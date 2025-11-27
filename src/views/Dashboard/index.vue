<template>
  <div class="dashboard-container dashboard">
    <!-- <el-row :gutter="40" type="flex">
      个人工作
      <el-col style="margin-bottom: 20px;" :xs="24" :lg="16" :xl="17">
        <personal-work class="left-col" :data="rankData" @resendRequest="getRankData"/>
      </el-col>
      排行
      <el-col style="margin-bottom: 20px; min-width: 440px" :xs="24" :lg="8" :xl="7">
        <ranking-list class="right-col" :data="rankData" />
      </el-col>
    </el-row> -->

    <el-row :gutter="40" type="flex">
      <el-col style="overflow:hidden;" :xs="24" :lg="16" :xl="17">
        <div class="card-box card-box--dashboard" style="padding-bottom: 0">
          <task-card></task-card>
          <!-- <error-bill></error-bill> -->
        </div>
      </el-col>
      <el-col style="min-width: 440px" :xs="24" :lg="8" :xl="7">
        <div>
          <news-card :newsCardData="newsCardData" :contractData="contractData"></news-card>
          <!-- <konwlage-share :knowledgeShareData="knowledgeShareData"></konwlage-share> -->
        </div>
      </el-col>
      <!-- <el-col style="min-width: 440px" :xs="24" :lg="8" :xl="7">
        <div>
          <my-info :newsCardData="newsCardData"></my-info>
        </div>
      </el-col> -->
    </el-row>
    <el-row :gutter="40" type="flex" style="margin-top: 20px;">
      <el-col style="overflow:hidden;" :xs="24" :lg="16" :xl="17">
        <div class="card-box card-box--dashboard" style="padding-bottom: 0" >
          <employee-schedule />
          <employee-assessment />
        </div>
      </el-col>
      <el-col style="overflow:hidden;" :xs="24" :lg="8" :xl="7">
        <div class="card-box card-box--dashboard" style="padding-bottom: 0">
          <hr360-assessment />
        </div>
      </el-col>
    </el-row>
    <!-- 生日提示 -->
    <div class="birthDialog" v-show="birthVisible">
      <div>
        <h3>生日提示：</h3>
        <button @click="closeBirthDialog">X</button>
      </div>
      <h1>{{this.userInfo.realName}}，今天是您的生日，祝您生日快乐！</h1>
    </div>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  // import { getRank } from '@/api/homepage'
  // import LineChart from './components/LineChart'
  // import ExceptionBillCard from '@/views/Dashboard/components/ExceptionBillCard'
  import NewsCard from '@/views/Dashboard/components/newsCard'
  import MyInfo from '@/views/Dashboard/components/MyInfo'
  import TaskCard from '@/views/Dashboard/components/taskCard'
  import EmployeeSchedule from '@/views/Dashboard/components/EmployeeSchedule'
  import EmployeeAssessment from '@/views/Dashboard/components/EmployeeAssessment'
  import Hr360Assessment from '@/views/Dashboard/components/Hr360Assessment'
  import PersonalWork from './components/PersonalWork'
  import RankingList from './components/RankingList'
  import ErrorBill from './components/ErrorBill'
  import KonwlageShare from './components/KonwlageShare'
  // import { dateFormat } from '@/utils'
  import { getNewsList } from '@/api/hr/news';
  import { dateFormat } from '@/utils'
  import { getEmployeeInfo, contractNews } from '@/api/hr/hrEmployeeController'

  export default {
    name: 'Dashboard',
    components: {
      TaskCard,
      EmployeeSchedule,
      EmployeeAssessment,
      Hr360Assessment,
      NewsCard,
      MyInfo,
      // ExceptionBillCard,
      // LineChart,
      PersonalWork,
      RankingList,
      ErrorBill,
      KonwlageShare
    },
    computed: {
      ...mapGetters([
        'name',
        'roles',
        'menuKey',
        'userInfo',
      ])
    },
    data() {
      return {
        rankData: {},
        newsCardData: [],
        contractData: [],
        knowledgeShareData: [],
        birthVisible: false
      }
    },
    created() {
      this.birthHappyHandel();
    },
    methods: {
      // getRankData (queryDate) {
      //   getRank({ queryDate }).then(res => {
      //     this.rankData = res.data
      //   })
      // },
      // 生日提示处理函数
      async birthHappyHandel() {
        const { data: res } = await getEmployeeInfo({ employeeId: this.userInfo.userId });
        if(res) {
          const idNumber = res.idNumber.substr(10, 4)
          const currentTime = dateFormat(new Date(), 'MM-dd').split('-');
          const currentTime2 = currentTime[0] + currentTime[1]
          if (idNumber === currentTime2) {
            this.birthVisible = true
          } else {
            this.birthVisible = false
          }
        }
      },
      // 关闭生日提示对话框
      closeBirthDialog() {
        this.birthVisible = false;
      },
      getNewsCardData() {
        getNewsList({ newsType: this.userInfo.userId }).then(res => {
          this.newsCardData = res.data
        })
      },
      getContractData() {
        contractNews({ newsType: this.userInfo.userId }).then(res => {
          this.contractData = res.data
        })
      }
      // getKnowledgeShareData () {
      //   getNewsList({ newsType: 2 }).then(res => {
      //     this.knowledgeShareData = res.data
      //   })
      // }
    },
    mounted() {
      // 首页路由被缓存，第一次渲染时加载所有模块的后台数据
      //   this.getRankData(dateFormat(new Date(), 'yyyy-MM')) // 以当前系统时间进行查询
      this.getNewsCardData()
      this.getContractData()
      //   this.getKnowledgeShareData()
      // },
      // activated () {
      // console.log('dashboard activated')
      // 切换回首页时，只有【个人工作、排行、公告、知识分享】模块重新发送后台请求获取最新数据
      // this.getRankData(dateFormat(new Date(), 'yyyy-MM')) // 以当前系统时间进行查询
      // this.getNewsCardData()
      // this.getKnowledgeShareData()
      // }
    }
  }
</script>

<style lang="scss">
  @import "~@/styles/variables.scss";

  .card-box--dashboard {
    display: flex;
    &>div {
      flex: 1;
    }
  }

  .dashboard {
    padding: 20px 40px;

    .flex-box {
      display: flex;
      align-items: stretch;
      margin-bottom: 20px;
    }

    .card-box-inner-box {
      box-shadow: 0 0 8px 0 rgba(0, 0, 0, 0.2);
      border-radius: 4px;
      background-color: #fff;
      overflow: hidden;
    }

    .card-box {
      padding: 20px 40px;
      background-color: #fff;
      box-shadow: 0 10px 10px 0 rgba(153, 153, 153, 0.2);
      border-radius: 6px;
      height: 100%;

      &--dashboard {
        background-image: url('~@/assets/theme-zc/img/pane-bg2.png');
        background-repeat: no-repeat;
        background-size: cover;
      }

      &+.card-box {
        margin-top: 20px;
      }
      .card-header.only-card {
        margin: 20px 0 5px 0;
      }
      .card-header {
        position: relative;
        /* padding-bottom: 10px; */
        
        /* height: 40px; */
        /* //background-image: url('../../assets/img/dashboard/line.png');
        //background-position: bottom;
        //background-repeat: no-repeat;
        //background-size: 100% auto; */
        /* border-bottom: 1px solid #eee; */
        overflow: hidden;

        &.no-border {
          padding-bottom: 0;
          height: auto;
          border-bottom: none;
        }

        &::after {
          display: block;
          clear: both;
        }

        .left-span {
          float: left;

          i {
            display: inline-block;
            width: 24px;
            height: 24px;
            vertical-align: middle;
            background-position: center;
            background-repeat: no-repeat;

            &.work {
              background-image: url('../../assets/img/dashboard/work.png')
            }

            &.daiban {
              background-image: url('../../assets/img/dashboard/daiban.png')
            }

            &.huizhang {
              background-image: url('../../assets/img/dashboard/huizhang.png')
            }

            &.yichang {
              background-image: url('../../assets/img/dashboard/yichang.png')
            }

            &.zhishi {
              background-image: url('../../assets/img/dashboard/zhishi.png')
            }

            &.broadcast {
              background-image: url('../../assets/img/dashboard/broadcast.png')
            }
          }

          span {
            display: inline-block;
            color: #695656;
            font-size: 18px;
            font-weight: bold;
            margin-left: 15px;
          }
        }

        .right-span {
          float: right;
        }
      }
    }

    .card-body {
      /* padding: 20px 0; */
    }

    /* 弹窗样式处理 */

    .birthDialog {
      background-image: url('../../assets/img/birthTip/birth_bg2.png');
      text-align: center;
      width: 679px;
      height: 349px;
      position: absolute;
      left: 25%;
      top: 5%;
      border: 1px solid #eee;
      border-radius: 10px;
      z-index: 99;

      div {
        display: flex;
        justify-content: space-between;

        h3 {
          margin-left: 20px;
          margin-top: 10px;
          color: brown;
        }

        button {
          width: 60px;
          height: 30px;
          line-height: 30px;
          background-color: red;
          color: tomato;
          font-size: 30px;
          border: none;
          cursor: pointer;
          border-radius: 5px;
        }
      }

      h1 {
        color: darkgoldenrod;
        font-size: 22px;
        margin-top: 63px;
      }
    }
  }

  .card-box-inner-box {
    .el-table th {
      padding: 8px 0;
      color: #333;
      background: linear-gradient(0deg, #E9E9E9 0%, #FFFFFF 100%);
    }
  }
</style>
<style lang="scss" scoped>
  ::v-deep {
    .el-row {
      .el-col {
        height: auto;
      }
    }
  }
</style>