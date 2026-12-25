// 선반에 진열되는 과자 3종 — 포장 이미지, 크기, 가격표 정보
import CUP_IMG from "../../assets/cup.webp";
import CUP_OPEN_IMG from "../../assets/cup-open.webp";
import MUSH_IMG from "../../assets/mushroom.webp";
import MUSH_OPEN_IMG from "../../assets/mushroom-open.webp";
import ANIM_IMG from "../../assets/animals.webp";
import ANIM_OPEN_IMG from "../../assets/animals-open.webp";

export const PKG_IMG = { potato: CUP_IMG, mushroom: MUSH_IMG, animals: ANIM_IMG };
export const OPEN_IMG = { potato: CUP_OPEN_IMG, mushroom: MUSH_OPEN_IMG, animals: ANIM_OPEN_IMG };
// opened art that extends sideways: scale so the box part stays the same size, anchor left
export const OPEN_FIT = { mushroom: { scale: 895 / 769, left: true } };
// 포장 종류별 표시 폭
export const PKG_W = { cup: 100, abox: 150, mbox: 172 };
export const REAL = {
  potato:   { name: "じゃがりこ サラダ",        sub: "カルビー　57g",        jan: "4901330578909" },
  mushroom: { name: "きのこの山",              sub: "明治　66g",             jan: "4902777237596" },
  animals:  { name: "たべっ子どうぶつ バター味", sub: "ギンビス　63g",        jan: "4901588130652" },
};
