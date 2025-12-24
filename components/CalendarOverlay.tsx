
import React from 'react';
import { VIETNAMESE_MONTHS, DAYS_OF_WEEK } from '../constants';

interface CalendarOverlayProps {
  year: number;
  month: number;
  opacity?: number;
}

const CalendarOverlay: React.FC<CalendarOverlayProps> = ({ year, month, opacity = 0.9 }) => {
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  const days = [];
  // Padding for start of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  return (
    <div 
      className="p-8 h-full flex flex-col justify-center text-white select-none"
      style={{ backgroundColor: `rgba(0, 0, 0, ${1 - opacity})` }}
    >
      <div className="mb-12 text-center">
        <h2 className="text-red-600 font-tet text-7xl drop-shadow-lg mb-2">Tết Bính Ngọ</h2>
        <p className="text-amber-400 font-display text-4xl uppercase tracking-widest">{year}</p>
      </div>

      <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-amber-500/30">
        <h3 className="text-3xl font-display font-bold text-center mb-6 text-amber-200">
          {VIETNAMESE_MONTHS[month]}
        </h3>
        
        <div className="grid grid-cols-7 gap-4 text-center">
          {DAYS_OF_WEEK.map((day, i) => (
            <div key={day} className={`font-bold text-sm mb-2 ${i === 0 ? 'text-red-500' : 'text-amber-500/80'}`}>
              {day}
            </div>
          ))}
          
          {days.map((day, index) => (
            <div 
              key={index} 
              className={`text-xl font-light py-2 rounded-lg transition-colors
                ${day === new Date().getDate() && month === new Date().getMonth() ? 'bg-red-700/80 text-white font-bold' : ''}
                ${day ? 'hover:bg-white/10' : ''}
                ${(index % 7 === 0) ? 'text-red-400' : 'text-gray-200'}
              `}
            >
              {day || ''}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center italic text-amber-200/50 text-sm">
        "Vạn Sự Như Ý - An Khang Thịnh Vượng"
      </div>
    </div>
  );
};

export default CalendarOverlay;
