export default function LeftPanel() {
    return (
      <div className="p-6 h-full flex flex-col justify-between">
        {/* 브랜드 이름 */}
        <h1 className="text-3xl font-bold text-orange-500 mb-4">펫스캐너</h1>
  
        {/* 검색창 */}
        <input
          type="text"
          placeholder="검색어를 입력하세요"
          className="p-2 rounded-lg border shadow-sm mb-6"
        />
  
        {/* 랭킹 리스트 */}
        <div>
          <h2 className="text-lg font-semibold mb-2">인기 랭킹</h2>
          <ul className="space-y-2 text-sm">
            <li>1. 유산균</li>
            <li>2. 배변 패드</li>
            <li>3. 오래먹는 간식</li>
            <li>4. 사료 상품</li>
          </ul>
        </div>
      </div>
    );
  }
  