import { useEffect, useState } from "react";
import callAPI from "../login/auth.jsx";
import { useAnimal } from "../components/AnimalContext.jsx";
import Header from "../MainHeader.jsx";
import PetCreateModal from "../modal/PetCreateModal.jsx";

export default function ProfilePage() {
  const { selectedAnimal, setSelectedAnimal } = useAnimal();
  const [userProfile, setUserProfile] = useState("");
  const [pets, setPets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchUserProfile = async () => {
      const data = await callAPI("profile/user", "GET", {}, token);
      setUserProfile(data);
    };

    const fetchPets = async () => {
      const data = await callAPI("profile/pet", "GET", {}, token);
      setPets(data);
    };

    fetchUserProfile();
    fetchPets();
  }, []);

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-4xl h-[90vh] bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-8 overflow-y-auto scrollbar-hide">
        
        {/* 헤더 */}
        <Header selectedAnimal={selectedAnimal} setSelectedAnimal={setSelectedAnimal} />

        {/* 프로필 정보 */}
        <div className="bg-yellow-50 rounded-lg shadow p-6">
          {userProfile ? (
            <>
              <h2 className="text-2xl font-bold mb-4 text-orange-500">내 프로필</h2>
              <p className="mb-2 text-gray-700">이메일: {userProfile.user_email}</p>
              <p className="mb-6 text-gray-700">가입일: {userProfile.created_At}</p>
            </>
          ) : (
            <p className="text-gray-500">프로필 정보를 불러오는 중...</p>
          )}
        </div>

        {/* 펫 등록 버튼 */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-400 text-white px-4 py-2 rounded-lg shadow hover:bg-orange-600 transition"
        >
          + 펫 등록
        </button>

        {/* 반려동물 카드 */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-orange-500">반려동물 정보</h3>
          {pets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pets.map((pet) => (
                <div
                  key={pet.pet_id}
                  className="bg-yellow-50 border rounded-lg shadow p-4 hover:bg-yellow-100 transition flex flex-row items-center"
                >
                  {pet.pet_imageURL ? (
                    <img
                      src={`http://localhost:5000${pet.pet_imageURL}`}
                      alt={pet.pet_name}
                      className="w-25 h-25 object-cover rounded-lg mb-4"
                    />
                    
                  ) : (
                    <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                      <span className="text-gray-400">No Image</span>
                    </div>
                  )}
                  <div className="ml-4">

                  <h4 className="font-bold text-gray-800 mb-2">이름 : {pet.pet_name}</h4>
                  <p className="text-sm text-gray-700">나이: {pet.pet_age}살</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">등록된 반려동물이 없습니다.</p>
          )}
        </div>
      </div>

      {/* 모달 */}
      {isModalOpen && (
        <PetCreateModal
          isOpen={isModalOpen}   // ✅ 추가
          onClose={() => setIsModalOpen(false)}
          onRegister={(newPet) => setPets((prev) => [...prev, newPet])}
        />
      )}

    </div>
  );
}
