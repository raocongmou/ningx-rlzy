<template>
  <div>
    <div class="card-header no-border" style="height: 28px">
      <span class="left-span">
        <i class="daiban" />
        <span>月度考核未完成预警</span>
      </span>
    </div>
    <div class="card-body" style="padding-top: 12px">
      <span>
        员工名称:
      </span>
      <ul>
        <li v-for="(item,index) in itens" :key="index"> {{item.employeeName}}
          {{index < itens.length-1 ? ',' : '.'}}</li>
          <li v-if="itens.length === 0" style="color: #aaa; text-align: center; padding-top: 30px">
            暂无数据
          </li>
      </ul>
    </div>
    <div class="card-header no-border" style="height: 28px">
      <span class="left-span">
        <i class="daiban" />
        <span>月度考核打分未完成预警</span>
        <!-- <span>{{this.month}}月份月度计划表预警</span> -->
      </span>
    </div>
    <div class="card-body" style="padding-top: 12px">
      <span>
        员工名称:
      </span>
      <ul>
        <li v-for="(item,index) in items" :key="index"> {{item.employeeName}}
          {{index < items.length-1 ? ',' : '.'}}</li>
          <li v-if="items.length === 0" style="color: #aaa; text-align: center; padding-top: 30px">
            暂无数据
          </li>
      </ul>
    </div>
  </div>
</template>

<script>
  import { getConfirmNews, getDelayNews } from '@/api/hr/hrEmployeeAssessmentController';
  import { dateFormat } from '@/utils';
  import { mapGetters } from "vuex";
  import * as selectApi from '@/api/hr/hrStandardCodeController';
  export default {
    name: "EmployeeAssessment",
    data() {
      return {
        items: [],
        itens: [],
        dayRange: "",
        meetDay: "",
        month: "",
        rejectMonth: null,
      }
    },
    computed: {
      ...mapGetters(["userInfo"]),
    },
    created() {
      getConfirmNews().then(res => {
        this.items.push(...res.data);
      });
      getDelayNews().then(res => {
        this.itens.push(...res.data);
      });
    },
    mounted() {
      // this.fetchData();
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