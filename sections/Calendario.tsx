
import React, { useState } from 'react';

const liturgicalEvents: Record<string, { name: string; color: string }> = {
  '2024-7-21': { name: 'XVI Domingo del Tiempo Ordinario', color: 'bg-green-500' },
  '2024-8-15': { name: 'Asunción de la Virgen María', color: 'bg-blue-500' },
  '2024-11-1': { name: 'Todos los Santos', color: 'bg-yellow-500' },
  '2024-12-8': { name: 'Inmaculada Concepción', color: 'bg-blue-500' },
  '2024-12-25': { name: 'Natividad del Señor', color: 'bg-yellow-400' },
};

const Calendar: React.FC = () => {
  const [date, setDate] = useState(new Date(2024, 6, 1)); // Start with July 2024

  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const changeMonth = (offset: number) => {
    setDate(prevDate => new Date(prevDate.getFullYear(), prevDate.getMonth() + offset, 1));
  };

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-start-${i}`} className="border p-2 text-center"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const eventKey = `${year}-${month + 1}-${day}`;
      const event = liturgicalEvents[eventKey];
      const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
      days.push(
        <div key={day} className={`border p-2 text-center h-28 flex flex-col justify-between relative ${isToday ? 'bg-amber-100' : 'bg-white'}`}>
          <span className={`font-bold ${isToday ? 'text-amber-700' : 'text-slate-800'}`}>{day}</span>
          {event && (
            <div className="text-xs text-white p-1 rounded truncate" style={{ backgroundColor: event.color.replace('bg-','').replace('-500','').replace('-400','') }}>
               {event.name}
            </div>
          )}
        </div>
      );
    }
    return days;
  };
  
  return (
    <div className="p-4 md:p-8">
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center">Calendario Litúrgico</h1>
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => changeMonth(-1)} className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300">Anterior</button>
          <h2 className="text-2xl font-semibold text-amber-800">{monthNames[month]} {year}</h2>
          <button onClick={() => changeMonth(1)} className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300">Siguiente</button>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {dayNames.map(day => (
            <div key={day} className="font-bold text-center p-2 bg-slate-100 text-slate-700">{day}</div>
          ))}
          {renderDays()}
        </div>
         <div className="mt-6">
            <h3 className="text-xl font-semibold text-slate-700 mb-2">Eventos Destacados del Mes:</h3>
            <ul className="list-disc list-inside space-y-2">
                {Object.entries(liturgicalEvents)
                    .filter(([key]) => key.startsWith(`${year}-${month + 1}-`))
                    .map(([key, event]) => (
                        <li key={key} className="flex items-center">
                           <span className={`w-4 h-4 rounded-full mr-3`} style={{ backgroundColor: event.color.replace('bg-','').replace('-500','').replace('-400','') }}></span>
                           <span className="font-semibold text-slate-600">{key.split('-')[2]}:</span>
                           <span className="ml-2 text-slate-800">{event.name}</span>
                        </li>
                    ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
