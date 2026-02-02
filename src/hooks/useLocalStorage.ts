// src/hooks/useLocalStorage.ts

import { useState, useEffect } from 'react';

/**
 * Custom hook for managing state with localStorage persistence
 * 
 * @param key - The localStorage key to store data under
 * @param initialValue - Default value if no data exists in localStorage
 * @returns [storedValue, setValue] - Same API as useState
 */
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  /**
   * Initialize state with value from localStorage or use initialValue
   */
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // localStorage에서 데이터 가져오기
      const item = window.localStorage.getItem(key);
      
      // 데이터가 있으면 JSON 파싱, 없으면 초기값 사용
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // 파싱 에러나 localStorage 접근 에러 처리
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * storedValue가 변경될 때마다 localStorage에 저장
   */
  useEffect(() => {
    try {
      // 값을 JSON 문자열로 변환하여 localStorage에 저장
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      // 저장 에러 처리 (예: 용량 초과)
      console.error(`Error saving to localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
