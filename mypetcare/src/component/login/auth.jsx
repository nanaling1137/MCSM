// client/src/api/auth.js
import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

// 통합 API 호출 함수
export const callAPI = async (endpoint, method = 'GET', data = {}, token = null) => {
    try {
      // 로그인/회원가입은 토큰 없이 처리
      if (endpoint === 'login' || endpoint === 'register') {
        const response = await axios.post(`${BASE_URL}/${endpoint}`, data);
        return response.data;
      }
  
      // 그 외 API는 토큰 포함
      const config = {
        method,
        url: `${BASE_URL}/${endpoint}`,
        headers: {},
        data
      };

      // FormData일 경우 Content-Type 자동 설정
      if (data instanceof FormData) {
        config.headers["Content-Type"] = "multipart/form-data";
      }
  
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }      
  
      const response = await axios(config);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
};

  
export default callAPI;