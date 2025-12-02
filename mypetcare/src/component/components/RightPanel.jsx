import React, { useState } from "react";
import MainHeader from "../MainHeader.jsx";
import { Dog, Cat, Bone, Utensils, Package } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const dogCategories = [
  { icon: <Bone />, label: "강아지 사료", keyword: "dog-food" },
  { icon: <Utensils />, label: "강아지 간식", keyword: "dog-snack" },
  { icon: <Package />, label: "강아지 용품", keyword: "dog-supplies" },
];

const catCategories = [
  { icon: <Bone />, label: "고양이 사료", keyword: "cat-food" },
  { icon: <Utensils />, label: "고양이 간식", keyword: "cat-snack" },
  { icon: <Package />, label: "고양이 용품", keyword: "cat-supplies" },
];

export default function RightPanel() {
  const [selectedAnimal, setSelectedAnimal] = useState("dog");
  const navigate = useNavigate();

  const handleCategoryClick = (keyword) => {
    navigate(`/product?species=${selectedAnimal}&keyword=${keyword}`);
  };

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full bg-white h-full">
        {/* 헤더 */}
        <MainHeader />

        {/* 광고 배너 */}
        <div>
          <img
            src="https://placekitten.com/300/200"
            alt="귀여운 고양이"
            className="p-6 rounded-lg shadow-md mb-6 w-full h-60 object-cover"
          />
        </div>

        {/* 상위 선택 (강아지/고양이) */}
        <div className="relative flex justify-center mb-6">
          <div className="relative flex border border-gray-300 rounded p-2 w-[200px] h-14">
            <motion.div
              layout
              className="absolute rounded bg-yellow-100"
              style={{
                width: "98px",
                height: "100%",
                top: 0,
                left: 0,
                borderRadius: "0.3rem",
              }}
              animate={{
                x: selectedAnimal === "dog" ? 0 : 100,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
            />
            <button
              onClick={() => setSelectedAnimal("dog")}
              className="w-1/2 relative z-10 flex flex-col items-center justify-center"
            >
              <Dog className="text-orange-500 text-3xl mb-1" />
            </button>
            <button
              onClick={() => setSelectedAnimal("cat")}
              className="w-1/2 relative z-10 flex flex-col items-center justify-center"
            >
              <Cat className="text-orange-500 text-3xl mb-1" />
            </button>
          </div>
        </div>

        {/* 하위 카테고리 */}
        <div className="grid grid-cols-2 gap-4 text-center text-xs text-gray-700 px-4">
          {(selectedAnimal === "dog" ? dogCategories : catCategories).map(
            ({ icon, label, keyword }, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-200 cursor-pointer"
                onClick={() => handleCategoryClick(keyword)}
              >
                <div className="text-orange-500 mb-2 text-4xl">{icon}</div>
                <p className="text-gray-700 font-medium">{label}</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
