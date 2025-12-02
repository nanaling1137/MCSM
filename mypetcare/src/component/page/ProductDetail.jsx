import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import callAPI from "../login/auth";
import { Image as ImageIcon, ArrowLeft } from "lucide-react";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await callAPI(`products/${id}`, "GET", {}, token);
        setProduct(response);
      } catch (err) {
        console.error("상품 상세 조회 실패:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">상품 정보를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-3xl h-[90vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b bg-yellow-50">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">뒤로가기</span>
          </button>
          <h1 className="text-lg font-bold text-gray-800">{product.product_name}</h1>
          <div className="w-5 h-5" />
        </div>

        {/* 본문 */}
        <div className="flex flex-row gap-6 p-6 overflow-y-auto scrollbar-hide">
          {/* 이미지 영역 */}
          <div className="w-1/2 flex items-center justify-center">
            {product.image_URL ? (
              <img
                src={`http://localhost:5000${product.image_URL}`}
                alt={product.product_name}
                className="w-48 h-48 object-cover rounded-lg shadow"
              />
            ) : (
              <div className="w-48 h-48 flex items-center justify-center bg-gray-100 rounded-lg">
                <ImageIcon className="w-12 h-12 text-gray-400" />
              </div>
            )}
          </div>

          {/* 상품 정보 */}
          <div className="w-1/2 flex flex-col justify-center gap-4">
            <h2 className="text-2xl font-bold text-gray-900">{product.product_name}</h2>
            <p className="text-lg font-semibold text-orange-600">{product.product_price}원</p>
          </div>
        </div>

        <div className="flex flex-row items-center justify-between text-sm border-t text-gray-600 mt-2 gap-3 p-4">
            <div className="flex flex-row gap-3 items-center justify-center ml-15">
                <p>키워드: {product.target_keywords}</p>
                <p>카테고리: {product.category_type}</p>
            </div>
            <button className="px-10 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition">
              구매하기
            </button> 
        </div>

        {/* 설명 */}
        <div className="w-full flex justify-center">
            <div className="w-[600px] flex flex-col px-6 py-4 bg-yellow-50 border border-gray-300 rounded-b-lg mt-4">
                <h3 className="text-md font-semibold text-gray-800 mb-2 border-b border-gray-300">상품 설명</h3>
                <p className="text-gray-700 leading-relaxed">
                {product.product_description || "상품 설명이 없습니다."}
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;
