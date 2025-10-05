
import React, { useState, useEffect } from 'react';
import type { Section } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './sections/Home';
import Lecturas from './sections/Lecturas';
import Adoracion from './sections/Adoracion';
import Calendario from './sections/Calendario';
import Cantos from './sections/Cantos';
import Predicacion from './sections/Predicacion';
import Santos from './sections/Santos';
import Parroquia from './sections/Parroquia';
import Radio from './sections/Radio';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>('home');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
          .then(swReg => {
            console.log('Service Worker is registered', swReg);
          })
          .catch(error => {
            console.error('Service Worker Error', error);
          });
      });
    }
  }, []);

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <Home onNavigate={setCurrentSection} />;
      case 'lecturas':
        return <Lecturas />;
      case 'adoracion':
        return <Adoracion />;
      case 'calendario':
        return <Calendario />;
      case 'cantos':
        return <Cantos />;
      case 'predicacion':
        return <Predicacion />;
      case 'santos':
        return <Santos />;
      case 'parroquia':
        return <Parroquia />;
      case 'radio':
        return <Radio />;
      default:
        return <Home onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar 
        currentSection={currentSection} 
        onSectionChange={setCurrentSection} 
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header 
          currentSection={currentSection}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1">
          {renderSection()}
        </main>
      </div>
    </div>
  );
};

export default App;
