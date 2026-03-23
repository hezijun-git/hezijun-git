import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = '@jiyiji/memos';

const MemoContext = createContext(null);

function buildTitle(content) {
  const firstLine = content.split('\n').find((line) => line.trim());
  return firstLine ? firstLine.trim() : '未命名备忘录';
}

export function MemoProvider({ children }) {
  const [memos, setMemos] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function loadMemos() {
      try {
        const rawValue = await AsyncStorage.getItem(STORAGE_KEY);

        if (rawValue) {
          setMemos(JSON.parse(rawValue));
        }
      } catch (error) {
        console.warn('Failed to load memos:', error);
      } finally {
        setIsReady(true);
      }
    }

    loadMemos();
  }, []);

  const persistMemos = async (nextMemos) => {
    setMemos(nextMemos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextMemos));
  };

  const value = useMemo(
    () => ({
      isReady,
      memos,
      getMemoById: (id) => memos.find((memo) => memo.id === id) ?? null,
      addMemo: async (content) => {
        const timestamp = new Date().toISOString();
        const nextMemo = {
          id: Date.now().toString(),
          title: buildTitle(content),
          content,
          updatedAt: timestamp,
        };

        await persistMemos([nextMemo, ...memos]);
        return nextMemo;
      },
      updateMemo: async (id, content) => {
        const timestamp = new Date().toISOString();
        const nextMemos = memos.map((memo) =>
          memo.id === id
            ? {
                ...memo,
                title: buildTitle(content),
                content,
                updatedAt: timestamp,
              }
            : memo
        );

        nextMemos.sort(
          (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt)
        );

        await persistMemos(nextMemos);
      },
      deleteMemo: async (id) => {
        const nextMemos = memos.filter((memo) => memo.id !== id);
        await persistMemos(nextMemos);
      },
    }),
    [isReady, memos]
  );

  return <MemoContext.Provider value={value}>{children}</MemoContext.Provider>;
}

export function useMemos() {
  const context = useContext(MemoContext);

  if (!context) {
    throw new Error('useMemos must be used within MemoProvider');
  }

  return context;
}
