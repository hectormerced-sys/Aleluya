
import React from 'react';
import type { Section } from '../types';
import { lecturasDelDia, noticias } from '../data/mockContent';
import { BookOpenIcon, ChurchIcon, CalendarIcon } from '../components/Icons';

interface HomeProps {
  onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const ultimaNoticia = noticias[0];
  const lecturaDelDia = lecturasDelDia.lecturas.find(l => l.tipo === 'Evangelio');

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="text-center bg-white p-8 rounded-2xl shadow-lg border border-amber-200">
        <h1 className="text-4xl font-bold text-slate-800">Parroquia San Ramón Nonato</h1>
        <p className="text-slate-600 mt-2 text-lg">"Celebremos juntos nuestra fe en comunidad"</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Acceso Rápido */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-slate-700 mb-4 border-b pb-2">Accesos Rápidos</h2>
          <div className="space-y-4">
            <button onClick={() => onNavigate('lecturas')} className="w-full flex items-center text-left p-4 bg-slate-100 hover:bg-amber-100 rounded-lg transition-colors">
              <BookOpenIcon className="h-6 w-6 text-amber-700 mr-4" />
              <div>
                <p className="font-bold text-slate-800">Misa del Día</p>
                <p className="text-sm text-slate-600">Lecturas y Evangelio de hoy</p>
              </div>
            </button>
            <button onClick={() => onNavigate('parroquia')} className="w-full flex items-center text-left p-4 bg-slate-100 hover:bg-amber-100 rounded-lg transition-colors">
              <ChurchIcon className="h-6 w-6 text-amber-700 mr-4" />
              <div>
                <p className="font-bold text-slate-800">Vida Parroquial</p>
                <p className="text-sm text-slate-600">Horarios, noticias y avisos</p>
              </div>
            </button>
            <button onClick={() => onNavigate('calendario')} className="w-full flex items-center text-left p-4 bg-slate-100 hover:bg-amber-100 rounded-lg transition-colors">
              <CalendarIcon className="h-6 w-6 text-amber-700 mr-4" />
              <div>
                <p className="font-bold text-slate-800">Calendario Litúrgico</p>
                <p className="text-sm text-slate-600">Tiempos y festividades de la Iglesia</p>
              </div>
            </button>
          </div>
        </div>

        {/* Evangelio del Día */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-slate-700 mb-4 border-b pb-2">Evangelio de Hoy</h2>
          <div className="space-y-2">
            <p className="font-bold text-amber-800">{lecturaDelDia?.cita}</p>
            <p className="text-slate-600 line-clamp-6 italic">"{lecturaDelDia?.texto}"</p>
            <button onClick={() => onNavigate('lecturas')} className="text-amber-600 hover:underline font-semibold mt-2">Leer más...</button>
          </div>
        </div>
      </div>

      {/* Última Noticia */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-slate-700 mb-4 border-b pb-2">Últimas Noticias</h2>
        <div className="flex flex-col md:flex-row gap-6">
            <img src={ultimaNoticia.imagenUrl} alt={ultimaNoticia.titulo} className="w-full md:w-1/3 h-48 object-cover rounded-lg" />
            <div className="flex-1">
                <p className="text-sm text-slate-500">{ultimaNoticia.fecha}</p>
                <h3 className="text-xl font-bold text-slate-800 mt-1">{ultimaNoticia.titulo}</h3>
                <p className="text-slate-600 mt-2">{ultimaNoticia.resumen}</p>
                <button onClick={() => onNavigate('parroquia')} className="text-amber-600 hover:underline font-semibold mt-4">Ver todas las noticias</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
