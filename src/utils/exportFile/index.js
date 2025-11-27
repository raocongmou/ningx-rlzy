export function getCustomExcelStyle(_this) {
  const textLeft = {
    border: {
      top: {
        style: "thin",
        color: { rgb: "000" }
      },
      right: {
        style: "thin",
        color: { rgb: "000" }
      },
      bottom: {
        style: "thin",
        color: { rgb: "000" }
      },
      left: {
        style: "thin",
        color: { rgb: "000" }
      }
    },
    font: {
      sz: 12,
      color: { rgb: "000" },
      name: "Microsoft Yahei"
    },
    alignment: {
      horizontal: "center",
      vertical: "center"
    }
  };
  const moneyRight = {
    border: {
      top: {
        style: "thin",
        color: { rgb: "000" }
      },
      right: {
        style: "thin",
        color: { rgb: "000" }
      },
      bottom: {
        style: "thin",
        color: { rgb: "000" }
      },
      left: {
        style: "thin",
        color: { rgb: "000" }
      }
    },
    font: {
      sz: 12,
      color: { rgb: "000" },
      name: "Microsoft Yahei"
    },
    alignment: {
      horizontal: "center",
      vertical: "center"
    }
  };
  const titleCenter = {
    border: {
      top: {
        style: "thin",
        color: { rgb: "000" }
      },
      right: {
        style: "thin",
        color: { rgb: "000" }
      },
      bottom: {
        style: "thin",
        color: { rgb: "000" }
      },
      left: {
        style: "thin",
        color: { rgb: "000" }
      }
    },
    font: {
      sz: 14,
      color: { rgb: "000" },
      bold: true,
      name: "Microsoft Yahei"
    },
    alignment: {
      horizontal: "center",
      vertical: "center"
    }
  };
  const titleFont = {
    font: {
      sz: 18,
      color: { rgb: "000" },
      bold: true,
      name: "Microsoft Yahei"
    },
    alignment: {
      horizontal: "center",
      vertical: "center"
    }
  };
  const lastMergesBorder = {};
  _this.textStyle.push(
    moneyRight,
    textLeft,
    titleCenter,
    titleFont,
    lastMergesBorder
  );
}
export function getFilename(form) {
  return (
    (form.beginYear ? form.beginYear + "年" : "") +
    (form.beginMonth ? form.beginMonth + "月" : "")
  );
}
