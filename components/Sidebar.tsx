
import React from 'react';
import type { Section } from '../types';
import { HomeIcon, BookOpenIcon, CrossIcon, CalendarIcon, MusicIcon, MicIcon, UsersIcon, ChurchIcon, RadioIcon, XIcon } from './Icons';

interface SidebarProps {
  currentSection: Section;
  onSectionChange: (section: Section) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { id: 'home', label: 'Inicio', icon: HomeIcon },
  { id: 'lecturas', label: 'Misa del Día', icon: BookOpenIcon },
  { id: 'adoracion', label: 'Adoración Eucarística', icon: CrossIcon },
  { id: 'calendario', label: 'Calendario Litúrgico', icon: CalendarIcon },
  { id: 'cantos', label: 'Cantos', icon: MusicIcon },
  { id: 'predicacion', label: 'Predicación del Día', icon: MicIcon },
  { id: 'santos', label: 'Vida de los Santos', icon: UsersIcon },
  { id: 'parroquia', label: 'Vida Parroquial', icon: ChurchIcon },
  { id: 'radio', label: 'Radio María', icon: RadioIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ currentSection, onSectionChange, isOpen, onClose }) => {
  const handleNavigation = (section: Section) => {
    onSectionChange(section);
    onClose();
  };

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
      <aside className={`fixed top-0 left-0 h-full bg-slate-800 text-white w-64 z-40 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative md:flex-shrink-0`}>
        <div className="p-4 flex justify-between items-center md:justify-center">
            <div className="flex items-center space-x-2">
                <img src="https://picsum.photos/seed/churchlogo/40/40" alt="Logo Parroquia" className="rounded-full" />
                <h1 className="text-xl font-bold font-serif text-amber-300">Celebremos</h1>
            </div>
          <button onClick={onClose} className="md:hidden p-1 text-white hover:text-amber-300">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <nav className="mt-4">
          <ul>
            {navItems.map((item) => (
              <li key={item.id} className="px-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.id as Section);
                  }}
                  className={`flex items-center p-3 my-1 rounded-md transition-colors ${currentSection === item.id ? 'bg-amber-600 text-slate-900 font-bold' : 'hover:bg-slate-700'}`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="absolute bottom-0 left-0 w-full p-4 text-center text-xs text-slate-400">
          <p>Parroquia San Ramón Nonato</p>
          <p>Los Frailes de Catia</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;