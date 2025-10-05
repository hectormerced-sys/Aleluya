
import React from 'react';
import { MenuIcon } from './Icons';
import type { Section } from '../types';
import NotificationManager from './NotificationManager';

interface HeaderProps {
  onMenuClick: () => void;
  currentSection: Section;
}

const sectionTitles: Record<Section, string> = {
    home: 'Bienvenido a Celebremos',
    lecturas: 'Lecturas de la Misa del Día',
    adoracion: 'Adoración Eucarística',
    calendario: 'Calendario Litúrgico',
    cantos: 'Cantoral Católico',
    predicacion: 'Predicación del Día',
    santos: 'Vida de los Santos',
    parroquia: 'Vida Parroquial',
    radio: 'Radio María Venezuela',
};

const Header: React.FC<HeaderProps> = ({ onMenuClick, currentSection }) => {
  return (
    <header className="bg-white shadow-md p-4 flex items-center justify-between md:hidden sticky top-0 z-20">
      <button onClick={onMenuClick} className="text-slate-700 hover:text-amber-600">
        <MenuIcon className="h-6 w-6" />
      </button>
      <h2 className="text-lg font-bold text-slate-800">{sectionTitles[currentSection]}</h2>
      <div className="w-8 h-8 flex items-center justify-center">
        <NotificationManager />
      </div>
    </header>
  );
};

export default Header;
