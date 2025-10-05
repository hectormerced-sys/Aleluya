
import React, { useState } from 'react';
import { noticias, horarios, informacionSacramentos, avisosParroquiales } from '../data/mockContent';
import type { Noticia, Horario } from '../types';

type Tab = 'noticias' | 'horarios' | 'sacramentos' | 'avisos';

const TabButton: React.FC<{ activeTab: Tab; tabId: Tab; label: string; onClick: (tab: Tab) => void }> = ({ activeTab, tabId, label, onClick }) => (
    <button
        onClick={() => onClick(tabId)}
        className={`px-4 py-2 font-semibold rounded-t-lg transition-colors ${
            activeTab === tabId
                ? 'bg-white text-amber-700 border-b-2 border-amber-700'
                : 'bg-transparent text-slate-600 hover:text-slate-800'
        }`}
    >
        {label}
    </button>
);

const NoticiasTab: React.FC = () => (
    <div className="space-y-6">
        {noticias.map((noticia: Noticia) => (
            <div key={noticia.id} className="flex flex-col md:flex-row gap-4 bg-slate-50 p-4 rounded-lg">
                <img src={noticia.imagenUrl} alt={noticia.titulo} className="w-full md:w-48 h-32 object-cover rounded-md" />
                <div>
                    <p className="text-sm text-slate-500">{noticia.fecha}</p>
                    <h3 className="text-lg font-bold text-slate-800">{noticia.titulo}</h3>
                    <p className="text-slate-600 mt-1">{noticia.resumen}</p>
                </div>
            </div>
        ))}
    </div>
);

const HorariosTab: React.FC = () => (
    <div className="overflow-x-auto">
        <table className="w-full text-left table-auto">
            <thead className="bg-slate-100">
                <tr>
                    <th className="p-3 font-semibold text-slate-700">Actividad</th>
                    <th className="p-3 font-semibold text-slate-700">Días</th>
                    <th className="p-3 font-semibold text-slate-700">Hora</th>
                </tr>
            </thead>
            <tbody>
                {horarios.map((horario: Horario, index: number) => (
                    <tr key={index} className="border-b">
                        <td className="p-3 font-semibold text-slate-800">{horario.actividad}</td>
                        <td className="p-3 text-slate-600">{horario.dias}</td>
                        <td className="p-3 text-slate-600">{horario.hora}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const SacramentosTab: React.FC = () => (
    <div className="space-y-6 prose max-w-none prose-slate">
        <div>
            <h3 className="text-xl font-semibold text-amber-800">Bautizos</h3>
            <p>{informacionSacramentos.bautizos}</p>
        </div>
        <div>
            <h3 className="text-xl font-semibold text-amber-800">Matrimonios</h3>
            <p>{informacionSacramentos.matrimonios}</p>
        </div>
         <div>
            <h3 className="text-xl font-semibold text-amber-800">Catequesis Parroquial</h3>
            <p>La catequesis de Primera Comunión y Confirmación se imparte los sábados por la mañana. Las inscripciones se anuncian al final del año escolar. Para más detalles, por favor contacte la oficina parroquial.</p>
        </div>
    </div>
);

const AvisosTab: React.FC = () => (
    <ul className="list-disc list-inside space-y-3 prose max-w-none prose-slate">
        {avisosParroquiales.map((aviso, index) => <li key={index}>{aviso}</li>)}
    </ul>
);


const Parroquia: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('noticias');

    return (
        <div className="p-4 md:p-8">
            <div className=" rounded-2xl">
                <div className="text-center pb-4 mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">Vida Parroquial</h1>
                    <p className="text-slate-600 mt-1 text-lg">Nuestra comunidad en acción</p>
                </div>

                <div className="border-b border-slate-300">
                    <TabButton activeTab={activeTab} tabId="noticias" label="Noticias" onClick={setActiveTab} />
                    <TabButton activeTab={activeTab} tabId="horarios" label="Horarios" onClick={setActiveTab} />
                    <TabButton activeTab={activeTab} tabId="sacramentos" label="Sacramentos y Catequesis" onClick={setActiveTab} />
                    <TabButton activeTab={activeTab} tabId="avisos" label="Avisos" onClick={setActiveTab} />
                </div>
                
                <div className="bg-white p-6 rounded-b-2xl shadow-lg mt-0">
                    {activeTab === 'noticias' && <NoticiasTab />}
                    {activeTab === 'horarios' && <HorariosTab />}
                    {activeTab === 'sacramentos' && <SacramentosTab />}
                    {activeTab === 'avisos' && <AvisosTab />}
                </div>
            </div>
        </div>
    );
};

export default Parroquia;
