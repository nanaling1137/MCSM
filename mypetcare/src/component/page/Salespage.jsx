import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Header from "../MainHeader.jsx";
import { useAnimal } from "../components/AnimalContext.jsx";
import ProductModal from "../modal/ProductCreate.jsx";
import callAPI from "../login/auth.jsx";

export default function Salespage() {
  const { selectedAnimal, setSelectedAnimal } = useAnimal();
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      const token = localStorage.getItem("token");
      const response = await callAPI("products", "POST", formData, token);

      Swal.fire({
        icon: "success",
        title: "상품 등록 완료!",
        text: "상품이 성공적으로 등록되었습니다 😊",
        confirmButtonText: "확인",
      });
      fetchProducts(); // 등록 후 다시 불러오기
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "상품 등록 실패",
        text: err.message || "서버 오류가 발생했습니다.",
        confirmButtonText: "닫기",
      });
    }
  };

  // ✅ 공통 fetchProducts 함수
  const fetchProducts = async () => {
    const queryParams = new URLSearchParams(location.search);
    const species = queryParams.get("species") || selectedAnimal; // species 기본값은 선택된 동물
    const keyword = queryParams.get("keyword");
    const categoryType = queryParams.get("categoryType");

    let endpoint = "products";
    const params = [];
    if (species) params.push(`species=${species}`);
    if (keyword) params.push(`keyword=${keyword}`);
    if (categoryType) params.push(`categoryType=${categoryType}`);
    if (params.length) endpoint = `products?${params.join("&")}`;

    const data = await callAPI(endpoint, "GET");
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, [location.search, selectedAnimal]); // ✅ selectedAnimal 변경 시 다시 fetch

  // 🔑 species → keyword → category 그룹핑
  const groupedBySpecies = products.reduce((acc, p) => {
    const species = p.target_species || "기타";
    if (!acc[species]) acc[species] = [];
    acc[species].push(p);
    return acc;
  }, {});

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
        {/* 헤더 */}
        <Header selectedAnimal={selectedAnimal} setSelectedAnimal={setSelectedAnimal} />

        {/* 상품 리스트 (선택된 종만 표시) */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {groupedBySpecies[selectedAnimal]?.map((p, idx) => (
            <ProductCard key={idx} product={p} />
          ))}
        </div>

        {/* 상품등록 버튼 */}
        <div className="p-4 flex justify-end">
          <button
            className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
            onClick={() => setIsModalOpen(true)}
          >
            상품등록
          </button>
          <ProductModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}


import { Image as ImageIcon } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="bg-white border rounded-lg shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden
    hover:shadow-lg" onClick={() => window.location.href = `/product/${product.product_id}`}>
      {/* 이미지 영역 */}
      {product.image_URL ? (
        <img
          src={`http://localhost:5000${product.image_URL}`}   // ✅ 절대 URL 붙이기
          alt={product.product_name}
          className="w-full h-40 object-cover"
        />
      ) : (
        <div className="w-full h-40 flex items-center justify-center bg-gray-100">
          <ImageIcon className="w-12 h-12 text-gray-400" />
        </div>
      )}

      {/* 상품 정보 */}
      <div className="p-4">
        <h5 className="font-semibold text-gray-900 truncate">
          {product.product_name}
        </h5>
        <p className="text-sm font-medium text-orange-600 mt-2">
          {product.product_price}원
        </p>
      </div>
    </div>
  );
}
