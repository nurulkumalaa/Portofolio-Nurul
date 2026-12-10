import React from 'react';

const TechStackIcon = ({ TechStackIcon: iconSrc, IconComponent, accentColor = 'text-indigo-400', Language }) => {
  return (
    <div className="group p-4 sm:p-5 rounded-2xl bg-slate-800/50 hover:bg-slate-700/50 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl h-full">
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-40 blur transition duration-300"></div>
        {iconSrc ? (
          <img
            src={iconSrc}
            alt={`${Language} icon`}
            className="relative h-12 w-12 md:h-14 md:w-14 object-contain transform transition-transform duration-300"
          />
        ) : IconComponent ? (
          <div className="relative h-12 w-12 md:h-14 md:w-14 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
            <IconComponent className={`w-7 h-7 md:w-8 md:h-8 ${accentColor} transition-transform duration-300 group-hover:scale-110`} />
          </div>
        ) : null}
      </div>
      <span className="text-slate-300 font-semibold text-xs sm:text-sm tracking-wide text-center leading-tight group-hover:text-white transition-colors duration-300">
        {Language}
      </span>
    </div>
  );
};

export default TechStackIcon;