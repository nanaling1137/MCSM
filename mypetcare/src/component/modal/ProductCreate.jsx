// modal/ProductCreate.jsx
import React, { useState } from "react";

// 세부 카테고리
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

export default function ProductModal({ isOpen, onClose, onSubmit }) {
  const [errors, setErrors] = useState([]);
  const [form, setForm] = useState({
    product_name: "",
    product_description: "",
    product_price: "",
    target_species: "dog",
    target_keywords: "food",
    category_type: "",
    imageFile: null,     // ✅ 파일 저장
    previewURL: "",      // ✅ 미리보기
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({ ...prev, imageFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prev) => ({ ...prev, previewURL: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ FormData로 변환
    const formData = new FormData();
    formData.append("product_name", form.product_name);
    formData.append("product_description", form.product_description);
    formData.append("product_price", form.product_price);
    formData.append("target_species", form.target_species);
    formData.append("target_keywords", form.target_keywords);
    formData.append("category_type", form.category_type);
    if (form.imageFile) {
      formData.append("image", form.imageFile);
    }

    onSubmit(formData); // 서버에 FormData 전달
    onClose();
  };

  if (!isOpen) return null;

  const availableCategories =
    categories[form.target_species]?.[form.target_keywords] || [];

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6">
        <h2 className="text-xl font-bold mb-4">상품 등록</h2>

        {errors.length > 0 && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-3">
            다음 항목을 입력해주세요: {errors.join(", ")}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-row gap-4 justify-between">
          <div className="flex flex-col w-1/2">
            <label className="block mb-1 font-medium whitespace-nowrap">상품 이름</label>
            <input
              type="text"
              name="product_name"
              placeholder="상품 이름"
              value={form.product_name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          <div className="flex flex-col w-1/2">
            <label className="block mb-1 font-medium whitespace-nowrap">상품 가격</label>
            <input
              type="number"
              name="product_price"
              placeholder="상품 가격"
              value={form.product_price}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        
          {/* 종 선택 */}
          <div className="flex gap-4 border-t p-2">
            <label>
              <input
                type="radio"
                name="target_species"
                value="dog"
                checked={form.target_species === "dog"}
                onChange={handleChange}
              />
              강아지
            </label>
            <label>
              <input
                type="radio"
                name="target_species"
                value="cat"
                checked={form.target_species === "cat"}
                onChange={handleChange}
              />
              고양이
            </label>
          </div>

          {/* 큰 틀 카테고리 */}
          <select
            name="target_keywords"
            value={form.target_keywords}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="food">사료</option>
            <option value="snack">간식</option>
            <option value="supplies">용품</option>
          </select>

          {/* 세부 카테고리 */}
          <select
            name="category_type"
            value={form.category_type}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">세부 카테고리 선택</option>
            {availableCategories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          {/* 이미지 업로드 */}
          <div className="border-dashed border-2 border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="productImageInput"
            />
            <label htmlFor="productImageInput" className="cursor-pointer text-gray-600">
              {form.previewURL ? (
                <img
                  src={form.previewURL}
                  alt="미리보기"
                  className="w-32 h-32 object-cover mx-auto rounded-md"
                />
              ) : (
                "이미지를 선택하거나 드래그하세요"
              )}
            </label>
          </div>

          <textarea
              name="product_description"
              placeholder="상품 설명"
              value={form.product_description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
            >
              등록
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}