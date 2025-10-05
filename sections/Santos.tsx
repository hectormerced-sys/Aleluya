import React from 'react';
import { santos } from '../data/mockContent';
import AudioPlayer from '../components/AudioPlayer';

const Santos: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
       <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
          <div className="text-center border-b pb-4 mb-6">
            <h1 className="text-3xl font-bold text-slate-800">Vida de los Santos</h1>
            <p className="text-slate-600 mt-1 text-lg">Ejemplos de fe que nos inspiran</p>
          </div>
          
          <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-4 rounded-r-lg mb-8" role="alert">
            <p className="font-bold">Recurso Especial</p>
            <p>Descubre más sobre la vida de los santos con los podcasts de <a href="#" className="underline hover:text-amber-600">Fray Juan Duque</a>.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {santos.map(santo => (
              <div key={santo.id} className="bg-slate-50 rounded-xl overflow-hidden shadow-md transform hover:scale-105 transition-transform duration-300">
                <img src={santo.imagenUrl} alt={santo.nombre} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="text-xl font-bold text-slate-800">{santo.nombre}</h2>
                  <p className="text-sm text-slate-500 font-semibold">{santo.fecha}</p>
                  <p className="text-slate-600 mt-2 text-sm line-clamp-3">{santo.bio}</p>
                  <div className="mt-4">
                      <p className="font-semibold text-sm text-slate-700">Podcast:</p>
                      <AudioPlayer src={santo.podcastUrl} />
                  </div>
                </div>
              </div>
            ))}
          </div>
       </div>
    </div>
  );
};

export default Santos;