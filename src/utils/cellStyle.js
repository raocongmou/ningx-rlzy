export function cellStyle({row, column }) {
  let { auditStatus } = row;
  let { contentConfirmFlag } = row;
  let { confirmFlag } = row;
  let { label } = column;
  
  if(label == "状态" || label == "审批状态") {
    if (auditStatus == "Y" || auditStatus == "Y2" || auditStatus == "YS") {
      return "color:rgba(0,0,255);";
    } else if (auditStatus == "N") {
      return "color:rgba(255,0,0);";
    } 
    
  } else if (label == "内容确认") {
    if (contentConfirmFlag == "Y") {
      return "color:rgba(0,0,255);";
    } else if (contentConfirmFlag == "O") {
      return "color:rgba(255,0,0);";
    } else if (contentConfirmFlag == "T") {
      return "color:#833C0B";
    }
  } else if(label == "得分确认") {
    if(confirmFlag == "Y" || confirmFlag == "YS") {
      return "color:rgba(0,0,255);";
    }
  }
}