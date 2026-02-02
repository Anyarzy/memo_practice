// src/App.tsx

import MemoForm from './components/MemoForm';
import MemoList from './components/MemoList';
import type {Memo} from './types';
import useLocalStorage from './hooks/useLocalStorage';
import './styles/App.css';

function App() {
  /**
   * 메모 목록 상태 (localStorage 연동)
   * 
   * useLocalStorage<Memo[]>('memos', [])
   * - 'memos' : localStorage에 저장될 키 이름
   * - Memo[]  : 이 상태는 Memo 타입의 배열임을 명시
   * - ([])    : 초기값은 빈 배열 (localStorage에 데이터가 없을 때)
   * 
   * memos    : 현재 상태 값 (읽기용)
   * setMemos : 상태를 변경하는 함수 (쓰기용)
   * 
   * 이제 memos가 변경될 때마다 자동으로 localStorage에 저장됩니다!
   */
  const [memos, setMemos] = useLocalStorage<Memo[]>('memos', []);

  /**
   * 새 메모 추가 함수
   * 
   * @param content - 사용자가 입력한 메모 내용
   */
  const handleAddMemo = (content: string) => {
    // 1. 새 메모 객체 생성
    const newMemo: Memo = {
      id: Date.now(),                    // 현재 시간을 ID로 사용 (고유값 보장)
      content: content,                   // 사용자 입력 내용
      createdAt: new Date().toISOString(), // ISO 형식 날짜 문자열
      updatedAt: new Date().toISOString(),
    };

    // 2. 기존 메모 배열에 새 메모 추가
    // spread 연산자(...)로 기존 배열을 펼치고, 맨 앞에 새 메모 추가
    setMemos([newMemo, ...memos]);
  };

  /**
   * 메모 수정 함수
   * 
   * @param id - 수정할 메모의 ID
   * @param content - 새로운 내용
   */
  const handleUpdateMemo = (id: number, content: string) => {
    // map으로 배열을 순회하면서 해당 ID의 메모만 수정
    setMemos(
      memos.map((memo) =>
        memo.id === id
          ? {
              ...memo,                           // 기존 속성 유지
              content: content,                   // 내용만 변경
              updatedAt: new Date().toISOString(), // 수정 시간 업데이트
            }
          : memo  // 다른 메모는 그대로 유지
      )
    );
  };

  /**
   * 메모 삭제 함수
   * 
   * @param id - 삭제할 메모의 ID
   */
  const handleDeleteMemo = (id: number) => {
    // filter로 해당 ID가 아닌 메모들만 남김
    setMemos(memos.filter((memo) => memo.id !== id));
  };

    const handleClearAll = () => {
    if (memos.length === 0) {
      alert('삭제할 메모가 없습니다.');
      return;
    }
    
    if (window.confirm(`정말 ${memos.length}개의 메모를 모두 삭제하시겠습니까?`)) {
      setMemos([]);
    }
  };

  return (
    <div className="app">
      <h1 className="app-title">📝 메모장</h1>
      
      <MemoForm onAddMemo={handleAddMemo} />
      
      <MemoList
        memos={memos}
        onUpdateMemo={handleUpdateMemo}
        onDeleteMemo={handleDeleteMemo}
      />

      <p className="memo-count">
        총 {memos.length}개의 메모
      </p>

      <button onClick={handleClearAll} className="clear-all-button">
        🗑️모든 메모 삭제
      </button>
    </div>
  );
}

export default App;