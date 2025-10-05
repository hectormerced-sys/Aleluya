
import React from 'react';
import { lecturasDelDia } from '../data/mockContent';

const Lecturas: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
        <div className="text-center border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">{lecturasDelDia.titulo}</h1>
          <p className="text-slate-600 mt-1 text-lg">{lecturasDelDia.fecha}</p>
        </div>

        <div className="space-y-8">
          {lecturasDelDia.lecturas.map((lectura, index) => (
            <div key={index} className="prose max-w-none prose-slate">
              <h2 className="text-2xl font-semibold text-amber-800">{lectura.tipo}</h2>
              <p className="font-bold text-slate-700">{lectura.cita}</p>
              <p className="whitespace-pre-wrap text-lg leading-relaxed">{lectura.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lecturas;
