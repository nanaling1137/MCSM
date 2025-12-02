import React, { useState } from "react";
import { useAnimal } from "./components/AnimalContext.jsx";
import { useNavigate } from "react-router-dom";

import Header from "./MainHeader.jsx";
import catImage from "../assets/cat.jpg";
import { categories } from "./page/categorypage.jsx";

export default function Main() {
  
  const { selectedAnimal, setSelectedAnimal } = useAnimal();
  const [selectedCategory, setSelectedCategory] = useState("food");

  const subCategories = categories[selectedAnimal][selectedCategory].slice(0, 8);
  const navigate = useNavigate();

  const handleCategoryClick = (keyword) => {
    navigate(`/product?species=${selectedAnimal}&keyword=${keyword}`);
  };

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
        
        {/* 헤더 */}
        <Header selectedAnimal={selectedAnimal} setSelectedAnimal={setSelectedAnimal} />

        {/* 광고 배너 */}
        <div className="flex-shrink-0">
          <img
            src={catImage}
            alt="귀여운 고양이"
            className="rounded-xl shadow-md w-full object-cover h-48"
          />
        </div>


        {/* 메인 컨텐츠 */}
        <main className="flex flex-col gap-6 flex-grow">
          {/* 대분류 선택 */}
          <div className="flex justify-center gap-6">
            {["food", "snack", "supplies"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-lg shadow-md font-semibold ${
                  selectedCategory === cat
                    ? "bg-orange-500 text-white"
                    : "bg-white text-gray-700 hover:bg-yellow-100"
                }`}
              >
                {cat === "food" ? "사료" : cat === "snack" ? "간식" : "용품"}
              </button>
            ))}
          </div>

          {/* 세부 카테고리 (최대 8개) */}
          <div className="flex flex-1 justify-center items-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 place-items-center">
              {subCategories.map(({ label, value }) => (
                <div
                  key={value}
                  onClick={() => handleCategoryClick(value)} 
                  className="w-20 h-15 bg-yellow-50 hover:bg-yellow-100 hover:shadow-lg rounded-lg shadow flex items-center justify-center hover:bg-yellow-50 cursor-pointer transition"
                >
                  <p className="text-xs font-medium text-gray-700 text-center">{label}</p>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>

  );
}
