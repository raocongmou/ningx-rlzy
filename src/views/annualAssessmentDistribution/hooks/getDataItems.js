import { moneyFormat,rMoneyFormat } from "@/utils";
export default function(that, itemRes){
  if(itemRes == "items1") {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].yearlySalary = moneyFormat(that.infoForm[itemRes][i].yearlySalary);
      that.infoForm[itemRes][i].salaryPaid = moneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].salaryUnpaid = moneyFormat(that.infoForm[itemRes][i].salaryUnpaid);
    }
  } else if(itemRes == "items2") {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].salaryPaid = moneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].yearlyBonus = moneyFormat(that.infoForm[itemRes][i].yearlyBonus);
      that.infoForm[itemRes][i].bounsPaid = moneyFormat(that.infoForm[itemRes][i].bounsPaid);
      that.infoForm[itemRes][i].bonusPay = moneyFormat(that.infoForm[itemRes][i].bonusPay);
      that.infoForm[itemRes][i].bonusRemain = moneyFormat(that.infoForm[itemRes][i].bonusRemain);
      that.infoForm[itemRes][i].yearEndBonus = moneyFormat(that.infoForm[itemRes][i].yearEndBonus);
      that.infoForm[itemRes][i].rewardMoney = moneyFormat(that.infoForm[itemRes][i].rewardMoney);
      that.infoForm[itemRes][i].bonus = moneyFormat(that.infoForm[itemRes][i].bonus);
      that.infoForm[itemRes][i].thisIncome = moneyFormat(that.infoForm[itemRes][i].thisIncome);
      that.infoForm[itemRes][i].lastIncome = moneyFormat(that.infoForm[itemRes][i].lastIncome);
      that.infoForm[itemRes][i].increaseAmount = moneyFormat(that.infoForm[itemRes][i].increaseAmount);
    }
  } else {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].yearlySalary = moneyFormat(that.infoForm[itemRes][i].yearlySalary);
      that.infoForm[itemRes][i].salaryPaid = moneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].yearlyBonus = moneyFormat(that.infoForm[itemRes][i].yearlyBonus);
      that.infoForm[itemRes][i].bounsPaid = moneyFormat(that.infoForm[itemRes][i].bounsPaid);
      that.infoForm[itemRes][i].yearBounsBase = moneyFormat(that.infoForm[itemRes][i].yearBounsBase);
      that.infoForm[itemRes][i].yearEndBonus = moneyFormat(that.infoForm[itemRes][i].yearEndBonus);
      that.infoForm[itemRes][i].rewardMoney = moneyFormat(that.infoForm[itemRes][i].rewardMoney);
      that.infoForm[itemRes][i].bonus = moneyFormat(that.infoForm[itemRes][i].bonus);
      that.infoForm[itemRes][i].thisIncome = moneyFormat(that.infoForm[itemRes][i].thisIncome);
      that.infoForm[itemRes][i].lastIncome = moneyFormat(that.infoForm[itemRes][i].lastIncome);
      that.infoForm[itemRes][i].increaseAmount = moneyFormat(that.infoForm[itemRes][i].increaseAmount);
    }
  }
}