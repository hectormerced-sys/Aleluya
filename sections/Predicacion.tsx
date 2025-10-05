
import React from 'react';
import { predicadores } from '../data/mockContent';
import AudioPlayer from '../components/AudioPlayer';

const Predicacion: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
        <div className="text-center border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Predicación del Día</h1>
          <p className="text-slate-600 mt-1 text-lg">Reflexiones de nuestros sacerdotes</p>
        </div>
        
        <div className="space-y-8">
          {predicadores.map(predicador => (
            <div key={predicador.id} className="bg-slate-50 p-6 rounded-xl">
              <h2 className="text-2xl font-semibold text-amber-800 mb-4">{predicador.nombre}</h2>
              <div className="space-y-4">
                {predicador.predicaciones.map((predica, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-lg text-slate-800">{predica.titulo}</h3>
                    <p className="text-slate-600 mt-1">{predica.descripcion}</p>
                    <AudioPlayer src={predica.audioUrl} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Predicacion;
