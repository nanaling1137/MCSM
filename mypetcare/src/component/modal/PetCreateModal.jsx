import { useState } from "react";
import callAPI from "../login/auth.jsx";
import { X } from "lucide-react";

export default function PetCreateModal({ isOpen, onClose, onRegister }) {
  const [errors, setErrors] = useState([]);
  const [form, setForm] = useState({
    pet_name: "",
    pet_species: "dog",
    pet_age: "",
    weight: "",
    health_interests: "",
    custom_note: "",
    pet_imageFile: null, // ✅ 파일 저장
    previewURL: "",       // ✅ 미리보기
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({ ...prev, pet_imageFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prev) => ({ ...prev, previewURL: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    // ✅ FormData로 파일 업로드 준비
    const formData = new FormData();
    formData.append("pet_name", form.pet_name);
    formData.append("pet_species", form.pet_species);
    formData.append("pet_age", form.pet_age);
    formData.append("weight", form.weight);
    formData.append("health_interests", form.health_interests);
    formData.append("custom_note", form.custom_note);
    formData.append("pet_image", form.pet_imageFile); // ✅ multer와 동일한 키
    

    try {
      const created = await callAPI("profile/pets", "POST", formData, token);
      onRegister(created);
      onClose();
    } catch (err) {
      console.error("펫 등록 실패:", err);
      setErrors(["등록 실패"]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold mb-4">펫 등록</h2>

        {errors.length > 0 && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-3">
            {errors.join(", ")}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="pet_name"
            placeholder="이름"
            value={form.pet_name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <select
            name="pet_species"
            value={form.pet_species}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="dog">강아지</option>
            <option value="cat">고양이</option>
          </select>
          <input
            type="number"
            name="pet_age"
            placeholder="나이"
            value={form.pet_age}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            name="weight"
            placeholder="체중(kg)"
            value={form.weight}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            name="health_interests"
            placeholder="건강 관심사"
            value={form.health_interests}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            name="custom_note"
            placeholder="메모"
            value={form.custom_note}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {/* 이미지 업로드 */}
          <div className="border-dashed border-2 border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="petImageInput"
            />
            <label htmlFor="petImageInput" className="cursor-pointer text-gray-600">
              {form.previewURL ? (
                <img
                  src={form.previewURL}
                  alt="미리보기"
                  className="w-32 h-32 object-cover mx-auto rounded-full"
                />
              ) : (
                "이미지를 선택하거나 드래그하세요"
              )}
            </label>
          </div>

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
