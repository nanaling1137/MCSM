import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { callAPI } from './auth';

export default function UserRegister() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const handleRegister = async () => {
    try {
      const result = await callAPI('register', 'POST', {
        userEmail: email,
        userPW: pw
      });

      Swal.fire({
        icon: 'success',
        title: '회원가입 완료!',
        text: '이제 로그인할 수 있어요 😊',
        confirmButtonText: '확인'
      });

      setEmail('');
      setPw('');
      navigate('/login');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: '회원가입 실패',
        text: err.message || '서버 오류가 발생했습니다.',
        confirmButtonText: '닫기'
      });
    }
  };

  return (
    <div className="w-full h-screen bg-yellow-200 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-6">
        
        {/* 제목 */}
        <h2 className="text-2xl font-bold text-orange-500 text-center">회원가입</h2>

        {/* 이메일 입력 */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">이메일</label>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-400"
            type="email"
            placeholder="이메일을 입력하세요"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        {/* 비밀번호 입력 */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">비밀번호</label>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-400"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={pw}
            onChange={e => setPw(e.target.value)}
          />
        </div>

        {/* 버튼 영역 */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={handleRegister}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition font-semibold"
          >
            회원가입
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition font-semibold"
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
