import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/**
 * @interface AuthState
 * @description API 키 및 사용자 선호 모델을 관리하는 상태 인터페이스
 */
interface AuthState {
    openai_key: string | null;
    gemini_key: string | null;
    preferred_model: 'openai' | 'gemini';
    setOpenAIKey: (key: string | null) => void;
    setGeminiKey: (key: string | null) => void;
    setPreferredModel: (model: 'openai' | 'gemini') => void;
    clearKeys: () => void;
}

/**
 * @function useAuthStore
 * @description Zustand를 이용한 영구 저장소 스토어. API 키를 LocalStorage에 안전하게 보관합니다.
 */
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            openai_key: null,
            gemini_key: null,
            preferred_model: 'openai',

            setOpenAIKey: (key) => set({ openai_key: key }),
            setGeminiKey: (key) => set({ gemini_key: key }),
            setPreferredModel: (model) => set({ preferred_model: model }),
            clearKeys: () => set({ openai_key: null, gemini_key: null }),
        }),
        {
            name: 'stock-radar-auth', // LocalStorage key name
            storage: createJSONStorage(() => localStorage),
        }
    )
);
