'use client';

import React, { useState, useEffect } from 'react';
import { Button } from './ui-elements';
import { Send, Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorViewProps {
  onSubmit: (title: string, content: string) => void;
  onFocusMode: (isFocus: boolean) => void;
}

export function EditorView({ onSubmit, onFocusMode }: EditorViewProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isFocus, setIsFocus] = useState(false);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const toggleFocus = () => {
    const newFocus = !isFocus;
    setIsFocus(newFocus);
    onFocusMode(newFocus);
  };

  return (
    <div className={cn(
      "max-w-4xl mx-auto transition-all duration-500 ease-in-out",
      isFocus ? "py-4" : "py-8"
    )}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Nova Redação</h2>
          <button 
            onClick={toggleFocus}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title={isFocus ? "Sair do modo foco" : "Modo foco"}
          >
            {isFocus ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400 font-medium">
            {wordCount} palavras
          </span>
          <Button 
            onClick={() => onSubmit(title, content)} 
            disabled={!content || !title}
            className="gap-2"
          >
            Enviar para Correção <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <input
          type="text"
          placeholder="Título da sua redação..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-12 py-8 text-2xl font-bold border-b border-gray-50 focus:outline-none placeholder:text-gray-200"
        />
        <textarea
          placeholder="Comece a escrever aqui..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full min-h-[600px] px-12 py-8 text-lg leading-relaxed font-serif focus:outline-none resize-none placeholder:text-gray-200"
        />
      </div>

      <div className="mt-6 flex justify-center">
        <p className="text-xs text-gray-400 max-w-md text-center">
          Dica: O ENEM exige entre 7 e 30 linhas. Mantenha seu texto coeso e respeite os direitos humanos.
        </p>
      </div>
    </div>
  );
}
