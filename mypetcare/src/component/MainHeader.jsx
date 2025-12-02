import { Dog, Cat } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useAnimal } from "./components/AnimalContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const { selectedAnimal, setSelectedAnimal } = useAnimal();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md">
      {/* 강아지/고양이 선택 */}
      <div className="relative flex border border-gray-300 rounded-lg p-2 w-[220px] h-10 bg-gray-50">
        <motion.div
          layout
          className="absolute rounded bg-yellow-100"
          style={{
            width: "108px",
            height: "100%",
            top: 0,
            left: 0,
            borderRadius: "0.5rem",
          }}
          animate={{
            x: selectedAnimal === "dog" ? 0 : 110,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 35 }}
        />
        <button
          onClick={() => setSelectedAnimal("dog")}
          className="w-1/2 relative z-10 flex flex-row gap-2 items-center justify-center"
        >
          <Dog className="text-orange-500 w-5 h-5" />
          <span className="text-xs font-semibold">강아지</span>
        </button>
        <button
          onClick={() => setSelectedAnimal("cat")}
          className="w-1/2 relative z-10 flex flex-row gap-2 items-center justify-center"
        >
          <Cat className="text-orange-500 w-5 h-5" />
          <span className="text-xs font-semibold">고양이</span>
        </button>
      </div>

      {/* 네비게이션 */}
      <nav className="flex gap-4 text-sm text-gray-600">
        <a href="/">홈</a>
        <a href="/product">마켓</a>
        <a href="/category">카테고리</a>
        <a href="/profile">마이페이지</a>
        {token ? (
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-orange-500"
          >
            로그아웃
          </button>
        ) : (
          <a href="/login">로그인</a>
        )}
      </nav>
    </header>
  );
}
