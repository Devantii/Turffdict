import React from 'react';
import { Page, Booking } from '../types';
import { ArrowLeftIcon, LocationMarkerIcon } from '../components/Icons';

interface MyBookingsPageProps {
    bookings: Booking[],
    onNavigate: (page: Page) => void
}

const MyBookingsPage = ({ bookings, onNavigate }: MyBookingsPageProps) => (
    <div className="min-h-screen text-white p-4 sm:p-6 md:p-8 animate-fade-in">
         <header className="container mx-auto flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold">My Bookings</h2>
             <button
                onClick={() => onNavigate('userDashboard')}
                className="flex items-center text-slate-300 hover:text-white transition-colors z-20 bg-slate-700/50 hover:bg-slate-700 px-4 py-2 rounded-full">
                <ArrowLeftIcon />
                Back to Dashboard
            </button>
        </header>
        <main className="container mx-auto">
             {bookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                    {bookings.map((booking) => (
                         <div key={booking.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                            <h3 className="text-xl font-semibold mb-2 text-white">{booking.turf.name}</h3>
                            <p className="text-slate-400 mb-4 flex items-center text-sm"><LocationMarkerIcon /> {booking.turf.location}</p>
                            <div className="mt-4 border-t border-slate-700 pt-4 space-y-2">
                                <p className="text-slate-300 flex justify-between">
                                    <span className="font-semibold text-slate-400">Date:</span> 
                                    <span className="font-bold text-white">{booking.date}</span>
                                </p>
                                <p className="text-slate-300 flex justify-between">
                                    <span className="font-semibold text-slate-400">Time:</span> 
                                    <span className="font-bold text-white">{booking.time}</span>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-slate-800/50 rounded-lg">
                    <p className="text-slate-400 text-lg">You have no bookings yet.</p>
                    <button onClick={() => onNavigate('userDashboard')} className="mt-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                        Book a Turf
                    </button>
                </div>
            )}
        </main>
    </div>
);

export default MyBookingsPage;
