'use client';

import React, { useState } from 'react';
import { useNotesStore, Note } from '@/store/notesStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, PenLine, Calendar } from 'lucide-react';

/**
 * @interface TradingJournalProps
 * @description 매매 일지 컴포넌트의 Props
 */
interface TradingJournalProps {
    symbol: string;
}

/**
 * @function TradingJournal
 * @description 특정 종목에 대한 매매 일지를 작성하고 관리하는 컴포넌트입니다.
 */
export const TradingJournal: React.FC<TradingJournalProps> = ({ symbol }) => {
    const [content, setContent] = useState('');
    const { addNote, deleteNote, getNotesBySymbol } = useNotesStore();

    const notes = getNotesBySymbol(symbol);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (content.trim()) {
            addNote(symbol, content);
            setContent('');
        }
    };

    return (
        <Card className="bg-slate-800 border-slate-700 text-slate-50">
            <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <PenLine className="w-5 h-5 text-yellow-400" />
                    {symbol} 매매 일지
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Note Input */}
                <form onSubmit={handleSubmit} className="space-y-2">
                    <Textarea
                        placeholder="오늘의 매매 전략이나 특이사항을 기록하세요..."
                        className="bg-slate-900 border-slate-700 text-slate-200 focus:ring-yellow-500 min-h-[80px]"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                    <div className="flex justify-end">
                        <Button type="submit" size="sm" className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold">
                            기록 저장
                        </Button>
                    </div>
                </form>

                {/* Notes List */}
                <ScrollArea className="h-[200px] pr-4">
                    <div className="space-y-3">
                        {notes.map((note) => (
                            <div key={note.id} className="p-3 rounded-lg bg-slate-900/50 border border-slate-700 group relative">
                                <div className="flex items-center gap-2 text-[10px] text-slate-500 mb-1">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(note.createdAt).toLocaleString('ko-KR')}
                                </div>
                                <p className="text-sm text-slate-300 whitespace-pre-wrap">
                                    {note.content}
                                </p>
                                <button
                                    onClick={() => deleteNote(note.id)}
                                    className="absolute top-2 right-2 p-1 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        {notes.length === 0 && (
                            <p className="text-center text-slate-500 text-xs py-10">
                                기록된 일지가 없습니다.
                            </p>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};
