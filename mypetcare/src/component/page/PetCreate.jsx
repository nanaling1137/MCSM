import { useEffect, useState } from "react";
import callAPI from "../login/auth.jsx";
import { useAnimal } from "../components/AnimalContext.jsx";
import Header from "../MainHeader.jsx";

export default function ProfilePage() {
  const { selectedAnimal, setSelectedAnimal } = useAnimal();
  const [userProfile, setUserProfile] = useState("");
  const [pets, setPets] = useState([]);
  const [newPet, setNewPet] = useState({
    pet_name: "",
    pet_species: "dog",
    pet_age: "",
    weight: "",
    health_interests: "",
    custom_note: "",
    pet_imageURL: "",
  });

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

  const handlePetRegister = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const created = await callAPI("profile/pets", "POST", newPet, token);
    setPets((prev) => [...prev, created]); // 등록 후 카드에 추가
    setNewPet({
      pet_name: "",
      pet_species: "dog",
      pet_age: "",
      weight: "",
      health_interests: "",
      custom_note: "",
      pet_imageURL: "",
    });
  };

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

        {/* 펫 등록 폼 */}
        <form
          onSubmit={handlePetRegister}
          className="bg-yellow-50 rounded-lg shadow p-6 space-y-4"
        >
          <h3 className="text-xl font-semibold mb-2 text-orange-500">펫 등록</h3>
          <input
            type="text"
            placeholder="이름"
            value={newPet.pet_name}
            onChange={(e) => setNewPet({ ...newPet, pet_name: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
          <select
            value={newPet.pet_species}
            onChange={(e) => setNewPet({ ...newPet, pet_species: e.target.value })}
            className="w-full border rounded p-2"
          >
            <option value="dog">강아지</option>
            <option value="cat">고양이</option>
          </select>
          <input
            type="number"
            placeholder="나이"
            value={newPet.pet_age}
            onChange={(e) => setNewPet({ ...newPet, pet_age: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
          <input
            type="number"
            placeholder="체중(kg)"
            value={newPet.weight}
            onChange={(e) => setNewPet({ ...newPet, weight: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
          <input
            type="text"
            placeholder="건강 관심사"
            value={newPet.health_interests}
            onChange={(e) => setNewPet({ ...newPet, health_interests: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
          <input
            type="text"
            placeholder="메모"
            value={newPet.custom_note}
            onChange={(e) => setNewPet({ ...newPet, custom_note: e.target.value })}
            className="w-full border rounded p-2"
          />
          <input
            type="text"
            placeholder="이미지 URL"
            value={newPet.pet_imageURL}
            onChange={(e) => setNewPet({ ...newPet, pet_imageURL: e.target.value })}
            className="w-full border rounded p-2"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 text-white rounded p-2 hover:bg-orange-600 transition"
          >
            등록하기
          </button>
        </form>

        {/* 반려동물 카드 */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-orange-500">반려동물 정보</h3>
          {pets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pets.map((pet) => (
                <div
                  key={pet.pet_id}
                  className="bg-yellow-50 border rounded-lg shadow p-4 hover:bg-yellow-100 transition flex flex-col items-center"
                >
                  {pet.pet_imageURL ? (
                    <img
                      src={pet.pet_imageURL}
                      alt={pet.pet_name}
                      className="w-32 h-32 object-cover rounded-full mb-4"
                    />
                  ) : (
                    <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                      <span className="text-gray-400">No Image</span>
                    </div>
                  )}
                  <h4 className="font-bold text-gray-800 mb-2">{pet.pet_name}</h4>
                  <p className="text-sm text-gray-700">종: {pet.pet_species}</p>
                  <p className="text-sm text-gray-700">나이: {pet.pet_age}살</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">등록된 반려동물이 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}
