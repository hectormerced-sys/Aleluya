
import React from 'react';
import { RadioIcon } from '../components/Icons';

const Radio: React.FC = () => {
  const streamUrl = 'https://dreamsiteradiocp.com/proxy/rmvenezuela?mp=/stream';
  const websiteUrl = 'http://radiomaria.org.ve/';

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
        <div className="text-center border-b pb-4 mb-6">
          <RadioIcon className="h-12 w-12 mx-auto text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800 mt-2">Radio María Venezuela</h1>
          <p className="text-slate-600 mt-1 text-lg">"Una voz cristiana en tu casa"</p>
        </div>

        <div className="prose max-w-none prose-slate mb-8">
            <p className="text-lg text-center">
                Sintoniza la transmisión en vivo de Radio María Venezuela. Disfruta de la catequesis, la oración y la música que te acerca a Dios.
            </p>
        </div>

        <div className="max-w-md mx-auto bg-slate-50 p-4 rounded-lg shadow-inner">
             <h2 className="text-xl font-semibold text-slate-700 text-center mb-4">Escuchar en Vivo</h2>
            <audio controls className="w-full">
                <source src={streamUrl} type="audio/mpeg" />
                Tu navegador no soporta el elemento de audio.
            </audio>
        </div>

        <div className="text-center mt-8">
            <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors"
            >
                Visitar Sitio Web Oficial
            </a>
        </div>
      </div>
    </div>
  );
};

export default Radio;
