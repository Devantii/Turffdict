import React from 'react';
import { Turf } from '../types';
import { LocationMarkerIcon } from './Icons';

interface TurfCardProps {
    turf: Turf;
    onBookNow: (turf: Turf) => void;
}

const TurfCard = ({ turf, onBookNow }: TurfCardProps) => (
    <div key={turf.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 transform hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 flex flex-col">
        <div className="relative">
            <img src={turf.imageUrl} alt={turf.name} className="w-full h-56 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
            <h4 className="text-xl font-bold mb-2 text-white">{turf.name}</h4>
            <p className="text-slate-400 mb-4 flex items-center"><LocationMarkerIcon /> {turf.location}</p>
            <p className="text-slate-300 mb-4 flex-grow text-sm leading-relaxed">{turf.description}</p>
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-700/50">
                <span className="text-2xl font-bold text-emerald-400">${turf.price}<span className="text-sm font-normal text-slate-400">/hr</span></span>
                <button 
                    onClick={() => onBookNow(turf)} 
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-5 rounded-full text-sm transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg shadow-emerald-500/20">
                    Book Now
                </button>
            </div>
        </div>
    </div>
);

export default TurfCard;
