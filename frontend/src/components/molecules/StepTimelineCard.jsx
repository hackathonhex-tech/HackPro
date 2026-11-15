import React from 'react';

export default function StepTimelineCard({
  stageNumber,
  timeTag,
  title,
  description,
  isLeft = true,
  highlight = false,
}) {
  return (
    <div className="relative flex flex-col md:flex-row items-center gap-8">
      {isLeft ? (
        <>
          <div className={`w-full md:w-1/2 md:text-right order-2 md:order-1 card-soft p-6 ${highlight ? 'border-2 border-primary/40 bg-blue-50/40' : ''}`}>
            <span className="text-xs font-semibold text-primary">{timeTag}</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{title}</h3>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">{description}</p>
          </div>
          <div className="z-10 w-10 h-10 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold text-sm shadow-md order-1 md:order-2 shrink-0">
            {stageNumber}
          </div>
          <div className="w-full md:w-1/2 order-3 hidden md:block" />
        </>
      ) : (
        <>
          <div className="w-full md:w-1/2 order-3 md:order-1 hidden md:block" />
          <div className="z-10 w-10 h-10 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold text-sm shadow-md order-1 md:order-2 shrink-0">
            {stageNumber}
          </div>
          <div className={`w-full md:w-1/2 order-2 md:order-3 card-soft p-6 ${highlight ? 'border-2 border-primary/40 bg-blue-50/40' : ''}`}>
            <span className="text-xs font-semibold text-primary">{timeTag}</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{title}</h3>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">{description}</p>
          </div>
        </>
      )}
    </div>
  );
}
