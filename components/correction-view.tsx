'use client';

import React from 'react';
import { Card, Button } from './ui-elements';
import { CheckCircle2, AlertTriangle, Info, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CorrectionViewProps {
  essay: {
    title: string;
    content: string;
  };
  onBack: () => void;
}

export function CorrectionView({ essay, onBack }: CorrectionViewProps) {
  // Mock highlights
  const highlightedContent = essay.content.split(' ').map((word, i) => {
    if (i === 10 || i === 45) return <span key={i} className="bg-red-100 text-red-700 border-b-2 border-red-400 px-0.5 rounded-sm cursor-help" title="Erro gramatical">{word} </span>;
    if (i === 25 || i === 80) return <span key={i} className="bg-blue-100 text-blue-700 border-b-2 border-blue-400 px-0.5 rounded-sm cursor-help" title="Problema de coesão">{word} </span>;
    return word + ' ';
  });

  const competencies = [
    { id: 1, name: 'Domínio da norma culta', score: 160 },
    { id: 2, name: 'Compreensão do tema', score: 200 },
    { id: 3, name: 'Organização das informações', score: 180 },
    { id: 4, name: 'Conhecimento linguístico', score: 200 },
    { id: 5, name: 'Proposta de intervenção', score: 180 },
  ];

  const totalScore = competencies.reduce((acc, curr) => acc + curr.score, 0);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Voltar ao Dashboard
        </Button>
        <div className="text-right">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Nota Final</p>
          <p className="text-4xl font-black text-indigo-600">{totalScore}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Essay Content */}
        <div className="lg:col-span-8">
          <Card className="p-12 min-h-[700px]">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-50 pb-4">{essay.title}</h2>
            <div className="font-serif text-lg leading-loose text-gray-700 whitespace-pre-wrap">
              {highlightedContent}
            </div>
          </Card>
        </div>

        {/* Feedback Panel */}
        <div className="lg:col-span-4 space-y-6">
          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Competências</h3>
            <div className="space-y-3">
              {competencies.map((comp) => (
                <div key={comp.id} className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-500">C{comp.id}</span>
                    <span className="text-sm font-bold text-indigo-600">{comp.score}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{comp.name}</p>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3">
                    <div 
                      className="bg-indigo-500 h-full rounded-full" 
                      style={{ width: `${(comp.score / 200) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Principais Correções</h3>
            <div className="space-y-3">
              <div className="flex gap-3 p-4 bg-red-50 border border-red-100 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-red-900">Concordância Verbal</p>
                  <p className="text-xs text-red-700 mt-1">O sujeito &quot;as pessoas&quot; exige o verbo no plural. Você utilizou &quot;faz&quot;.</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <Info className="w-5 h-5 text-blue-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-blue-900">Operadores Argumentativos</p>
                  <p className="text-xs text-blue-700 mt-1">Tente usar conectivos mais variados como &quot;Ademais&quot; ou &quot;Outrossim&quot;.</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-green-50 border border-green-100 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-green-900">Ponto Positivo</p>
                  <p className="text-xs text-green-700 mt-1">Excelente repertório sociocultural utilizando a teoria de Zygmunt Bauman.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
