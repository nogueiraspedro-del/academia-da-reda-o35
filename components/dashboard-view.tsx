'use client';

import React from 'react';
import { Card, Button } from './ui-elements';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { ArrowRight, AlertCircle, Target } from 'lucide-react';

const mockData = [
  { name: 'Red. 1', score: 640 },
  { name: 'Red. 2', score: 720 },
  { name: 'Red. 3', score: 680 },
  { name: 'Red. 4', score: 840 },
  { name: 'Red. 5', score: 820 },
  { name: 'Red. 6', score: 920 },
];

export function DashboardView({ onNewEssay }: { onNewEssay: () => void }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Bem-vindo de volta, Pedro</h2>
          <p className="text-gray-500">Seu progresso está constante. Continue praticando!</p>
        </div>
        <Button onClick={onNewEssay} size="lg" className="gap-2">
          Nova Redação <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Nota Atual</p>
            <h3 className="text-4xl font-bold text-gray-900 mt-1">920</h3>
          </div>
          <p className="text-xs text-green-600 font-medium mt-4">+100 pts desde a última</p>
        </Card>

        <Card className="flex flex-col justify-between border-l-4 border-l-amber-400">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Foco Necessário</p>
            <h3 className="text-xl font-bold text-gray-900 mt-1">Competência 1</h3>
          </div>
          <div className="flex items-center gap-2 text-amber-600 mt-4">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-medium">Domínio da norma culta</span>
          </div>
        </Card>

        <Card className="flex flex-col justify-between border-l-4 border-l-indigo-400">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Meta Semanal</p>
            <h3 className="text-xl font-bold text-gray-900 mt-1">2 Redações</h3>
          </div>
          <div className="flex items-center gap-2 text-indigo-600 mt-4">
            <Target className="w-4 h-4" />
            <span className="text-xs font-medium">50% concluído</span>
          </div>
        </Card>
      </div>

      <Card className="p-8">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Evolução das Notas</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}}
                domain={[0, 1000]}
              />
              <Tooltip 
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#4f46e5" 
                strokeWidth={3} 
                dot={{fill: '#4f46e5', strokeWidth: 2, r: 4}}
                activeDot={{r: 6, strokeWidth: 0}}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
