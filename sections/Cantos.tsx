
import React, { useState } from 'react';
import { cantos } from '../data/mockContent';
import AudioPlayer from '../components/AudioPlayer';
import type { Canto } from '../types';

const CantoItem: React.FC<{ canto: Canto }> = ({ canto }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <h3 className="font-bold text-lg text-slate-800">{canto.titulo}</h3>
        <button className="text-amber-600 font-bold text-2xl">{expanded ? '-' : '+'}</button>
      </div>
      {expanded && (
        <div className="mt-4 border-t pt-4">
          <div className="prose prose-slate max-w-none mb-4">
            <p className="whitespace-pre-wrap">{canto.letra}</p>
          </div>
          <AudioPlayer src={canto.audioUrl} />
        </div>
      )}
    </div>
  );
};

const Cantos: React.FC = () => {
  const [categoria, setCategoria] = useState<'Misa' | 'Adoración'>('Misa');

  const filteredCantos = cantos.filter(c => c.categoria === categoria);

  return (
    <div className="p-4 md:p-8">
      <div className="bg-slate-50 p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-4 text-center">Cantoral Parroquial</h1>

        <div className="flex justify-center my-6">
          <div className="flex bg-slate-200 rounded-full p-1">
            <button
              onClick={() => setCategoria('Misa')}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${categoria === 'Misa' ? 'bg-amber-600 text-white shadow' : 'text-slate-700 hover:bg-slate-300'}`}
            >
              Misa
            </button>
            <button
              onClick={() => setCategoria('Adoración')}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${categoria === 'Adoración' ? 'bg-amber-600 text-white shadow' : 'text-slate-700 hover:bg-slate-300'}`}
            >
              Adoración
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredCantos.map(canto => (
            <CantoItem key={canto.id} canto={canto} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cantos;
