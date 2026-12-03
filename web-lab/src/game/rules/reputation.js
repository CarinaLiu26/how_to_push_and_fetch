// 口碑規則：打烊時星等怎麼變
// 對應規則書：「來客數與口碑星等」
// 驗收：npm run check 的「口碑規則」

import { MIN_STARS, MAX_STARS } from '../config.js';

// 星等判斷表（照規則書的順序，由上往下看，符合就停）
// satisfiedAtLeast：滿意 ≥ 這個 %；satisfiedBelow：滿意 < 這個 %；unsatisfiedAtLeast：不滿 ≥ 這個 %
const STAR_RULES = [
  { change: +1, satisfiedAtLeast: 75 },
  { change: +0.5, satisfiedAtLeast: 60 },
  { change: -1, satisfiedBelow: 15, unsatisfiedAtLeast: 40 },
  { change: -0.5, satisfiedBelow: 30, unsatisfiedAtLeast: 25 },
];

// 輸入：
//   stars        今天開店時的星等
//   satisfied    滿意的客人數
//   neutral      普通的客人數
//   unsatisfied  不滿的客人數
// 回傳：打烊後的新星等
export function updateStars({ stars, satisfied, neutral, unsatisfied }) {
  const total = satisfied + neutral + unsatisfied;
  if (total === 0) return stars;

  // 用整數比較：人數 × 100 和 門檻 × 進店人數，避免小數誤差
  const sat = satisfied * 100;
  const unsat = unsatisfied * 100;
  const rule = STAR_RULES.find(
    (r) =>
      (r.satisfiedAtLeast !== undefined && sat >= r.satisfiedAtLeast * total) ||
      (r.satisfiedBelow !== undefined && sat < r.satisfiedBelow * total) ||
      (r.unsatisfiedAtLeast !== undefined && unsat >= r.unsatisfiedAtLeast * total),
  );
  const change = rule ? rule.change : 0;

  return Math.min(MAX_STARS, Math.max(MIN_STARS, stars + change));
}
