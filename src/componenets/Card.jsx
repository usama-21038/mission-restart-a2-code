import React from 'react';


const Card = ({ card }) => {
  return (
    <div className="bg-white md:p-10 lg:mr-30  rounded-xl shadow p-4 mb-4 flex flex-col gap-2 w-full max-w-xl">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg text-gray-900">{card.title}</h2>
        {card.status === 'In Progress' ? (
          <span className="flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
            <span className="w-4 h-4 rounded-full bg-yellow-400 mr-2"></span>
            In- Progress
          </span>
        ) : (
          <span className="flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
            {card.status}
          </span>
        )}
      </div>
      <p className="text-gray-700 text-sm truncate">{card.description}</p>
      <div className="flex items-center gap-4 mt-2">
        <span className="text-xs text-gray-500">#{card.id}</span>
        <span className="text-xs text-red-600 font-bold">HIGH PRIORITY</span>
        <span className="text-xs text-gray-700">{card.user}</span>
        <span className="flex items-center text-xs text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          {card.date}
        </span>
      </div>
    </div>
  );
};

export default Card;