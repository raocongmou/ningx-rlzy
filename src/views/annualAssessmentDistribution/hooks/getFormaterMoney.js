import { rMoneyFormat } from "@/utils";
export default function(that, itemRes){
  if(itemRes == "items1") {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].yearlySalary = rMoneyFormat(that.infoForm[itemRes][i].yearlySalary);
      that.infoForm[itemRes][i].salaryPaid = rMoneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].salaryUnpaid = rMoneyFormat(that.infoForm[itemRes][i].salaryUnpaid);
    }
  } else if(itemRes == "items2") {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].salaryPaid = rMoneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].yearlyBonus = rMoneyFormat(that.infoForm[itemRes][i].yearlyBonus);
      that.infoForm[itemRes][i].bounsPaid = rMoneyFormat(that.infoForm[itemRes][i].bounsPaid);
      that.infoForm[itemRes][i].bonusPay = rMoneyFormat(that.infoForm[itemRes][i].bonusPay);
      that.infoForm[itemRes][i].bonusRemain = rMoneyFormat(that.infoForm[itemRes][i].bonusRemain);
      that.infoForm[itemRes][i].yearEndBonus = rMoneyFormat(that.infoForm[itemRes][i].yearEndBonus);
      that.infoForm[itemRes][i].rewardMoney = rMoneyFormat(that.infoForm[itemRes][i].rewardMoney);
      that.infoForm[itemRes][i].bonus = rMoneyFormat(that.infoForm[itemRes][i].bonus);
      that.infoForm[itemRes][i].thisIncome = rMoneyFormat(that.infoForm[itemRes][i].thisIncome);
      that.infoForm[itemRes][i].lastIncome = rMoneyFormat(that.infoForm[itemRes][i].lastIncome);
      that.infoForm[itemRes][i].increaseAmount = rMoneyFormat(that.infoForm[itemRes][i].increaseAmount);
    }
  } else {
    for (let i=0; i< that.infoForm[itemRes].length; i++ ) {
      that.infoForm[itemRes][i].yearlySalary = rMoneyFormat(that.infoForm[itemRes][i].yearlySalary);
      that.infoForm[itemRes][i].salaryPaid = rMoneyFormat(that.infoForm[itemRes][i].salaryPaid);
      that.infoForm[itemRes][i].yearlyBonus = rMoneyFormat(that.infoForm[itemRes][i].yearlyBonus);
      that.infoForm[itemRes][i].bounsPaid = rMoneyFormat(that.infoForm[itemRes][i].bounsPaid);
      that.infoForm[itemRes][i].yearBounsBase = rMoneyFormat(that.infoForm[itemRes][i].yearBounsBase);
      that.infoForm[itemRes][i].yearEndBonus = rMoneyFormat(that.infoForm[itemRes][i].yearEndBonus);
      that.infoForm[itemRes][i].rewardMoney = rMoneyFormat(that.infoForm[itemRes][i].rewardMoney);
      that.infoForm[itemRes][i].bonus = rMoneyFormat(that.infoForm[itemRes][i].bonus);
      that.infoForm[itemRes][i].thisIncome = rMoneyFormat(that.infoForm[itemRes][i].thisIncome);
      that.infoForm[itemRes][i].lastIncome = rMoneyFormat(that.infoForm[itemRes][i].lastIncome);
      that.infoForm[itemRes][i].increaseAmount = rMoneyFormat(that.infoForm[itemRes][i].increaseAmount);
    }
  }
}