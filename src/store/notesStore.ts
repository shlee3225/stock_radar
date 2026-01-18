import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * @interface Note
 * @description 매매 일지(노트) 데이터 구조
 */
export interface Note {
    id: string;
    symbol: string;
    content: string;
    createdAt: number;
}

/**
 * @interface NotesState
 * @description 매매 일지 스토어의 상태 및 액션 인터페이스
 */
interface NotesState {
    notes: Note[];
    addNote: (symbol: string, content: string) => void;
    deleteNote: (id: string) => void;
    getNotesBySymbol: (symbol: string) => Note[];
}

/**
 * @function useNotesStore
 * @description 매매 일지를 로컬 스토리지에 영구 저장하고 관리하는 Zustand 스토어
 */
export const useNotesStore = create<NotesState>()(
    persist(
        (set, get) => ({
            notes: [],
            addNote: (symbol, content) => {
                const newNote: Note = {
                    id: Math.random().toString(36).substring(2, 9),
                    symbol,
                    content,
                    createdAt: Date.now(),
                };
                set((state) => ({ notes: [newNote, ...state.notes] }));
            },
            deleteNote: (id) => {
                set((state) => ({ notes: state.notes.filter((note) => note.id !== id) }));
            },
            getNotesBySymbol: (symbol) => {
                return get().notes.filter((note) => note.symbol === symbol);
            },
        }),
        {
            name: 'stock-radar-notes', // 로컬 스토리지 키 이름
        }
    )
);
