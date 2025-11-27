<template>
  <div>
    <div class="card-header no-border" style="height: 28px">
      <span class="left-span">
        <i class="daiban" />
        <span>{{this.month}}月份月度计划表预警</span>
      </span>
    </div>

    <!-- <div class="card-body" style="padding-top: 12px" v-if="this.month != ''"> -->
    <div class="card-body" style="padding-top: 12px">
      <span>
        员工名称:
      </span>
      <ul>
        <template v-if="items && items.length">
          <li v-for="(item,index) in items" :key="index"> {{item.employeeName}}
            {{index < items.length-1 ? ',' : '.'}}
          </li>
        </template>
        <li v-if="items && items.length === 0" style="color: #aaa; text-align: center; padding-top: 30px">
          暂无数据
        </li>
      </ul>
    </div>
    <div class="card-header no-border" style="height: 28px">
      <span class="left-span">
        <i class="daiban" />
        <span>月度计划驳回提醒</span>
      </span>
    </div>

    <div class="card-body" style="padding-top: 12px">
      <ul>
        <template v-if="rejectMonth && rejectMonth.length">
          <li v-for="(item,index) in rejectMonth" :key="index"> {{item.newsTitle}}
            {{index < rejectMonth.length-1 ? ',' : '.'}}
          </li>
        </template>
        <li v-if="rejectMonth && rejectMonth.length === 0" style="color: #aaa; text-align: center; padding-top: 30px">
          暂无数据
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
  import { delayNews, rejectNews } from '@/api/hr/hrEmployeeScheduleController';
  import { dateFormat } from '@/utils';
  import { mapGetters } from "vuex";
  import Vue from "vue";
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  export default {
    name: "EmployeeSchedule",
    data() {
      return {
        items: [],
        dayRange: "",
        meetDay: "",
        month: "",
        rejectMonth: null,
      }
    },
    computed: {
      ...mapGetters(["userInfo"]),
      // getMonth() {
      //   // return dateFormat(new Date(), "MM");
      //   //   return dateFormat(new Date(), `yyyy-MM-${Number(dateFormat(new Date(),
      //   //Number(dateFormat(new Date(), "dd")) + 1))<10 ? 
      //   // "0" + dateFormat(new Date(),Number(dateFormat(new Date(), "dd")) + 1) : 
      //   //dateFormat(new Date(),Number(dateFormat(new Date(), "dd")) + 1)}`)
      //   //.split("-")[1]
      //   return ;
      // }
      
    },
    created() {
      this.getData();
      this.getMonth();
    },
    mounted() {
      this.fetchData();
    },
    methods: {
      fetchData() {
        return new Promise((resolve, reject) => {
          resolve(delayNews({
            userId: this.userInfo.userId
          }))
        }).then(res => {
          this.items = res.data;
        })
      },
      async getMonth() {
        const res = await rejectNews({});
        this.rejectMonth = res.data;
      },
      getData() {
        selectApi.getStandardCode({codeName: "systemParameter"}).then(res => {
          // console.log('res',res.data[0].codeValue);
          let curTime = new Date();
          // console.log('curTime', curTime);
          let curYear = new Date().getFullYear();
          // console.log('curYear', curYear);
          let curMonth = new Date().getMonth() + 1;
          let meetTime = dateFormat(new Date(), `yyyy-MM-${res.data[0].codeValue}`);
          let meetBeforeTime = new Date( Date.parse( new Date(meetTime) ) - res.data[1].codeValue*86400*1000 );
          let meetAfterTime = new Date( Date.parse( new Date(meetTime) ) + res.data[1].codeValue*86400*1000 );
          // 下个月的开会时间处理
          let nextBefore = (new Date( Date.parse( new Date(meetTime) ) - res.data[1].codeValue*86400*1000 ).getMonth() + 2);
          let nextAfter = (new Date( Date.parse( new Date(meetTime) ) + res.data[1].codeValue*86400*1000 ).getMonth() + 2);
          if(nextBefore == "13") {
            nextBefore = 1;
          } else if(nextAfter == "13") {
            nextAfter = 1;
          } else if(nextAfter == "14") {
            nextAfter = 2;
          } else if(nextBefore == "14") {
            nextBefore = 2;
          } 
          if(nextBefore > nextAfter) {
            curYear = curYear + 1;
          }
          // console.log('curYear', curYear);
          // console.log('nextAfter', nextAfter);//2
          // console.log('curYear', curYear);
          // console.log('下个月之前', nextBefore);
          // console.log('下个月之后', nextAfter);
          let nextMeetTime = dateFormat(new Date(), `${curYear}-${nextAfter}-${res.data[0].codeValue}`);
          // console.log('nextMeetTime', nextMeetTime);
          let nextMeetBeforeTime = new Date(Date.parse(new Date(nextMeetTime)) - res.data[1].codeValue*86400*1000);
          // console.log('nextMeetBeforeTime', nextMeetBeforeTime);
          let nextMeetAfterTime = new Date(Date.parse(new Date(nextMeetTime)) + res.data[1].codeValue*86400*1000);
          // console.log('nextMeetAfterTime', nextMeetAfterTime);
          // console.log('nextMeetTime', nextMeetTime);
          // console.log('nextMeetBeforeTime', nextMeetBeforeTime);
          // console.log('nextMeetAfterTime', nextMeetAfterTime);
          // console.log(meetBeforeTime > meetAfterTime);
          // console.log(meetAfterTime > meetBeforeTime);
          // if((curTime > meetBeforeTime && (meetAfterTime.getMonth() + 1) > curMonth)&& curTime < meetAfterTime ) {
          //   this.month = meetAfterTime.getMonth() + 1;
          // } 
          // console.log(typeof (nextMeetBeforeTime.getMonth()+1));
          // console.log(curTime < nextMeetBeforeTime && (curMonth == (nextMeetBeforeTime.getMonth()+1)));
          if(
            (curTime > meetBeforeTime && (meetAfterTime.getMonth() + 1) > curMonth)&& curTime < meetAfterTime 
            || (curTime > nextMeetBeforeTime && curMonth == (nextMeetBeforeTime.getMonth()+1))
          ) {
            if((meetAfterTime.getMonth() + 2) == 13) {
              this.month = 1
            } else {
              this.month = meetAfterTime.getMonth() + 2;
            }
          } 
          else if(curTime < meetAfterTime) {
            this.month = meetAfterTime.getMonth() + 1;
          }
          else {
            this.month = ""
          }
        })
      }
      // getData() {
      //   selectApi.getStandardCode({codeName: "systemParameter"}).then(res => {
      //     // 当前时间戳
      //     const curTime = Date.parse(dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss"))/1000
      //     // 开会具体时间戳
      //     const meetTime = Date.parse(dateFormat(new Date(), `yyyy-MM-${res.data[0].codeValue } HH:mm:ss`))/1000;
      //     // 开会月份
      //     const meetMonth = dateFormat(new Date(), "MM");
      //     // 开会前具体时间戳
      //     const meetBeforeDay = meetTime - res.data[1].codeValue*24*60*60;
      //     // 开会后具体时间戳
      //     const meetAfterDay = meetTime + res.data[1].codeValue*24*60*60;
      //     const curMonth = new Date().getMonth() + 1;
      //     if((Number(curTime) > meetBeforeDay || Number(curTime) == meetBeforeDay) && (Number(curTime) < meetAfterDay || Number(curTime) == meetAfterDay)) {
      //       // if(curMonth == 1) {
      //       // }
      //       this.month = curMonth;
      //     } else if(Number(curTime) > meetAfterDay) {
      //       this.month = "不在预警范围内"
      //     } else if(Number(curTime) < meetBeforeDay) {
      //       this.month = "不在预警范围内"
      //     }
      //   })
      // }
    }
  }
</script>

<style lang="scss" scoped>
  .card-body {
    margin-bottom: 40px;
    ul {
      // li:nth-child(1) {
      //   text-indent: 4em;
      // }

      li {
        list-style-type: none;
        display: inline-block;
        padding: 5px;
      }
    }
  }
</style>