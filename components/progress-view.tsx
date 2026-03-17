'use client';

import React from 'react';
import { Card, Button } from './ui-elements';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { TrendingUp, Award, Target, BookOpen } from 'lucide-react';

const evolutionData = [
  { month: 'Jan', avg: 620 },
  { month: 'Fev', avg: 680 },
  { month: 'Mar', avg: 750 },
  { month: 'Abr', avg: 820 },
  { month: 'Mai', avg: 890 },
  { month: 'Jun', avg: 920 },
];

const errorData = [
  { name: 'Vírgula', count: 12 },
  { name: 'Conectivos', count: 8 },
  { name: 'Crase', count: 5 },
  { name: 'Acentuação', count: 4 },
  { name: 'Repetição', count: 3 },
];

export function ProgressView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Seu Progresso</h2>
        <p className="text-gray-500">Análise detalhada da sua evolução acadêmica.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-gray-900">Média Mensal</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="avg" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-gray-900">Erros Recorrentes</h3>
          </div>
          <div className="space-y-4">
            {errorData.map((error, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-xs font-bold text-gray-400">
                    {idx + 1}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{error.name}</span>
                </div>
                <div className="flex items-center gap-4 flex-1 max-w-[200px] ml-4">
                  <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full" 
                      style={{ width: `${(error.count / 15) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-400 w-6">{error.count}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-6 bg-indigo-600 text-white border-none">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6" />
            <h3 className="text-lg font-bold">Próximo Objetivo</h3>
          </div>
          <p className="text-indigo-100 mb-6">Alcançar 960 pontos na Competência 1 (Domínio da norma culta).</p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
              <span>Progresso</span>
              <span>85%</span>
            </div>
            <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: '85%' }} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <h3 className="text-lg font-bold text-gray-900">Sugestão de Estudo</h3>
          </div>
          <p className="text-gray-600 mb-4">Revisar regras de pontuação e uso da vírgula em orações intercaladas.</p>
          <Button variant="outline" className="w-full">Ver Material de Apoio</Button>
        </Card>
      </div>
    </div>
  );
}
