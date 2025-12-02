import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../MainHeader.jsx";
import { useAnimal } from "../components/AnimalContext.jsx";

const categories = {
  cat: {
    food: [
      { label: "키튼", value: "kitten" },
      { label: "어덜트", value: "adult" },
      { label: "시니어", value: "senior" },
      { label: "전연령", value: "all_ages" },
      { label: "주식 캔", value: "canned_food" },
      { label: "파우치", value: "pouch_food" },
      { label: "건식사료", value: "dry_food" },
      { label: "에어/동결사료", value: "freeze_dried_food" },
      { label: "체중조절", value: "weight_control" },
      { label: "요로기계", value: "urinary_health" },
      { label: "헤어볼", value: "hairball_control" },
      { label: "피부/피모", value: "skin_coat" },
      { label: "장/소화", value: "digestive_health" },
      { label: "기타", value: "other_food" },
    ],
    snack: [
      { label: "간식캔", value: "snack_canned" },
      { label: "간식 파우치", value: "snack_pouch" },
      { label: "동결/건조", value: "freeze_dried_snack" },
      { label: "수제간식", value: "homemade_snack" },
      { label: "캣닢/캣그라스", value: "catnip_grass" },
      { label: "저키", value: "jerky" },
      { label: "스낵", value: "snack" },
      { label: "통살/소시지", value: "meat_sausage" },
      { label: "덴탈간식", value: "dental_snack" },
      { label: "파우더/토핑", value: "powder_topping" },
      { label: "우유/분유/음료", value: "milk_formula_drink" },
      { label: "영양/기능", value: "nutritional_functional" },
      { label: "처방식", value: "prescription_diet" },
    ],
    supplies: [
      { label: "화장실/모래", value: "litter_box" },
      { label: "스크래쳐", value: "scratcher" },
      { label: "장난감", value: "toys" },
      { label: "기타 용품", value: "other_supplies" },
    ],
  },
  dog: {
    food: [
      { label: "퍼피", value: "puppy" },
      { label: "어덜트", value: "adult" },
      { label: "시니어", value: "senior" },
      { label: "전연령", value: "all_ages" },
      { label: "습식사료", value: "wet_food" },
      { label: "소프트사료", value: "soft_food" },
      { label: "에어/동결사료", value: "freeze_dried_food" },
      { label: "건식사료", value: "dry_food" },
      { label: "체중조절", value: "weight_control" },
      { label: "피부/피모", value: "skin_coat" },
      { label: "장/소화", value: "digestive_health" },
      { label: "중성화", value: "neutered" },
      { label: "스트레스완화", value: "stress_relief" },
      { label: "눈/눈물", value: "eye_health" },
      { label: "뼈/관절", value: "joint_bone" },
      { label: "기타", value: "other_food" },
    ],
    snack: [
      { label: "수제간식", value: "homemade_snack" },
      { label: "빵", value: "bread" },
      { label: "케이크", value: "cake" },
      { label: "덴탈껌", value: "dental_chew" },
      { label: "뼈간식", value: "bone_snack" },
      { label: "껌", value: "chew" },
      { label: "동결/건조", value: "freeze_dried_snack" },
      { label: "저키", value: "jerky" },
      { label: "사사미/육포", value: "sasami_jerky" },
      { label: "캔/파우치", value: "canned_pouch_snack" },
      { label: "소시지", value: "sausage" },
      { label: "비스켓/쿠키", value: "biscuit_cookie" },
      { label: "파우더/토핑", value: "powder_topping" },
      { label: "우유/분유/음료", value: "milk_formula_drink" },
      { label: "영양/기능", value: "nutritional_functional" },
      { label: "처방식", value: "prescription_diet" },
    ],
    supplies: [
      { label: "리드줄", value: "leash" },
      { label: "하네스", value: "harness" },
      { label: "장난감", value: "toys" },
      { label: "옷/패션", value: "clothes" },
      { label: "기타 용품", value: "other_supplies" },
    ],
  },
};

export default function CategoryPage() {
  const navigate = useNavigate();
  const { selectedAnimal, setSelectedAnimal } = useAnimal();

  const handleClick = (species, keyword, categoryType) => {
    navigate(`/product?species=${species}&keyword=${keyword}&categoryType=${categoryType}`);
  };

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-8 overflow-y-auto scrollbar-hide">
        
        {/* 헤더 */}
        <Header selectedAnimal={selectedAnimal} setSelectedAnimal={setSelectedAnimal} />

        {/* 카테고리 리스트 */}
        <div className="flex-grow space-y-8">
          {Object.entries(categories[selectedAnimal]).map(([keyword, categoryList]) => (
            <div key={keyword}>
              <h4 className="text-xl font-bold mb-4 text-orange-500">
                {keyword === "food"
                  ? "사료"
                  : keyword === "snack"
                  ? "간식"
                  : "용품"}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {categoryList.map((c) => (
                  <button
                    key={c.value}
                    className="bg-yellow-50 rounded-lg shadow p-4 text-center text-sm font-medium text-gray-700 hover:bg-yellow-100 transition cursor-pointer"
                    onClick={() => handleClick(selectedAnimal, keyword, c.value)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { categories };