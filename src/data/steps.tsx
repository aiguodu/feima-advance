import { Lightbulb, RotateCcw, TriangleRight, MoveRight, Calculator } from "lucide-react";
import { ReactNode } from "react";

export interface StepData {
  title: string;
  icon: ReactNode;
  desc: string;
  detail: string;
  tts: string;
}

export const steps: StepData[] = [
  {
    title: "第一步：解题思路与模型识别",
    icon: <Lightbulb className="w-5 h-5 text-amber-500" />,
    desc: "识别“系数不为1”的最值问题，转化为“手拉手”旋转模型。",
    detail: "观察目标式 PA + PB + √2PC。系数分别为 1, 1, √2。这恰好是等腰直角三角形三边的比例！因此，我们需要通过旋转，构造出一个等腰直角三角形，将这三条线段“拼”到一条折线上。",
    tts: "同学们好！今天我们来看这道经典的几何动点最值问题。要求 PA 加 PB 加 根号2倍的PC 的最小值。注意到这里的系数是 1、1 和根号2，这能让你想到什么呢？没错，就是等腰直角三角形的三边比例！所以我们的核心思路是：利用旋转变换，构造等腰直角三角形，把这三条分散的线段转化到一条折线上，再利用“两点之间线段最短”来求解。"
  },
  {
    title: "第二步：构造旋转变换",
    icon: <RotateCcw className="w-5 h-5 text-blue-500" />,
    desc: "将 △APC 绕点 C 逆时针旋转 90°。",
    detail: "将 △APC 绕点 C 逆时针旋转 90°，得到 △A'P'C。此时 CA' = CA = 6，∠ACA' = 90°。同时 P 点旋转到了 P' 点，CP = CP'，∠PCP' = 90°。",
    tts: "既然要构造等腰直角三角形，我们就把三角形 APC 绕着点 C 逆时针旋转 90 度，得到三角形 A撇 P撇 C。大家看屏幕上的动画，点 A 旋转到了 A撇，点 P 旋转到了 P撇。这样一来，我们就得到了两个非常重要的条件。"
  },
  {
    title: "第三步：线段转化与等腰直角三角形",
    icon: <TriangleRight className="w-5 h-5 text-emerald-500" />,
    desc: "证明 PP' = √2PC 且 A'P' = AP。",
    detail: "∵ 旋转角为 90° 且 CP=CP'，∴ △PCP' 为等腰直角三角形。根据勾股定理，PP' = √2PC。又∵ △A'P'C ≌ △APC，∴ A'P' = AP。",
    tts: "我们来观察一下旋转后的图形。首先，线段 AP 的长度等于 A撇 P撇。其次，因为 CP 等于 C P撇，且旋转角是 90 度，所以三角形 P C P撇 是一个等腰直角三角形！根据勾股定理，斜边 P P撇 的长度，正好等于根号2倍的 PC！这就把题目中那个讨厌的根号2给转化出来了。"
  },
  {
    title: "第四步：化折为直求最值",
    icon: <MoveRight className="w-5 h-5 text-purple-500" />,
    desc: "将目标式转化为折线段之和，利用两点之间线段最短求解。",
    detail: "PA + PB + √2PC = A'P' + PB + PP' = BP + PP' + P'A'。这恰好是点 B 到 P 到 P' 再到 A' 的折线长度。当 B, P, P', A' 四点共线时，该式取得最小值，最小值为线段 A'B 的长度。",
    tts: "现在见证奇迹的时刻到了！我们把要求的式子替换一下：PA 换成 A撇 P撇，根号2 PC 换成 P P撇。原式就变成了 BP 加上 P P撇 加上 P撇 A撇。大家看，这正好是点 B 出发，经过 P 和 P撇，到达 A撇 的一条折线！根据“两点之间线段最短”，当这四点共线时，距离最小，最小值就是线段 A撇 B 的长度。"
  },
  {
    title: "第五步：计算最终结果",
    icon: <Calculator className="w-5 h-5 text-rose-500" />,
    desc: "在 △A'CB 中利用余弦定理或构造直角三角形求解 A'B。",
    detail: "在 △A'CB 中，CA' = 6，CB = 6。∠A'CB = ∠A'CA + ∠ACB = 90° + 60° = 150°。作 A' 到 BC 延长线的垂线，构造含 30° 角的直角三角形，可求得 A'B = √(6² + 6² - 2×6×6×cos150°) = √(72 + 36√3) = 3√6 + 3√2。",
    tts: "最后，我们只需要求出线段 A撇 B 的长度。在三角形 A撇 C B 中，CA撇 和 CB 都等于 6。夹角 A撇 C B 是 90 度加上等边三角形的 60 度，等于 150 度。我们可以通过构造直角三角形或者使用余弦定理，算出 A撇 B 的长度等于 3倍根号6 加上 3倍根号2。这道题我们就完美解决了！"
  }
];
