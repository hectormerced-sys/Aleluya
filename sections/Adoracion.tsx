
import React from 'react';
import { cantos } from '../data/mockContent';
import AudioPlayer from '../components/AudioPlayer';
import { CrossIcon } from '../components/Icons';

const Adoracion: React.FC = () => {
  const cantosAdoracion = cantos.filter(c => c.categoria === 'Adoración');

  const oracion = `Oh, Jesús, verdadero Dios y verdadero hombre, aquí presente en el Santísimo Sacramento del Altar. Te adoro desde el abismo de mi nada y te agradezco por todas las gracias que me has concedido. Te amo con todo mi corazón, te pido perdón por todas las veces que te he ofendido y, unido a todos los ángeles y santos, te adoro y te bendigo. Amén.`;

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
        <div className="text-center border-b pb-4 mb-6">
          <CrossIcon className="h-12 w-12 mx-auto text-amber-600" />
          <h1 className="text-3xl font-bold text-slate-800 mt-2">Adoración Eucarística</h1>
          <p className="text-slate-600 mt-1 text-lg">Jueves de Adoración al Santísimo Sacramento</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold text-amber-800 mb-4">Oración para la Adoración</h2>
            <div className="prose max-w-none prose-slate bg-slate-50 p-4 rounded-lg">
              <p className="text-lg leading-relaxed italic">{oracion}</p>
            </div>
            
            <h2 className="text-2xl font-semibold text-amber-800 mt-8 mb-4">Devociones</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>Santo Rosario</li>
                <li>Viacrucis</li>
                <li>Coronilla de la Divina Misericordia</li>
            </ul>

          </div>
          <div>
            <h2 className="text-2xl font-semibold text-amber-800 mb-4">Cantos para Adorar</h2>
            <div className="space-y-4">
              {cantosAdoracion.map(canto => (
                <div key={canto.id} className="bg-slate-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg text-slate-800">{canto.titulo}</h3>
                  <AudioPlayer src={canto.audioUrl} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adoracion;
