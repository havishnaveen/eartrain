const posClasses = "-top-16 -left-16 w-32 h-32";
const style = {};
let currentPosClasses = posClasses;

const extractPos = (prefix, styleKey) => {
  const match = currentPosClasses.match(new RegExp(`${prefix}-([0-9]+|\\[[^\\]]+\\])`));
  if (match) {
    let val = match[1];
    if (val.startsWith("[")) {
      val = val.slice(1, -1);
    } else {
      val = (parseInt(val) * 0.25) + "rem";
    }
    style[styleKey] = val;
    currentPosClasses = currentPosClasses.replace(match[0], "");
  }
};

extractPos("w", "width");
extractPos("h", "height");
extractPos("-top", "top");
extractPos("-bottom", "bottom");
extractPos("-left", "left");
extractPos("-right", "right");

if (style.top && !style.top.startsWith("-")) style.top = "-" + style.top;
if (style.bottom && !style.bottom.startsWith("-")) style.bottom = "-" + style.bottom;
if (style.left && !style.left.startsWith("-")) style.left = "-" + style.left;
if (style.right && !style.right.startsWith("-")) style.right = "-" + style.right;

console.log("Style:", style);
console.log("Remaining classes:", currentPosClasses);
