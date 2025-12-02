// AnimalContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AnimalContext = createContext();

export function AnimalProvider({ children }) {
  const [selectedAnimal, setSelectedAnimal] = useState(() => {
    // 초기값을 localStorage에서 불러오기
    return localStorage.getItem("selectedAnimal") || "dog";
  });

  // 상태가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem("selectedAnimal", selectedAnimal);
  }, [selectedAnimal]);

  return (
    <AnimalContext.Provider value={{ selectedAnimal, setSelectedAnimal }}>
      {children}
    </AnimalContext.Provider>
  );
}

export function useAnimal() {
  return useContext(AnimalContext);
}
